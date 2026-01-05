import React, { useState, useEffect } from 'react';
import { Card, Button, Badge, Row, Col, Spinner, Alert, ListGroup } from 'react-bootstrap';
import recipeService from '../../services/recipeService';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';

const RecipeDetails = ({ dish, onBack, onReset }) => {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (dish) {
      fetchRecipeForDish();
    }
  }, [dish]);

 const fetchRecipeForDish = async () => {
  try {
    setLoading(true);
    setError(null);
    const response = await recipeService.getChooseMeRecipe(dish.id);
    if (response.data.success) {
      const apiRecipe = response.data.recipe;
      // Transform Spoonacular response
      const transformedRecipe = {
        dishName: apiRecipe.dishName,
        vegetableName: dish.vegetableName,
        instructions: apiRecipe.instructions,
        ingredients: apiRecipe.ingredients.map((ing, idx) => ({
          id: idx,
          ingredientName: ing.ingredientName,
          quantity: ing.quantity,
          unit: ing.unit
        }))
      };
      setRecipe(transformedRecipe);
    } else {
      setError('Recipe not found for this dish');
    }
  } catch (err) {
    setError('Failed to load recipe. Please try again.');
    console.error('Error fetching recipe:', err);
  } finally {
    setLoading(false);
  }
};
  if (loading) {
    return <LoadingSpinner message="Loading recipe..." />;
  }

  if (error) {
    return (
      <div>
        <ErrorMessage message={error} />
        <div className="text-center mt-3">
          <Button variant="secondary" onClick={onBack} className="me-2">
            ← Back to Dishes
          </Button>
          <Button variant="success" onClick={onReset}>
            🏠 Start Over
          </Button>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <Alert variant="warning" className="text-center py-4">
        <h5>Recipe not available</h5>
        <p className="mb-3">Sorry, recipe details are not available for this dish.</p>
        <div>
          <Button variant="secondary" onClick={onBack} className="me-2">
            ← Back to Dishes
          </Button>
          <Button variant="success" onClick={onReset}>
            🏠 Start Over
          </Button>
        </div>
      </Alert>
    );
  }

  return (
    <div>
      <Card className="mb-4 border-primary shadow">
        <Card.Header className="bg-primary text-white">
          <h4 className="mb-0">{recipe.dishName} Recipe</h4>
          <small className="opacity-75">Made from: {recipe.vegetableName}</small>
        </Card.Header>
        <Card.Body>
          {/* Ingredients Section */}
          <Row className="mb-4">
            <Col md={5}>
              <Card className="h-100">
                <Card.Header className="bg-success text-white">
                  <h5 className="mb-0">📝 Ingredients</h5>
                </Card.Header>
                <Card.Body>
                  <ListGroup variant="flush">
                    {recipe.ingredients && recipe.ingredients.length > 0 ? (
                      recipe.ingredients.map((ing, index) => (
                        <ListGroup.Item key={ing.id || index} className="d-flex justify-content-between">
                          <span>{ing.ingredientName}</span>
                          <span className="text-success fw-bold">
                            {ing.quantity} {ing.unit}
                          </span>
                        </ListGroup.Item>
                      ))
                    ) : (
                      <ListGroup.Item className="text-muted">
                        No ingredients listed
                      </ListGroup.Item>
                    )}
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>

            {/* Instructions Section */}
            <Col md={7}>
              <Card className="h-100">
                <Card.Header className="bg-warning text-dark">
                  <h5 className="mb-0">👩‍🍳 Cooking Instructions</h5>
                </Card.Header>
                <Card.Body>
                  <div className="recipe-instructions">
                    {recipe.instructions ? (
                      recipe.instructions.split('\n').map((step, index) => (
                        step.trim() && (
                          <div key={index} className="mb-3 d-flex">
                            <Badge 
                              bg="success" 
                              className="me-3 flex-shrink-0" 
                              style={{width: '30px', height: '30px', paddingTop: '6px'}}
                            >
                              {index + 1}
                            </Badge>
                            <div className="flex-grow-1">
                              {step.trim()}
                            </div>
                          </div>
                        )
                      ))
                    ) : (
                      <Alert variant="info">
                        No cooking instructions available.
                      </Alert>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Tips Section */}
          <Card className="mb-4">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">💡 Cooking Tips</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={4}>
                  <div className="text-center p-3 border rounded">
                    <div className="fs-2">🍳</div>
                    <h6>Preparation</h6>
                    <small className="text-muted">
                      Wash all vegetables thoroughly before use
                    </small>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="text-center p-3 border rounded">
                    <div className="fs-2">⏰</div>
                    <h6>Timing</h6>
                    <small className="text-muted">
                      Follow the cooking times for best results
                    </small>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="text-center p-3 border rounded">
                    <div className="fs-2">👩‍🍳</div>
                    <h6>Serving</h6>
                    <small className="text-muted">
                      Serve hot for best taste and aroma
                    </small>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Navigation Buttons */}
          <div className="d-flex justify-content-between">
            <Button variant="secondary" onClick={onBack}>
              ← Back to Dishes
            </Button>
            <div>
              <Button variant="outline-success" className="me-2" onClick={onReset}>
                🏠 Start Over
              </Button>
              <Button variant="success">
                🖨️ Print Recipe
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Note Section */}
      <Alert variant="light" className="text-center">
        <small className="text-muted">
          <strong>Note:</strong> Adjust spices and ingredients according to your taste preferences. 
          This recipe serves approximately {dish?.servings || 4} people.
        </small>
      </Alert>
    </div>
  );
};

export default RecipeDetails;