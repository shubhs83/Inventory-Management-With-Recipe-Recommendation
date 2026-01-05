package com.momhelp.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Service
public class SpoonacularService {

    // ❌ Hardcoded API Key (ONLY for demo / college project)
    private static final String API_KEY = "c9d9102d0410449aaabb78c4b8490e49";

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    // Search recipes by ingredient (vegetable name)
    public List<Map<String, Object>> searchRecipesByIngredient(String vegetableName) {

        try {
            String url =
                "https://api.spoonacular.com/recipes/findByIngredients"
                + "?ingredients=" + vegetableName
                + "&number=10"
                + "&ranking=2"
                + "&apiKey=" + API_KEY;

            String response = restTemplate.getForObject(url, String.class);
            JsonNode recipes = objectMapper.readTree(response);

            List<Map<String, Object>> dishList = new ArrayList<>();

            for (JsonNode recipe : recipes) {
                Map<String, Object> dish = new HashMap<>();
                dish.put("id", recipe.get("id").asLong());
                dish.put("dishName", recipe.get("title").asText());
                dish.put("image", recipe.has("image") ? recipe.get("image").asText() : "");
                dish.put("usedIngredientCount", recipe.get("usedIngredientCount").asInt());
                dish.put("missedIngredientCount", recipe.get("missedIngredientCount").asInt());
                dishList.add(dish);
            }

            return dishList;

        } catch (Exception e) {
            System.err.println("Error fetching recipes: " + e.getMessage());
            return Collections.emptyList();
        }
    }

    // Get recipe details by recipe ID
    public Map<String, Object> getRecipeDetails(Long recipeId) {

        try {
            String url =
                "https://api.spoonacular.com/recipes/"
                + recipeId
                + "/information?includeNutrition=false"
                + "&apiKey=" + API_KEY;

            String response = restTemplate.getForObject(url, String.class);
            JsonNode recipe = objectMapper.readTree(response);

            Map<String, Object> recipeDetails = new HashMap<>();

            recipeDetails.put("id", recipe.get("id").asLong());
            recipeDetails.put("dishName", recipe.get("title").asText());
            recipeDetails.put("image", recipe.has("image") ? recipe.get("image").asText() : "");
            recipeDetails.put("servings", recipe.has("servings") ? recipe.get("servings").asInt() : 4);
            recipeDetails.put("readyInMinutes",
                    recipe.has("readyInMinutes") ? recipe.get("readyInMinutes").asInt() : 30);

            // Ingredients
            List<Map<String, String>> ingredients = new ArrayList<>();
            if (recipe.has("extendedIngredients")) {
                for (JsonNode ing : recipe.get("extendedIngredients")) {
                    Map<String, String> ingredient = new HashMap<>();
                    ingredient.put("ingredientName", ing.get("original").asText());
                    ingredient.put("quantity", ing.has("amount") ? ing.get("amount").asText() : "");
                    ingredient.put("unit", ing.has("unit") ? ing.get("unit").asText() : "");
                    ingredients.add(ingredient);
                }
            }
            recipeDetails.put("ingredients", ingredients);

            // Instructions
            String instructions = "";
            if (recipe.has("instructions") && !recipe.get("instructions").isNull()) {
                instructions = recipe.get("instructions").asText();
            } else if (recipe.has("analyzedInstructions")
                    && recipe.get("analyzedInstructions").size() > 0) {

                StringBuilder sb = new StringBuilder();
                JsonNode steps = recipe.get("analyzedInstructions").get(0).get("steps");

                for (JsonNode step : steps) {
                    sb.append(step.get("number").asInt())
                      .append(". ")
                      .append(step.get("step").asText())
                      .append("\n");
                }
                instructions = sb.toString();
            }

            recipeDetails.put("instructions", instructions);

            return recipeDetails;

        } catch (Exception e) {
            System.err.println("Error fetching recipe details: " + e.getMessage());
            return Collections.emptyMap();
        }
    }
}
