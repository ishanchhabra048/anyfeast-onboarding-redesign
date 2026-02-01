import React, { useState } from 'react';
import { OnboardingState, Diet } from '../App';
import OnboardingLayout from '../components/OnboardingLayout';
import Button from '../components/Button';

interface Meal {
  name: string;
  calories: number;
  protein: number;
  time: number;
}

interface MealPlanResultProps {
  state: OnboardingState;
  dispatch: React.Dispatch<{ type: 'RESET' }>;
}

const generateMockMeals = (diet: Exclude<Diet, null>): Meal[] => {
  const mealsByDiet: Record<Exclude<Diet, null>, Meal[]> = {
    veg: [
      { name: 'Quinoa Buddha Bowl', calories: 420, protein: 15, time: 25 },
      { name: 'Lentil Curry', calories: 380, protein: 18, time: 30 },
      { name: 'Veggie Stir-Fry', calories: 340, protein: 12, time: 20 },
    ],
    non_veg: [
      { name: 'Grilled Chicken Salad', calories: 450, protein: 35, time: 25 },
      { name: 'Salmon with Veggies', calories: 520, protein: 40, time: 30 },
      { name: 'Turkey Wrap', calories: 380, protein: 28, time: 15 },
    ],
    vegan: [
      { name: 'Chickpea Power Bowl', calories: 400, protein: 16, time: 20 },
      { name: 'Tofu Scramble', calories: 320, protein: 20, time: 15 },
      { name: 'Black Bean Tacos', calories: 380, protein: 14, time: 25 },
    ],
    eggetarian: [
      { name: 'Veggie Omelette', calories: 350, protein: 22, time: 15 },
      { name: 'Egg Fried Rice', calories: 420, protein: 18, time: 20 },
      { name: 'Shakshuka', calories: 380, protein: 20, time: 25 },
    ],
  };

  return mealsByDiet[diet].slice(0, 3);
};

const MealPlanResult: React.FC<MealPlanResultProps> = ({ state, dispatch }) => {
  const [showExplainability, setShowExplainability] = useState(false);

  const goal = state.goal ?? 'stay_healthy';
  const diet = state.diet ?? 'veg';
  const cookingTime = state.cookingTime ?? 30;
  const mealsPerDay = state.mealsPerDay ?? 3;

  const meals = generateMockMeals(diet);

  const goalLabels = {
    lose_weight: 'weight loss',
    gain_muscle: 'muscle gain',
    stay_healthy: 'balanced nutrition',
  };

  const dietLabels = {
    veg: 'vegetarian',
    non_veg: 'non-vegetarian',
    vegan: 'vegan',
    eggetarian: 'eggetarian',
  };

  return (
    <OnboardingLayout>
      <div className="meal-plan-result">
        <div className="result-header">
          <div className="result-icon">🎉</div>
          <h1>Here’s a meal plan built for your lifestyle</h1>
          <p className="result-summary">
            Based on: {dietLabels[diet]} • {cookingTime} min cooking • {mealsPerDay} meals/day
          </p>
        </div>

        <div className="meal-cards">
          {meals.map((meal, index) => (
            <div key={index} className="meal-card">
              <div className="meal-card-header">
                <h3>{meal.name}</h3>
                <span className="meal-time">{meal.time} min</span>
              </div>
              <div className="meal-meta">
                <span>🔥 {meal.calories} kcal</span>
                <span>💪 {meal.protein}g protein</span>
              </div>
            </div>
          ))}
        </div>

        <button
          className="explainability-trigger"
          onClick={() => setShowExplainability(prev => !prev)}
        >
          💡 Why am I seeing these meals?
        </button>

        {showExplainability && (
          <div className="explainability-box">
            <ul>
              <li>Optimized for {goalLabels[goal]}</li>
              <li>Filtered to match your {dietLabels[diet]} preference</li>
              <li>Recipes under {cookingTime} minutes</li>
            </ul>
          </div>
        )}

        <div className="result-actions">
          <Button variant="secondary" onClick={() => dispatch({ type: 'RESET' })}>
            Adjust preferences
          </Button>
          <Button variant="primary" onClick={() => alert('Plan saved! (Mock)')}>
            Save & continue
          </Button>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default MealPlanResult;
