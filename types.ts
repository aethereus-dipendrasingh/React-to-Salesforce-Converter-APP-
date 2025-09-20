
import React from 'react';

// fix: Define Step interface used in App.tsx and StepIndicator.tsx
export interface Step {
  name: string;
  // FIX: Made component optional as it's not provided in App.tsx for the StepIndicator, resolving the type error.
  component?: React.ReactNode;
}

// fix: Define SalesforceMappingItem interface used in ConversionReport
export interface SalesforceMappingItem {
  used: boolean;
  reason: string;
  objects?: string[];
  features?: string[];
}

// fix: Define ComponentMapping interface used in ConversionReport
export interface ComponentMapping {
  reactComponent: string;
  lwcComponent: string;
  notes: string;
}

// fix: Define SalesforceObject interface used in ConversionReport
export interface SalesforceObject {
  objectName: string;
  fields: string[];
  purpose: string;
}

// fix: Define BackendLogic interface used in ConversionReport
export interface BackendLogic {
  area: string;
  implementation: string;
  details: string;
}

// fix: Define the main ConversionReport interface used by the Gemini service and report components
export interface ConversionReport {
  summary: string;
  salesforceMapping: {
    salesCloud: SalesforceMappingItem;
    serviceCloud: SalesforceMappingItem;
    experienceCloud: SalesforceMappingItem;
  };
  componentMappings: ComponentMapping[];
  objectModel: SalesforceObject[];
  backendLogic: BackendLogic[];
  limitations: string[];
}