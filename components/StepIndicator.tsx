import React from 'react';
import type { Step } from '../types';
import { CheckIcon } from './icons/MiscIcons';

interface StepIndicatorProps {
  steps: Step[];
  currentStepIndex: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ steps, currentStepIndex }) => {
  const progressPercentage = currentStepIndex > 0 ? (currentStepIndex / (steps.length - 1)) * 100 : 0;

  return (
    <div className="w-full px-4 sm:px-8">
      <div className="relative">
        {/* Progress Bar Background */}
        <div className="absolute left-0 top-4 h-0.5 w-full bg-gray-700" aria-hidden="true" />
        {/* Progress Bar Foreground */}
        <div
          className="absolute left-0 top-4 h-0.5 bg-accent-pink transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />

        {/* Steps */}
        <ol role="list" className="relative flex items-start justify-between">
          {steps.map((step, stepIdx) => (
            <li key={step.name} className="flex flex-col items-center text-center w-20">
              {stepIdx <= currentStepIndex ? (
                // Current or Completed Step
                <div
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
                    stepIdx === currentStepIndex 
                      ? 'bg-secondary border-2 border-accent-cyan scale-110 shadow-lg shadow-accent-cyan/30' 
                      : 'bg-accent-pink border-2 border-accent-pink'
                  }`}
                  aria-current={stepIdx === currentStepIndex ? 'step' : undefined}
                >
                  {stepIdx < currentStepIndex ? (
                    <CheckIcon className="h-5 w-5 text-white" />
                  ) : (
                    <span className="h-2.5 w-2.5 bg-accent-cyan rounded-full" />
                  )}
                </div>
              ) : (
                // Upcoming Step
                <div className="relative flex h-8 w-8 items-center justify-center bg-secondary border-2 border-gray-600 rounded-full transition-all duration-300"></div>
              )}
               <span className={`mt-3 block text-xs sm:text-sm font-medium transition-colors duration-300 ${
                  stepIdx === currentStepIndex ? 'text-accent-cyan' : stepIdx < currentStepIndex ? 'text-gray-300' : 'text-gray-500'
                }`}>
                {step.name}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default StepIndicator;
