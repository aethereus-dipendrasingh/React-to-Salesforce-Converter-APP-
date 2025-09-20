import React from 'react';
import type { ConversionReport, SalesforceMappingItem } from '../../types';
import { SalesCloudIcon, ServiceCloudIcon, ExperienceCloudIcon } from '../icons/BrandIcons';

interface ConfigurationStepProps {
  report: ConversionReport | null;
}

const InfoCard: React.FC<{
  title: string;
  icon: React.ReactNode;
  mapping: SalesforceMappingItem | undefined;
  delay: string;
}> = ({ title, icon, mapping, delay }) => {
  if (!mapping || !mapping.used) return null;

  return (
    <div className={`glass-container rounded-xl p-6 animate-slide-up border-white/10`} style={{ animationDelay: delay }}>
      <div className="flex items-start gap-4">
        <div className="bg-accent-pink/20 text-accent-pink p-2 rounded-full">{icon}</div>
        <div>
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <p className="text-sm text-gray-400 mt-1">{mapping.reason}</p>
          <div className="mt-4">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {title === 'Experience Cloud' ? 'Features' : 'Proposed Objects'}
            </h4>
            <ul className="mt-2 space-y-1">
              {(mapping.objects || mapping.features)?.map(item => (
                <li key={item} className="text-sm text-gray-300 font-mono bg-primary/50 px-2 py-1 rounded-md">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const ConfigurationStep: React.FC<ConfigurationStepProps> = ({ report }) => {
  if (!report) {
    return <div className="text-center">Loading configuration...</div>;
  }

  return (
    <div className="animate-fade-in w-full">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white">Proposed Salesforce Configuration</h2>
        <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
          Based on our analysis, here’s the recommended Salesforce setup. Review and proceed to deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InfoCard title="Sales Cloud" icon={<SalesCloudIcon className="w-6 h-6"/>} mapping={report.salesforceMapping.salesCloud} delay="0s" />
        <InfoCard title="Service Cloud" icon={<ServiceCloudIcon className="w-6 h-6"/>} mapping={report.salesforceMapping.serviceCloud} delay="100ms" />
        <InfoCard title="Experience Cloud" icon={<ExperienceCloudIcon className="w-6 h-6"/>} mapping={report.salesforceMapping.experienceCloud} delay="200ms" />
      </div>
    </div>
  );
};

export default ConfigurationStep;
