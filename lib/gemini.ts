import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY! });

export interface Lead {
  id: number;
  companyName: string;
  contactName: string;
  jobTitle: string;
  email: string;
  linkedinUrl: string;
  website: string;
  location: string;
  companySize: string;
  industry: string;
  leadScore: number;
  whyThisLead: string;
  painPoints: string[];
  recommendedApproach: string;
}

export interface GenerateLeadsParams {
  industry: string;
  jobTitle: string;
  companySize: string;
  location: string;
  keywords?: string;
  count?: number;
}

const leadSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.INTEGER },
      companyName: { type: Type.STRING },
      contactName: { type: Type.STRING },
      jobTitle: { type: Type.STRING },
      email: { type: Type.STRING },
      linkedinUrl: { type: Type.STRING },
      website: { type: Type.STRING },
      location: { type: Type.STRING },
      companySize: { type: Type.STRING },
      industry: { type: Type.STRING },
      leadScore: { type: Type.INTEGER },
      whyThisLead: { type: Type.STRING },
      painPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
      recommendedApproach: { type: Type.STRING },
    },
    required: [
      "companyName", "contactName", "jobTitle", "email", 
      "location", "leadScore", "whyThisLead", "painPoints", "recommendedApproach"
    ],
  },
};

export async function generateAILeads(params: GenerateLeadsParams): Promise<Lead[]> {
  const prompt = `You are an expert B2B sales intelligence AI. Generate ${params.count || 10} highly realistic B2B sales leads.

Target Criteria:
- Industry: ${params.industry}
- Target Job Title: ${params.jobTitle}
- Company Size: ${params.companySize}
- Location: ${params.location}
- Focus Keywords: ${params.keywords || 'general'}

Make every lead unique, realistic, and varied across different company sizes and sub-industries within the criteria. Vary lead scores realistically.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: leadSchema,
        systemInstruction: "You are a professional B2B lead generation assistant. Provide only valid JSON data matching the requested schema.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as Lead[];
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}
