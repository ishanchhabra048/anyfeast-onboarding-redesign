import React, { useEffect, useState } from 'react';
// Removed 'framer-motion' import
import OnboardingLayout from '../components/OnboardingLayout';

const AIProcessing: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Analyzing your goals...',
    'Optimizing nutrition...',
    'Checking seasonality...',
    'Finalizing your menu...'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <OnboardingLayout>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px', textAlign: 'center' }}>
        
        {/* CSS Animated Orb */}
        <div
          style={{
            width: 80,
            height: 80,
            background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
            marginBottom: 32,
            borderRadius: '20px',
            animation: 'spin-pulse 3s infinite linear'
          }}
        />

        <h2 style={{ fontSize: '24px', marginBottom: '16px', fontWeight: 'bold' }}>
          Designing your plan
        </h2>

        <p
          key={currentStep}
          className="fade-text"
          style={{ color: '#6b7280', fontSize: '16px', fontWeight: 500 }}
        >
          {steps[currentStep]}
        </p>

        {/* Styles for the animation */}
        <style>{`
          @keyframes spin-pulse {
            0% { transform: rotate(0deg) scale(1); border-radius: 20%; }
            50% { transform: rotate(180deg) scale(1.2); border-radius: 50%; }
            100% { transform: rotate(360deg) scale(1); border-radius: 20%; }
          }
          .fade-text {
            animation: fadeIn 0.5s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    </OnboardingLayout>
  );
};

export default AIProcessing;