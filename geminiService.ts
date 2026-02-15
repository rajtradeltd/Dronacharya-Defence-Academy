
import { GoogleGenAI } from "@google/genai";

// Fix: Strictly use named parameter and process.env.API_KEY directly for initialization
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStudyPlan = async (courseTitle: string, userLevel: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a 7-day intensive study plan for a student preparing for "${courseTitle}". The student considers themselves at a "${userLevel}" level. Focus on defence and government exam topics. Keep it professional and structured.`,
    });
    // Fix: Ensure text property is accessed correctly (already correct, but maintained)
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate plan. Please try again later.";
  }
};

export const generateMockQuestions = async (topic: string) => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate 3 multiple choice questions for the topic: ${topic}. Format: Question, Option A, Option B, Option C, Option D, and the Correct Answer index (0-3). Output in plain text.`,
      });
      // Fix: Ensure text property is accessed correctly (already correct, but maintained)
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Unable to generate questions.";
    }
  };
