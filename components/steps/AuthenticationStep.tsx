import React from 'react';
import { SalesforceIcon } from '../icons/BrandIcons';
import { CheckIcon } from '../icons/MiscIcons';

interface AuthenticationStepProps {
  isAuthenticated: boolean;
  appState: object; // State to be saved before redirect
}

const AuthenticationStep: React.FC<AuthenticationStepProps> = ({ isAuthenticated, appState }) => {
  const handleLogin = () => {
    try {
      // Save current app state to session storage to be restored after redirect
      sessionStorage.setItem('app_state', JSON.stringify(appState));
      // Redirect to the backend which will then redirect to Salesforce
      window.location.href = 'http://localhost:4000/login';
    } catch (error) {
      console.error("Failed to save state or redirect", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto animate-slide-up">
      <div className="text-center mb-8">
        <SalesforceIcon className="w-16 h-16 mx-auto text-salesforce-blue" />
        <h2 className="text-3xl font-bold text-white mt-4">Connect to Salesforce</h2>
        <p className="text-gray-400 mt-2">
          {isAuthenticated 
            ? `Welcome! You are now connected.`
            : "To deploy the package, please authenticate with your developer org or sandbox."}
        </p>
      </div>
      
      <div className="glass-container p-8 rounded-2xl glowing-border flex flex-col items-center">
        {isAuthenticated ? (
            <div className="text-center text-green-400">
                <CheckIcon className="w-12 h-12 mx-auto bg-green-500/20 p-2 rounded-full"/>
                <h3 className="text-xl font-bold mt-4">Authentication Successful</h3>
                <p className="text-gray-300 mt-1">Click "Deploy to Org" below to proceed.</p>
            </div>
        ) : (
            <>
                <button 
                  onClick={handleLogin}
                  className="w-full bg-[#00A1E0] hover:bg-[#0091ca] text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 text-lg"
                >
                  <SalesforceIcon className="w-7 h-7" />
                  Login with Salesforce
                </button>
                <p className="text-center text-xs text-gray-500 mt-6">
                  You will be redirected to the official Salesforce login page.
                </p>
            </>
        )}
      </div>
    </div>
  );
};

export default AuthenticationStep;