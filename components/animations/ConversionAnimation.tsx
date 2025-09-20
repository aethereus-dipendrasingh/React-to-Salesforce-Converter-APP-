import React from 'react';
import { SalesforceIcon, ReactIcon } from '../icons/BrandIcons';

const styles = `
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
  @keyframes flow {
    0% { transform: translate(-20px, 0); opacity: 0; }
    20%, 70% { transform: translate(0, 0); opacity: 1; }
    100% { transform: translate(20px, 0); opacity: 0; }
  }
  .data-bit {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    position: absolute;
    animation: flow 2s infinite cubic-bezier(0.7, 0, 0.3, 1);
  }
`;

export const ConversionAnimation: React.FC = () => {
    return (
        <>
            <style>{styles}</style>
            <div className="relative flex items-center justify-center gap-8 md:gap-16 my-8 p-4 h-48 glass-container rounded-2xl glowing-border">
                {/* Left Side: React */}
                <div className="flex flex-col items-center gap-2 animate-float" style={{ animationDelay: '0s' }}>
                    <ReactIcon className="w-20 h-20 text-react-blue" />
                    <span className="font-semibold text-lg text-react-blue">React App</span>
                </div>

                {/* Center: Conversion Flow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-1 bg-white/10 rounded-full">
                    <div className="data-bit bg-accent-pink" style={{ top: '-2px', left: '10%', animationDelay: '0s' }}></div>
                    <div className="data-bit bg-accent-cyan" style={{ top: '-2px', left: '30%', animationDelay: '0.3s' }}></div>
                    <div className="data-bit bg-accent-pink" style={{ top: '-2px', left: '50%', animationDelay: '0.6s' }}></div>
                    <div className="data-bit bg-accent-cyan" style={{ top: '-2px', left: '70%', animationDelay: '0.9s' }}></div>
                </div>

                {/* Right Side: Salesforce */}
                <div className="flex flex-col items-center gap-2 animate-float" style={{ animationDelay: '1.5s' }}>
                    <SalesforceIcon className="w-24 h-24 text-salesforce-blue" />
                    <span className="font-semibold text-lg text-salesforce-blue">Salesforce LWC</span>
                </div>
            </div>
        </>
    );
};
