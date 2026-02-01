import React from 'react';
import StepWrapper from '../components/StepWrapper';

interface LifestyleProps {
  cookingTime: 15 | 30 | 45 | null;
  mealsPerDay: number | null;
  onSetCookingTime: (time: 15 | 30 | 45) => void;
  onSetMealsPerDay: (meals: number) => void;
  onNext: () => void;
  onBack: () => void;
}

const COOKING_TIME_OPTIONS = [
  { value: 15, label: '15 min', description: 'Quick & effortless' },
  { value: 30, label: '30 min', description: 'Balanced, everyday cooking' },
  { value: 45, label: '45+ min', description: 'More detailed, weekend-style meals' },
] as const;

const MEALS_OPTIONS = [
  { value: 2, label: '2 meals' },
  { value: 3, label: '3 meals' },
  { value: 4, label: '4 meals' },
  { value: 5, label: '5+ meals' },
];

/**
 * Lifestyle – Step 3 of 4
 *
 * UX Decisions:
 * - Ask about time before frequency (bigger constraint)
 * - Use effort-based language, not just numbers
 * - Explain why we ask to build trust
 *
 * Product Thinking:
 * - Most meal planners fail because plans are unrealistic
 * - This step prevents frustration after onboarding
 */
const Lifestyle: React.FC<LifestyleProps> = ({
  cookingTime,
  mealsPerDay,
  onSetCookingTime,
  onSetMealsPerDay,
  onNext,
  onBack,
}) => {
  const canContinue = cookingTime !== null && mealsPerDay !== null;

  return (
    <StepWrapper
      title="Let’s match your lifestyle"
      subtitle="So we only suggest meals you’ll realistically cook"
      currentStep={3}
      totalSteps={4}
      onNext={onNext}
      onBack={onBack}
      nextDisabled={!canContinue}
      nextLabel="Generate meal plan"
    >
      <div className="lifestyle-section">
        {/* Cooking Time */}
        <div className="input-group">
          <label className="input-label">
            How much time do you usually have for cooking?
            <span className="input-helper">
              We’ll match recipes to the time you actually have
            </span>
          </label>

          <div className="time-options">
            {COOKING_TIME_OPTIONS.map(option => (
              <button
                key={option.value}
                className={`time-card ${
                  cookingTime === option.value ? 'time-card--selected' : ''
                }`}
                onClick={() => onSetCookingTime(option.value)}
                aria-pressed={cookingTime === option.value}
              >
                <div className="time-label">{option.label}</div>
                <div className="time-description">{option.description}</div>
                {cookingTime === option.value && (
                  <span className="checkmark" aria-hidden>
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Meals Per Day */}
        <div className="input-group">
          <label className="input-label">
            How many meals do you prefer per day?
            <span className="input-helper">
              This helps us balance portions and avoid repetition
            </span>
          </label>

          <div className="meals-options">
            {MEALS_OPTIONS.map(option => (
              <button
                key={option.value}
                className={`meal-card ${
                  mealsPerDay === option.value ? 'meal-card--selected' : ''
                }`}
                onClick={() => onSetMealsPerDay(option.value)}
                aria-pressed={mealsPerDay === option.value}
              >
                {option.label}
                {mealsPerDay === option.value && (
                  <span className="checkmark" aria-hidden>
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Why We Ask */}
        <div className="info-box">
          <h4 className="info-title">Why do we ask this?</h4>
          <p className="info-text">
            We use your available cooking time and meal frequency to filter thousands
            of recipes. This way, you only see meals that fit into your daily life —
            not recipes that look good but take hours to prepare.
          </p>
        </div>
      </div>
    </StepWrapper>
  );
};

export default Lifestyle;
