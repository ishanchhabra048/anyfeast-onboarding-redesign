import React from 'react';

interface OnboardingLayoutProps {
  children: React.ReactNode;
  showProgress?: boolean;
  currentStep?: number;
  totalSteps?: number;
}

const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({
  children,
  showProgress = false,
  currentStep = 0,
  totalSteps = 0,
}) => {
  // Calculate progress percentage
  // Step 1 should show some progress, Step 4 should be full
  const progressPercentage = showProgress && totalSteps > 0
    ? ((currentStep) / totalSteps) * 100
    : 0;

  return (
    <div className="onboarding-layout">
      {showProgress && (
        <div className="progress-container">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercentage}%` }} 
          />
        </div>
      )}
      <div className="onboarding-content">
        {children}
      </div>
    </div>
  );
};

export default OnboardingLayout;