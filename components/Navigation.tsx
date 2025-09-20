
import React from 'react';
import { ArrowLeftIcon, ArrowRightIcon, SpinnerIcon } from './icons/MiscIcons';

interface NavigationProps {
  onNext: () => void;
  onBack: () => void;
  canGoNext: boolean;
  canGoBack: boolean;
  currentStep: number;
  isLoading?: boolean;
  loadingText?: string;
  isAuthenticated?: boolean;
}

const Navigation: React.FC<NavigationProps> = ({
  onNext,
  onBack,
  canGoNext,
  canGoBack,
  currentStep,
  isLoading,
  loadingText = "Analyzing...",
  isAuthenticated
}) => {
  const nextButtonText = () => {
    switch (currentStep) {
        case 0: return 'Analyze Project';
        case 2: return 'Generate Code';
        case 4: return isAuthenticated ? 'Deploy to Org' : 'Login to Continue';
        default: return 'Next Step';
    }
  }
  
  return (
    <footer className="w-full max-w-2xl mx-auto mt-8 animate-fade-in">
      <div className="flex justify-between items-center gap-4">
        <button
            onClick={onBack}
            className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2 transition-all duration-300"
            disabled={!canGoBack}
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Back
          </button>
        <button
          onClick={onNext}
          className="bg-accent-pink hover:bg-pink-700 disabled:bg-pink-900/50 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 min-w-[220px] animate-pulse-glow"
          disabled={!canGoNext || isLoading}
        >
          {isLoading ? (
            <>
              <SpinnerIcon className="w-5 h-5 animate-spin" />
              <span>{loadingText}</span>
            </>
          ) : (
            <>
              <span>{nextButtonText()}</span>
              <ArrowRightIcon className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </footer>
  );
};

export default Navigation;