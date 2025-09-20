import React from 'react';
import type { ConversionReport } from '../../types';
import { DownloadIcon, RefreshIcon, DatabaseIcon, ComponentIcon, LogicIcon, WarningIcon } from '../icons/ReportIcons';

interface ReportStepProps {
  report: ConversionReport | null;
  onReset: () => void;
  userInput: string;
}

const ReportSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="glass-container rounded-xl border-white/10 overflow-hidden">
        <div className="p-4 bg-black/20 border-b border-white/10 flex items-center gap-3">
            {icon}
            <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <div className="p-6">{children}</div>
    </div>
);

const ReportStep: React.FC<ReportStepProps> = ({ report, onReset, userInput }) => {
  if (!report) {
    return <div className="text-center text-red-500">Failed to generate report. Please try again.</div>;
  }

  const handleDownload = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(report, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = "conversion-report.json";
    link.click();
  };

  return (
    <div className="animate-fade-in w-full">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white">Conversion Complete!</h2>
        <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
          Your React project <span className="text-accent-cyan font-semibold">{`"${userInput}"`}</span> has been analyzed.
        </p>
      </div>

      <div className="space-y-6">
        <div className="glass-container rounded-xl p-6 border-accent-pink/50 shadow-lg shadow-accent-pink/10">
            <h3 className="text-xl font-bold text-accent-pink">Conversion Summary</h3>
            <p className="mt-2 text-gray-300">{report.summary}</p>
        </div>

        <ReportSection title="Component Mappings (React → LWC)" icon={<ComponentIcon />}>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="text-xs text-gray-400 uppercase bg-black/20">
                        <tr>
                            <th className="p-3">React Component</th>
                            <th className="p-3">LWC Equivalent</th>
                            <th className="p-3">Notes</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                        {report.componentMappings.map((m, i) => (
                            <tr key={i}>
                                <td className="p-3 font-mono text-react-blue">{m.reactComponent}</td>
                                <td className="p-3 font-mono text-salesforce-blue">{m.lwcComponent}</td>
                                <td className="p-3 text-sm text-gray-400">{m.notes}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </ReportSection>

        <ReportSection title="Salesforce Object Model" icon={<DatabaseIcon />}>
             <div className="space-y-4">
                {report.objectModel.map((obj, i) => (
                    <div key={i} className="bg-primary/50 p-4 rounded-lg">
                        <h4 className="font-bold text-salesforce-blue">{obj.objectName}</h4>
                        <p className="text-xs text-gray-400 italic mb-2">{obj.purpose}</p>
                        <div className="flex flex-wrap gap-2">
                            {obj.fields.map(field => <span key={field} className="text-xs font-mono bg-secondary text-gray-300 px-2 py-1 rounded">{field}</span>)}
                        </div>
                    </div>
                ))}
            </div>
        </ReportSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ReportSection title="Backend Logic (Apex)" icon={<LogicIcon />}>
                 <ul className="space-y-3">
                    {report.backendLogic.map((l, i) => (
                        <li key={i}>
                            <h4 className="font-semibold text-white">{l.area} <span className="text-xs bg-accent-pink/50 text-accent-pink px-2 py-0.5 rounded-full">{l.implementation}</span></h4>
                            <p className="text-sm text-gray-400">{l.details}</p>
                        </li>
                    ))}
                </ul>
            </ReportSection>
            <ReportSection title="Limitations & Manual Steps" icon={<WarningIcon />}>
                 <ul className="space-y-2 list-disc list-inside text-yellow-400">
                    {report.limitations.map((l, i) => (
                        <li key={i}><span className="text-gray-300">{l}</span></li>
                    ))}
                </ul>
            </ReportSection>
        </div>
      </div>
      
      <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
        <button onClick={handleDownload} className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-300">
            <DownloadIcon className="w-5 h-5"/> Download Report
        </button>
        <button onClick={onReset} className="w-full sm:w-auto bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-300">
            <RefreshIcon className="w-5 h-5"/> Start New Conversion
        </button>
      </div>
    </div>
  );
};

export default ReportStep;
