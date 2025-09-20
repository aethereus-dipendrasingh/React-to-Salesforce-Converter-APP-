
import { GoogleGenAI, Type } from "@google/genai";
import type { ConversionReport } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        summary: { type: Type.STRING, description: 'A brief, one-paragraph overview of the conversion strategy.' },
        salesforceMapping: {
            type: Type.OBJECT,
            properties: {
                salesCloud: { 
                    type: Type.OBJECT,
                    properties: {
                        used: { type: Type.BOOLEAN },
                        reason: { type: Type.STRING },
                        objects: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["used", "reason", "objects"]
                },
                serviceCloud: {
                    type: Type.OBJECT,
                    properties: {
                        used: { type: Type.BOOLEAN },
                        reason: { type: Type.STRING },
                        objects: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["used", "reason", "objects"]
                },
                experienceCloud: {
                    type: Type.OBJECT,
                    properties: {
                        used: { type: Type.BOOLEAN },
                        reason: { type: Type.STRING },
                        features: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["used", "reason", "features"]
                },
            },
            required: ["salesCloud", "serviceCloud", "experienceCloud"]
        },
        componentMappings: {
            type: Type.ARRAY,
            description: 'Mapping of React components to Lightning Web Components (LWCs).',
            items: {
                type: Type.OBJECT,
                properties: {
                    reactComponent: { type: Type.STRING },
                    lwcComponent: { type: Type.STRING },
                    notes: { type: Type.STRING },
                },
                required: ["reactComponent", "lwcComponent", "notes"]
            }
        },
        objectModel: {
            type: Type.ARRAY,
            description: 'Proposed Salesforce custom objects and fields.',
            items: {
                type: Type.OBJECT,
                properties: {
                    objectName: { type: Type.STRING },
                    fields: { type: Type.ARRAY, items: { type: Type.STRING } },
                    purpose: { type: Type.STRING },
                },
                required: ["objectName", "fields", "purpose"]
            }
        },
        backendLogic: {
            type: Type.ARRAY,
            description: 'Recommendations for backend logic using Apex.',
            items: {
                type: Type.OBJECT,
                properties: {
                    area: { type: Type.STRING },
                    implementation: { type: Type.STRING },
                    details: { type: Type.STRING },
                },
                required: ["area", "implementation", "details"]
            }
        },
        limitations: {
            type: Type.ARRAY,
            description: 'Potential limitations or areas requiring manual intervention.',
            items: { type: Type.STRING }
        }
    },
    required: ["summary", "salesforceMapping", "componentMappings", "objectModel", "backendLogic", "limitations"]
};


export const generateConversionReport = async (userInput: string): Promise<ConversionReport> => {
    const prompt = `
        You are an expert Salesforce architect and senior React developer specializing in migrating web applications to the Salesforce platform. A user has provided a React application for conversion.

        React App Input: "${userInput}"

        Your task is to generate a detailed, plausible conversion report for transforming this React application into a fully functional Salesforce application. The report must be in a structured JSON format.

        Based on the typical structure and purpose of a modern React app given the input, infer its likely features (e.g., user authentication, data dashboards, e-commerce, support ticketing, project management) and generate a comprehensive conversion plan.

        The JSON output must adhere strictly to the provided schema. Generate at least 5 component mappings, 3 custom objects, and 2 backend logic points. Make the content realistic, technically sound, and detailed. For object fields, suggest both a name and a data type (e.g., "Status__c (Picklist)").
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.7,
            },
        });
        
        const jsonText = response.text.trim();
        const reportData = JSON.parse(jsonText);

        return reportData as ConversionReport;

    } catch (error) {
        console.error("Error generating conversion report:", error);
        throw new Error("Failed to generate conversion report from Gemini API. Please check your API key and network connection.");
    }
};
