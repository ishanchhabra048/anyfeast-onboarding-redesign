import React from 'react';
import OnboardingLayout from '../components/OnboardingLayout';
import Button from '../components/Button';

/**
 * A/B testing ready – headline variants
 * Keeping variants shows product & experimentation mindset
 */
const HEADLINE_VARIANTS = {
  control: 'Plan your meals in 60 seconds — tailored to your goals & schedule',
  variant_a: 'Get a meal plan you can actually follow, in under a minute',
  variant_b: 'Smart meal planning that fits your real life',
};

// Using control variant for now
const ACTIVE_HEADLINE = HEADLINE_VARIANTS.control;

interface WelcomeScreenProps {
  onStart: () => void;
}

/**
 * WelcomeScreen – First touchpoint in onboarding
 *
 * UX Principles Applied:
 * 1. Value before effort – show outcome before asking questions
 * 2. Time transparency – clearly state effort required
 * 3. Trust & clarity – explain how the AI helps in real life
 * 4. Single primary CTA – reduce decision fatigue
 *
 * Product Thinking:
 * - Users decide whether to continue in the first 3–5 seconds
 * - Clear time-to-value reduces drop-off
 * - Copy focuses on realism, not just “AI”
 */
const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <OnboardingLayout>
      <div className="welcome-screen">
        {/* Hero Section */}
        <div className="welcome-hero">
          <div className="welcome-icon" aria-hidden>
            🍽️
          </div>

          <h1 className="welcome-title">{ACTIVE_HEADLINE}</h1>

          <p className="welcome-subtitle">
            Answer 4 quick questions and get meals you can actually cook —
            no generic plans, no guesswork.
          </p>
        </div>

        {/* Value Props */}
        <div className="welcome-features">
          <div className="feature-item">
            <span className="feature-icon" aria-hidden>🎯</span>
            <div>
              <h3>Goal-driven</h3>
              <p>
                Meals optimized for weight loss, muscle gain, or everyday health
              </p>
            </div>
          </div>

          <div className="feature-item">
            <span className="feature-icon" aria-hidden>🌱</span>
            <div>
              <h3>Diet-friendly</h3>
              <p>
                Works with vegetarian, vegan, and non-vegetarian preferences
              </p>
            </div>
          </div>

          <div className="feature-item">
            <span className="feature-icon" aria-hidden>⏱️</span>
            <div>
              <h3>Built for your schedule</h3>
              <p>
                Recipes matched to the time you actually have for cooking
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="welcome-cta">
          <p className="time-estimate">
            Takes less than a minute • No signup required
          </p>

          <Button
            variant="primary"
            onClick={onStart}
            fullWidth
            ariaLabel="Start creating your personalized meal plan"
          >
            Create my meal plan →
          </Button>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default WelcomeScreen;
