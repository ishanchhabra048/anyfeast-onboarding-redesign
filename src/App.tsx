import React, { useReducer } from 'react';
import './App.css';

// Import Steps
import WelcomeScreen from './steps/WelcomeScreen';
import GoalSelection from './steps/GoalSelection';
import DietPreference from './steps/DietPreference';
import Lifestyle from './steps/Lifestyle';
import AIProcessing from './steps/AIProcessing';
import MealPlanResult from './steps/MealPlanResult';

// --- TYPES (Exported for child components) ---
export type Goal = 'lose_weight' | 'gain_muscle' | 'stay_healthy' | null;
export type Diet = 'veg' | 'non_veg' | 'vegan' | 'eggetarian' | null;

export interface OnboardingState {
  currentStep: number;
  goal: Goal;
  diet: Diet;
  allergies: string[];
  cookingTime: 15 | 30 | 45 | null;
  mealsPerDay: number | null;
  isProcessing: boolean;
  showResult: boolean;
}

export type Action =
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'SET_GOAL'; payload: Goal }
  | { type: 'SET_DIET'; payload: Diet }
  | { type: 'SET_ALLERGIES'; payload: string[] }
  | { type: 'SET_COOKING_TIME'; payload: 15 | 30 | 45 }
  | { type: 'SET_MEALS_PER_DAY'; payload: number }
  | { type: 'START_PROCESSING' }
  | { type: 'SHOW_RESULT' }
  | { type: 'RESET' };

// --- INITIAL STATE ---
const initialState: OnboardingState = {
  currentStep: 0,
  goal: null,
  diet: null,
  allergies: [],
  cookingTime: null,
  mealsPerDay: null,
  isProcessing: false,
  showResult: false,
};

// --- REDUCER (State Machine) ---

function onboardingReducer(state: OnboardingState, action: Action): OnboardingState {
  switch (action.type) {
    case 'NEXT_STEP':
      return { ...state, currentStep: state.currentStep + 1 };
    case 'PREV_STEP':
      return { ...state, currentStep: Math.max(0, state.currentStep - 1) };
    case 'SET_GOAL':
      return { ...state, goal: action.payload };
    case 'SET_DIET':
      return { ...state, diet: action.payload };
    case 'SET_ALLERGIES':
      return { ...state, allergies: action.payload };
    case 'SET_COOKING_TIME':
      return { ...state, cookingTime: action.payload };
    case 'SET_MEALS_PER_DAY':
      return { ...state, mealsPerDay: action.payload };
    case 'START_PROCESSING':
      return { ...state, isProcessing: true };
    case 'SHOW_RESULT':
      return { ...state, isProcessing: false, showResult: true };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

// --- MOCK ANALYTICS ---
// Pro Tip: Show this in your video console to prove you think about data
export const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
  console.groupCollapsed(`📊 Analytics Event: ${eventName}`);
  console.log(properties);
  console.groupEnd();
};

// --- MAIN COMPONENT ---
function App() {
  const [state, dispatch] = useReducer(onboardingReducer, initialState);

  const handleNext = () => {
    trackEvent('step_completed', { step: state.currentStep });
    dispatch({ type: 'NEXT_STEP' });
  };

  const handlePrev = () => {
    dispatch({ type: 'PREV_STEP' });
  };

  const handleStartProcessing = () => {
    trackEvent('processing_started', { 
      goal: state.goal, 
      diet: state.diet 
    });
    
    dispatch({ type: 'START_PROCESSING' });

    // Simulate AI delay (2.5 seconds for the animation to play)
    setTimeout(() => {
      dispatch({ type: 'SHOW_RESULT' });
      trackEvent('plan_generated', { success: true });
    }, 2500);
  };

  // --- RENDER ---
  // Note: We don't need a wrapper div here because 'App.css' sets the body background
  // and 'OnboardingLayout' inside each step handles the Glassmorphism card.

  if (state.showResult) {
    return <MealPlanResult state={state} dispatch={dispatch} />;
  }

  if (state.isProcessing) {
    return <AIProcessing />;
  }

  return (
    <>
      {state.currentStep === 0 && (
        <WelcomeScreen onStart={handleNext} />
      )}

      {state.currentStep === 1 && (
        <GoalSelection
          selectedGoal={state.goal}
          onSelectGoal={(goal) => dispatch({ type: 'SET_GOAL', payload: goal })}
          onNext={handleNext}
          onBack={handlePrev}
        />
      )}

      {state.currentStep === 2 && (
        <DietPreference
          selectedDiet={state.diet}
          allergies={state.allergies}
          onSelectDiet={(diet) => dispatch({ type: 'SET_DIET', payload: diet })}
          onSetAllergies={(allergies) => dispatch({ type: 'SET_ALLERGIES', payload: allergies })}
          onNext={handleNext}
          onBack={handlePrev}
        />
      )}

      {state.currentStep === 3 && (
        <Lifestyle
          cookingTime={state.cookingTime}
          mealsPerDay={state.mealsPerDay}
          onSetCookingTime={(time) => dispatch({ type: 'SET_COOKING_TIME', payload: time })}
          onSetMealsPerDay={(meals) => dispatch({ type: 'SET_MEALS_PER_DAY', payload: meals })}
          onNext={handleStartProcessing}
          onBack={handlePrev}
        />
      )}
    </>
  );
}

export default App;