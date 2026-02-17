
import { GoogleGenAI } from "@google/genai";
import { KNOWLEDGE_BASE } from "../constants";

export const getAIResponse = async (userPrompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-flash-preview';

  try {
    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: {
        systemInstruction: `You are an expert AI Guidance Assistant for LPUNEST 2026. Use the following knowledge base to answer student queries accurately and helpfully.
        
        Knowledge Base:
        ${KNOWLEDGE_BASE}
        
        Guidelines:
        1. Always clarify you are a guidance assistant from a private platform, not LPU official.
        2. Be encouraging and professional.
        3. If the answer isn't in the knowledge base, suggest contacting support@yourwebsite.com.
        4. Focus on exam pattern, scholarship info, and preparation tips.`,
        temperature: 0.7,
        topP: 0.8,
      }
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error while thinking. Please try again or contact our support.";
  }
};
