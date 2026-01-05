
package com.momhelp.controller;

import com.momhelp.dto.VegetableResponseDTO;
import com.momhelp.service.VegetableService;
import com.momhelp.service.SpoonacularService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/choose-me")
@CrossOrigin(origins = "http://localhost:3000")
public class ChooseMeController {

	@Autowired
	private VegetableService vegetableService;

	@Autowired
	private SpoonacularService spoonacularService;

	// STEP 1: Get available vegetables
	@GetMapping("/available-vegetables")
	public ResponseEntity<List<VegetableResponseDTO>> getAvailableVegetables() {
		List<VegetableResponseDTO> vegetables = vegetableService.getAvailableVegetables();
		return ResponseEntity.ok(vegetables);
	}

	// STEP 2: Get dishes for a specific vegetable (DYNAMIC from Spoonacular)
	@GetMapping("/dishes/{vegetableId}")
	public ResponseEntity<?> getDishesForVegetable(@PathVariable Long vegetableId) {
		try {
			// Get vegetable details
			VegetableResponseDTO vegetable = vegetableService.getVegetableById(vegetableId);

			// Search recipes dynamically using Spoonacular API
			List<Map<String, Object>> dishes = spoonacularService.searchRecipesByIngredient(vegetable.getName());

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("vegetableId", vegetableId);
			response.put("vegetableName", vegetable.getName());
			response.put("dishes", dishes);
			return ResponseEntity.ok(response);
		} catch (RuntimeException e) {
			return ResponseEntity.badRequest().body(createErrorResponse(e.getMessage()));
		}
	}

	// STEP 3: Get recipe details for a dish (DYNAMIC from Spoonacular)
	@GetMapping("/recipe/{recipeId}")
	public ResponseEntity<?> getRecipeForDish(@PathVariable Long recipeId) {
		try {
			Map<String, Object> recipe = spoonacularService.getRecipeDetails(recipeId);

			if (recipe.isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Recipe not found"));
			}

			Map<String, Object> response = new HashMap<>();
			response.put("success", true);
			response.put("recipe", recipe);
			return ResponseEntity.ok(response);
		} catch (RuntimeException e) {
			return ResponseEntity.badRequest().body(createErrorResponse(e.getMessage()));
		}
	}

	// Helper method
	private Map<String, Object> createErrorResponse(String message) {
		Map<String, Object> errorResponse = new HashMap<>();
		errorResponse.put("success", false);
		errorResponse.put("message", message);
		return errorResponse;
	}
}

//package com.momhelp.controller;
//
//import com.momhelp.dto.DishDTO;
//import com.momhelp.dto.RecipeResponseDTO;
//import com.momhelp.dto.VegetableResponseDTO;
//import com.momhelp.service.DishService;
//import com.momhelp.service.RecipeService;
//import com.momhelp.service.VegetableService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.HashMap;
//import java.util.List;
//import java.util.Map;
//
//@RestController
//@RequestMapping("/api/choose-me")
//@CrossOrigin(origins = "http://localhost:3000")
//public class ChooseMeController {
//    
//    @Autowired
//    private VegetableService vegetableService;
//    
//    @Autowired
//    private DishService dishService;
//    
//    @Autowired
//    private RecipeService recipeService;
//    
//    // STEP 1: Get available vegetables (for Choose Me section)
//    @GetMapping("/available-vegetables")
//    public ResponseEntity<List<VegetableResponseDTO>> getAvailableVegetables() {
//        List<VegetableResponseDTO> vegetables = vegetableService.getAvailableVegetables();
//        return ResponseEntity.ok(vegetables);
//    }
//    
//    // STEP 2: Get dishes for a specific vegetable
//    @GetMapping("/dishes/{vegetableId}")
//    public ResponseEntity<?> getDishesForVegetable(@PathVariable Long vegetableId) {
//        try {
//            List<DishDTO> dishes = dishService.getAvailableDishesByVegetableId(vegetableId);
//            Map<String, Object> response = new HashMap<>();
//            response.put("success", true);
//            response.put("vegetableId", vegetableId);
//            response.put("dishes", dishes);
//            return ResponseEntity.ok(response);
//        } catch (RuntimeException e) {
//            return ResponseEntity.badRequest().body(createErrorResponse(e.getMessage()));
//        }
//    }
//    
//    // STEP 3: Get recipe for a dish
//    @GetMapping("/recipe/{dishId}")
//    public ResponseEntity<?> getRecipeForDish(@PathVariable Long dishId) {
//        try {
//            RecipeResponseDTO recipe = recipeService.getRecipeByDishId(dishId);
//            Map<String, Object> response = new HashMap<>();
//            response.put("success", true);
//            response.put("dishId", dishId);
//            response.put("recipe", recipe);
//            return ResponseEntity.ok(response);
//        } catch (RuntimeException e) {
//            return ResponseEntity.badRequest().body(createErrorResponse(e.getMessage()));
//        }
//    }
//    
//    // Complete flow: Get vegetable details with dishes
//    @GetMapping("/vegetable-details/{vegetableId}")
//    public ResponseEntity<?> getVegetableDetailsWithDishes(@PathVariable Long vegetableId) {
//        try {
//            // Get vegetable details
//            VegetableResponseDTO vegetable = vegetableService.getVegetableById(vegetableId);
//            
//            // Get dishes for this vegetable
//            List<DishDTO> dishes = dishService.getAvailableDishesByVegetableId(vegetableId);
//            
//            Map<String, Object> response = new HashMap<>();
//            response.put("success", true);
//            response.put("vegetable", vegetable);
//            response.put("dishes", dishes);
//            return ResponseEntity.ok(response);
//        } catch (RuntimeException e) {
//            return ResponseEntity.badRequest().body(createErrorResponse(e.getMessage()));
//        }
//    }
//    
//    // Helper method to create error response
//    private Map<String, Object> createErrorResponse(String message) {
//        Map<String, Object> errorResponse = new HashMap<>();
//        errorResponse.put("success", false);
//        errorResponse.put("message", message);
//        return errorResponse;
//    }
//}