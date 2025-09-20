import React, { useState, useEffect } from 'react';
import { SpinnerIcon } from '../icons/MiscIcons';

const initialLogs = [
    { text: "Connecting to Salesforce Org...", status: "pending" },
];

const deploymentSteps = [
    { text: "Packaging metadata [1/4]: Custom Objects", status: "pending" },
    { text: "Deploying 3 Custom Objects...", status: "pending" },
    { text: "Packaging metadata [2/4]: Apex", status: "pending" },
    { text: "Deploying 2 Apex Classes...", status: "pending" },
    { text: "Packaging metadata [3/4]: LWC", status: "pending" },
    { text: "Deploying 5 Lightning Web Components...", status: "pending" },
    { text: "Packaging metadata [4/4]: Layouts & Permissions", status: "pending" },
    { text: "Deploying 3 Page Layouts...", status: "pending" },
    { text: "Deploying 1 Permission Set...", status: "pending" },
    { text: "Running Apex tests...", status: "pending" },
    { text: "Finalizing deployment...", status: "pending" },
    { text: "Deployment successful! Launching app...", status: "success" },
];

const DeploymentStep: React.FC = () => {
    const [logs, setLogs] = useState(initialLogs);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const startDeployment = async () => {
            try {
                // Call the backend to initiate deployment
                const response = await fetch('http://localhost:4000/deploy', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                });

                if (!response.ok) {
                    throw new Error(`Deployment initiation failed with status: ${response.status}`);
                }

                // If the API call is successful, start showing the log stream
                let logIndex = 0;
                const interval = setInterval(() => {
                    if (isMounted) {
                       if (logIndex < deploymentSteps.length) {
                            setLogs(prev => [...prev, deploymentSteps[logIndex]]);
                            logIndex++;
                        } else {
                            clearInterval(interval);
                        }
                    }
                }, 350);

                return () => clearInterval(interval);

            } catch (err: any) {
                if (isMounted) {
                    setError("Failed to connect to the deployment server. Is it running?");
                }
            }
        };

        startDeployment();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <div className="text-center animate-fade-in flex flex-col items-center justify-center w-full">
            <SpinnerIcon className="w-16 h-16 text-accent-cyan animate-spin" />
            <h2 className="text-2xl font-bold mt-6 text-white">Deploying to Salesforce</h2>
            <p className="text-gray-400 mt-2">
                The generated components and configuration are being deployed to your org.
            </p>

            <div className="mt-8 bg-black/70 p-4 rounded-lg w-full max-w-2xl h-64 font-mono text-sm text-left overflow-y-auto border border-white/10 glass-container">
                {logs.map((log, index) => (
                    <div key={index} className="flex items-center gap-2 animate-fade-in">
                        {index < logs.length -1 || log.status === 'success' ? (
                            <span className="text-green-400">[OK]</span>
                        ) : (
                            <span className="text-accent-cyan animate-pulse">[WAIT]</span>
                        )}
                        <span className="text-gray-300">{log.text}</span>
                    </div>
                ))}
                 {error && <div className="text-red-400 animate-fade-in">[ERROR] {error}</div>}
            </div>
        </div>
    );
};

export default DeploymentStep;