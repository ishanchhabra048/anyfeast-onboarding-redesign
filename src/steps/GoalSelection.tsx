import React from 'react';
import StepWrapper from '../components/StepWrapper';
import { Goal } from '../App';

interface GoalSelectionProps {
  selectedGoal: Goal;
  onSelectGoal: (goal: Goal) => void;
  onNext: () => void;
  onBack: () => void;
}

interface GoalOption {
  id: Goal;
  label: string;
  description: string;
  icon: string;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'lose_weight',
    label: 'Lose Weight',
    description: 'Smart portioned meals designed for sustainable weight loss',
    icon: '📉',
  },
  {
    id: 'gain_muscle',
    label: 'Gain Muscle',
    description: 'High-protein meals to fuel muscle growth and recovery',
    icon: '💪',
  },
  {
    id: 'stay_healthy',
    label: 'Stay Healthy',
    description: 'Balanced meals to support long-term health and daily energy',
    icon: '✨',
  },
];

/**
 * GoalSelection – Step 1 of 4
 *
 * UX Decisions:
 * - Single selection to reduce decision fatigue
 * - Clear benefit-driven descriptions
 * - Reassurance to reduce fear of choosing “wrong”
 *
 * Product Thinking:
 * - Goal is the strongest signal for personalization
 * - Starting with intent feels motivating, not restrictive
 */
const GoalSelection: React.FC<GoalSelectionProps> = ({
  selectedGoal,
  onSelectGoal,
  onNext,
  onBack,
}) => {
  const handleGoalSelect = (goal: Goal) => {
    onSelectGoal(goal);
  };

  return (
    <StepWrapper
      title="What’s your main goal?"
      subtitle="We’ll tailor your meals around what matters most to you"
      currentStep={1}
      totalSteps={4}
      onNext={onNext}
      onBack={onBack}
      nextDisabled={!selectedGoal}
      helperText="You can always change this later"
    >
      <div className="goal-options">
        {GOAL_OPTIONS.map(option => (
          <button
            key={option.id}
            className={`goal-card ${
              selectedGoal === option.id ? 'goal-card--selected' : ''
            }`}
            onClick={() => handleGoalSelect(option.id)}
            aria-pressed={selectedGoal === option.id}
            aria-label={`Select goal: ${option.label}`}
          >
            <span className="goal-icon">{option.icon}</span>

            <div className="goal-content">
              <h3 className="goal-label">{option.label}</h3>
              <p className="goal-description">{option.description}</p>
            </div>

            {selectedGoal === option.id && (
              <span className="goal-checkmark" aria-hidden>
                ✓
              </span>
            )}
          </button>
        ))}
      </div>

      <p className="goal-note">
        Don’t worry — your plan will still adapt to your preferences and lifestyle.
      </p>
    </StepWrapper>
  );
};

export default GoalSelection;
