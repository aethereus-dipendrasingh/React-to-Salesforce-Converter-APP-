import React, { useState, useEffect } from 'react';
import type { Step, ConversionReport } from './types';
import { generateConversionReport } from './services/geminiService';

// Import all components
import Header from './components/Header';
import StepIndicator from './components/StepIndicator';
import Navigation from './components/Navigation';
import InputStep from './components/steps/InputStep';
import AnalysisStep from './components/steps/AnalysisStep';
import ConfigurationStep from './components/steps/ConfigurationStep';
import CodeGenerationStep from './components/steps/CodeGenerationStep';
import AuthenticationStep from './components/steps/AuthenticationStep';
import DeploymentStep from './components/steps/DeploymentStep';
import ReportStep from './components/steps/ReportStep';

const App: React.FC = () => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [userInput, setUserInput] = useState('');
    const [report, setReport] = useState<ConversionReport | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [analysisMessage, setAnalysisMessage] = useState('Analyzing...');

    const steps: Step[] = [
        { name: 'Input' },
        { name: 'Analysis' },
        { name: 'Configuration' },
        { name: 'Code Gen' },
        { name: 'Auth' },
        { name: 'Deploy' },
        { name: 'Report' },
    ];
    
    // Check for auth status on component mount from redirect
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const authStatus = urlParams.get('auth_status');
        
        if (authStatus === 'success') {
            try {
                const savedState = sessionStorage.getItem('app_state');
                if (savedState) {
                    const { stepIndex, input, reportData } = JSON.parse(savedState);
                    setCurrentStepIndex(stepIndex);
                    setUserInput(input);
                    setReport(reportData);
                    setIsAuthenticated(true);
                }
            } catch (e) {
                console.error("Failed to restore state from session storage", e);
                handleReset();
            } finally {
                // Clean up URL and session storage
                window.history.replaceState(null, '', window.location.pathname);
                sessionStorage.removeItem('app_state');
            }
        } else if (authStatus === 'error') {
            setError("Salesforce authentication failed. Please try again.");
            window.history.replaceState(null, '', window.location.pathname);
            sessionStorage.removeItem('app_state');
        }
    }, []);


    const handleReset = () => {
        setCurrentStepIndex(0);
        setUserInput('');
        setReport(null);
        setError(null);
        setIsLoading(false);
        setIsAuthenticated(false);
        sessionStorage.removeItem('app_state');
    };

    const handleNext = async () => {
        setError(null);

        // Step 0 -> 1 & 2: Input -> Analysis -> Configuration
        if (currentStepIndex === 0) {
            if (!userInput.trim()) {
                setError("Please provide a GitHub URL or upload a file.");
                return;
            }

            const isUrlInput = userInput.trim().toLowerCase().startsWith('http');
            if (isUrlInput) {
                const url = userInput.trim();
                const githubRepoRegex = /^https:\/\/github\.com\/([^/]+)\/([^/]+?)(\.git)?(\/)?$/i;
                const match = url.match(githubRepoRegex);

                if (!match) {
                    setError("Invalid GitHub URL format. Please use 'https://github.com/user/repo'.");
                    return;
                }
                
                setIsLoading(true);
                setAnalysisMessage("Validating URL...");

                try {
                    const [, owner, repo] = match;
                    const apiUrl = `https://api.github.com/repos/${owner}/${repo}`;
                    const response = await fetch(apiUrl);
                    
                    if (!response.ok) {
                         if (response.status === 404) {
                             throw new Error("This repository is not public or does not exist.");
                         }
                         throw new Error(`GitHub API validation failed with status: ${response.status}.`);
                    }
                    
                    setAnalysisMessage("Analyzing Project...");
                    setCurrentStepIndex(1); 
                    
                    const generatedReport = await generateConversionReport(userInput);
                    setReport(generatedReport);
                    setCurrentStepIndex(2);

                } catch (err: any) {
                    setError(err.message || "An unknown error occurred during validation.");
                    setCurrentStepIndex(0);
                } finally {
                    setIsLoading(false);
                }

            } else { // Handle ZIP file input
                setIsLoading(true);
                setAnalysisMessage("Analyzing Project...");
                setCurrentStepIndex(1);
                try {
                    const generatedReport = await generateConversionReport(userInput);
                    setReport(generatedReport);
                    setCurrentStepIndex(2);
                } catch (err: any) {
                    setError(err.message || "An unknown error occurred.");
                    setCurrentStepIndex(0);
                } finally {
                    setIsLoading(false);
                }
            }
            return;
        }
        
        // Configuration -> Code Gen
        if (currentStepIndex === 2) {
            setCurrentStepIndex(3);
            return;
        }

        // Authentication -> Deployment
        if (currentStepIndex === 4 && isAuthenticated) {
            setCurrentStepIndex(5);
            return;
        }
    };

    const handleBack = () => {
        if (currentStepIndex > 0 && !isLoading) {
            setError(null);
            if (currentStepIndex === 4 || currentStepIndex === 5) {
                setIsAuthenticated(false); // Reset auth if going back
                setCurrentStepIndex(3);
            } else if (currentStepIndex === 2) {
                setCurrentStepIndex(0); // Go from config back to input
            }
            else {
                setCurrentStepIndex(currentStepIndex - 1);
            }
        }
    };
    
    // Timer for auto-advancing steps
    useEffect(() => {
        let timer: number;
        if (currentStepIndex === 3) { // Code Generation
            timer = window.setTimeout(() => setCurrentStepIndex(4), 4500);
        } else if (currentStepIndex === 5) { // Deployment
            timer = window.setTimeout(() => setCurrentStepIndex(6), 5500);
        }
        return () => clearTimeout(timer);
    }, [currentStepIndex]);


    const renderCurrentStep = () => {
        switch (currentStepIndex) {
            case 0: return <InputStep userInput={userInput} onUserInput={setUserInput} error={error} />;
            case 1: return <AnalysisStep />;
            case 2: return <ConfigurationStep report={report} />;
            case 3: return <CodeGenerationStep />;
            case 4: return <AuthenticationStep isAuthenticated={isAuthenticated} appState={{ stepIndex: currentStepIndex, input: userInput, reportData: report }} />;
            case 5: return <DeploymentStep />;
            case 6: return <ReportStep report={report} onReset={handleReset} userInput={userInput} />;
            default: return null;
        }
    };

    const isNavVisible = [0, 2, 4].includes(currentStepIndex);
    const canGoNext = !isLoading && 
        (currentStepIndex !== 0 || !!userInput.trim()) &&
        (currentStepIndex !== 4 || isAuthenticated);

    const canGoBack = currentStepIndex > 0 && !isLoading && ![1, 3, 5, 6].includes(currentStepIndex);

    return (
        <div className="bg-primary min-h-screen text-white font-sans flex flex-col items-center p-4 sm:p-8">
            <Header />
            <main className="w-full max-w-5xl mx-auto flex flex-col items-center flex-grow mt-8">
                <StepIndicator steps={steps} currentStepIndex={currentStepIndex} />
                <div className="mt-12 w-full flex-grow flex items-center justify-center">
                    {renderCurrentStep()}
                </div>
                {isNavVisible && (
                    <Navigation
                        onNext={handleNext}
                        onBack={handleBack}
                        canGoNext={canGoNext}
                        canGoBack={canGoBack}
                        currentStep={currentStepIndex}
                        isLoading={isLoading}
                        loadingText={analysisMessage}
                        isAuthenticated={isAuthenticated}
                    />
                )}
            </main>
        </div>
    );
};

export default App;