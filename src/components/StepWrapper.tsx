import React from 'react';
// Removed 'framer-motion' import
import OnboardingLayout from './OnboardingLayout';
import Button from './Button';

interface StepWrapperProps {
  title: string;
  subtitle?: string;
  currentStep: number;
  totalSteps: number;
  children: React.ReactNode;
  onNext: () => void;
  onBack: () => void;
  nextDisabled?: boolean;
  nextLabel?: string;
  showSkip?: boolean;
  onSkip?: () => void;
  helperText?: string;
}

const StepWrapper: React.FC<StepWrapperProps> = ({
  title, subtitle, currentStep, totalSteps, children,
  onNext, onBack, nextDisabled = false, nextLabel = 'Continue',
  showSkip = false, onSkip, helperText,
}) => {
  return (
    <OnboardingLayout showProgress currentStep={currentStep} totalSteps={totalSteps}>
      {/* Standard Div instead of motion.div */}
      <div className="step-wrapper fade-in-up">
        <div className="step-header">
          <h1 className="step-title">{title}</h1>
          {subtitle && <p className="step-subtitle">{subtitle}</p>}
        </div>

        <div className="step-body" style={{ marginTop: '24px', marginBottom: '32px' }}>
          {children}
        </div>

        <div className="step-footer">
          <div className="footer-actions">
            {currentStep > 1 && (
              <Button variant="ghost" onClick={onBack} ariaLabel="Back">
                Back
              </Button>
            )}
            {showSkip && onSkip && (
              <Button variant="ghost" onClick={onSkip}>Skip</Button>
            )}
          </div>
          <Button
            variant="primary"
            onClick={onNext}
            disabled={nextDisabled}
            ariaLabel={nextLabel}
          >
            {nextLabel}
          </Button>
        </div>
        
        {helperText && (
          <p className="helper-text" style={{ textAlign: 'center', marginTop: '16px', fontSize: '12px' }}>
            {helperText}
          </p>
        )}
        
        {/* Simple CSS Animation Style */}
        <style>{`
          .fade-in-up {
            animation: fadeInUp 0.5s ease-out;
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    </OnboardingLayout>
  );
};

export default StepWrapper;