
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getProjectEstimateAdvice = async (description: string) => {
  if (!API_KEY) return "AI Assistant is currently unavailable.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user is interested in a woodworking project from 'Wake Timber & Furnishings'. They say: "${description}". 
      As a sawmill expert, provide a very brief (2-3 sentences) professional response about what wood types might suit this (Oak, Walnut, Pine) and remind them that we specialize in 'true to size' custom cuts unlike big box stores. 
      Keep it encouraging and suggest they submit the quote form for exact pricing.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 150,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something went wrong getting advice, but feel free to reach out to us directly!";
  }
};
