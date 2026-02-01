import React, { useState } from 'react';
import StepWrapper from '../components/StepWrapper';
import { Diet } from '../App';

interface DietPreferenceProps {
  selectedDiet: Diet;
  allergies: string[];
  onSelectDiet: (diet: Diet) => void;
  onSetAllergies: (allergies: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

interface DietOption {
  id: Diet;
  label: string;
  icon: string;
}

const DIET_OPTIONS: DietOption[] = [
  { id: 'veg', label: 'Vegetarian', icon: '🥗' },
  { id: 'non_veg', label: 'Non-Vegetarian', icon: '🍗' },
  { id: 'vegan', label: 'Vegan', icon: '🌱' },
  { id: 'eggetarian', label: 'Eggetarian', icon: '🥚' },
];

const COMMON_ALLERGIES = ['Nuts', 'Dairy', 'Gluten', 'Shellfish', 'Soy'];

/**
 * DietPreference - Step 2 of 4
 * 
 * UX Decisions:
 * 1. Diet preference required, allergies optional - progressive disclosure
 * 2. Common allergies as chips - faster than typing
 * 3. "Skip for now" button - clear escape hatch for allergies section
 * 4. Collapsed allergies by default - reduces perceived form length
 * 
 * Product Thinking:
 * - Diet preference is critical for meal generation
 * - Allergies are important but not everyone has them
 * - Making allergies optional prevents drop-off
 * - Can always collect this later in profile settings
 */
const DietPreference: React.FC<DietPreferenceProps> = ({
  selectedDiet,
  allergies,
  onSelectDiet,
  onSetAllergies,
  onNext,
  onBack,
}) => {
  const [showAllergies, setShowAllergies] = useState(false);

  const handleAllergyToggle = (allergy: string) => {
    if (allergies.includes(allergy)) {
      onSetAllergies(allergies.filter((a) => a !== allergy));
    } else {
      onSetAllergies([...allergies, allergy]);
    }
  };

  const handleSkipAllergies = () => {
    onSetAllergies([]);
    onNext();
  };

  return (
    <StepWrapper
      title="What's your diet preference?"
      subtitle="We'll suggest meals that match your lifestyle"
      currentStep={2}
      totalSteps={4}
      onNext={onNext}
      onBack={onBack}
      nextDisabled={!selectedDiet}
      showSkip={showAllergies}
      onSkip={handleSkipAllergies}
    >
      <div className="diet-section">
        <div className="diet-options">
          {DIET_OPTIONS.map((option) => (
            <button
              key={option.id}
              className={`diet-card ${selectedDiet === option.id ? 'diet-card--selected' : ''}`}
              onClick={() => onSelectDiet(option.id)}
              aria-pressed={selectedDiet === option.id}
              aria-label={`Select diet: ${option.label}`}
            >
              <span className="diet-icon">{option.icon}</span>
              <span className="diet-label">{option.label}</span>
              {selectedDiet === option.id && (
                <span className="diet-checkmark" aria-hidden="true">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>

        {!showAllergies && (
          <button
            className="optional-section-trigger"
            onClick={() => setShowAllergies(true)}
            aria-expanded={showAllergies}
          >
            + Add allergies or restrictions (optional)
          </button>
        )}

        {showAllergies && (
          <div className="allergies-section">
            <h3 className="section-label">Any allergies or food restrictions?</h3>
            <p className="section-helper">Select all that apply</p>
            <div className="allergy-chips">
              {COMMON_ALLERGIES.map((allergy) => (
                <button
                  key={allergy}
                  className={`allergy-chip ${
                    allergies.includes(allergy) ? 'allergy-chip--selected' : ''
                  }`}
                  onClick={() => handleAllergyToggle(allergy)}
                  aria-pressed={allergies.includes(allergy)}
                  aria-label={`Toggle allergy: ${allergy}`}
                >
                  {allergy}
                  {allergies.includes(allergy) && ' ✓'}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </StepWrapper>
  );
};

export default DietPreference;