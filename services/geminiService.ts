import { GoogleGenAI } from "@google/genai";

// NOTE: In a real production app, this key should be proxied through a backend
// to avoid exposing it to the client. For this demo/prototype, we assume it's in env.

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient && process.env.API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const askAiTutor = async (
  context: string,
  question: string,
  userLevel: string = 'Beginner'
): Promise<string> => {
  const client = getAiClient();
  if (!client) {
    return "AI Tutor is currently unavailable (Missing API Key). Please configure the API Key in your environment.";
  }

  try {
    const prompt = `
      You are an expert technical tutor named "Ada". 
      Your student is currently at a ${userLevel} level.
      
      Context (Current Lesson Content):
      "${context.substring(0, 2000)}..." 

      Student Question: "${question}"

      Please answer the student's question clearly and concisely. 
      Use analogies if possible. Keep the tone encouraging and educational.
      Format the response in Markdown.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the knowledge base right now.";
  }
};