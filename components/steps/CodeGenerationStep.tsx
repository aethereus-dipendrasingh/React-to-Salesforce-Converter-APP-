

import React, { useState, useEffect } from 'react';
import { SpinnerIcon } from '../icons/MiscIcons';

const codeGenerationLogs = [
    { text: "Reading conversion plan...", type: "system" },
    { text: "Generating LWC: <navBar />", type: "lwc" },
    { text: "Generating LWC: <userProfileCard />", type: "lwc" },
    { text: "Generating LWC: <dashboardChart />", type: "lwc" },
    { text: "Generating LWC: <taskList />", type: "lwc" },
    { text: "Generating LWC: <dataGrid />", type: "lwc" },
    { text: "Generating Apex: AccountController.cls", type: "apex" },
    { text: "Generating Apex: ProjectDataService.cls", type: "apex" },
    { text: "Creating Object: Project__c", type: "object" },
    { text: "Creating Object: Task__c", type: "object" },
    { text: "Creating Object: Report_Data__c", type: "object" },
    { text: "Packaging metadata for deployment...", type: "system" },
    { text: "Code generation complete!", type: "success" },
];

const CodeGenerationStep: React.FC = () => {
    const [logs, setLogs] = useState<typeof codeGenerationLogs>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setLogs(prevLogs => {
                if (prevLogs.length < codeGenerationLogs.length) {
                    return [...prevLogs, codeGenerationLogs[prevLogs.length]];
                }
                clearInterval(interval);
                return prevLogs;
            });
        }, 300);

        return () => clearInterval(interval);
    }, []);
    
    const getLogColor = (type: string) => {
        switch (type) {
            case 'lwc': return 'text-salesforce-blue';
            case 'apex': return 'text-red-400';
            case 'object': return 'text-yellow-400';
            case 'success': return 'text-green-400';
            default: return 'text-accent-cyan';
        }
    }

    return (
        <div className="text-center animate-fade-in flex flex-col items-center justify-center w-full">
            <SpinnerIcon className="w-16 h-16 text-accent-cyan animate-spin" />
            <h2 className="text-2xl font-bold mt-6 text-white">Generating Salesforce Code</h2>
            <p className="text-gray-400 mt-2 max-w-xl">
                The AI is now writing the necessary code based on the approved configuration.
            </p>

            <div className="mt-8 bg-black/70 p-4 rounded-lg w-full max-w-2xl h-64 font-mono text-sm text-left overflow-y-auto border border-white/10 glass-container">
                {logs.map((log, index) => (
                    <div key={index} className="flex items-center gap-2 animate-fade-in">
                        <span className={`${getLogColor(log.type)}`}>
                           {`[${log.type.toUpperCase()}]`}
                        </span>
                        <span className="text-gray-300">{log.text}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CodeGenerationStep;