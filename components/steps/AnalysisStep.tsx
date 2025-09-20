import React from 'react';
import { ConversionAnimation } from '../animations/ConversionAnimation';

const AnalysisStep: React.FC = () => {
    return (
        <div className="text-center animate-fade-in flex flex-col items-center justify-center h-full">
            <h2 className="text-3xl font-bold text-white">Performing Deep Analysis</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
                Our AI is deconstructing your React app and mapping its architecture to Salesforce best practices.
            </p>
            <div className="w-full max-w-2xl mt-8">
                 <ConversionAnimation />
            </div>
        </div>
    );
};

export default AnalysisStep;
