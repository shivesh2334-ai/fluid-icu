
import { GoogleGenAI, Chat } from "@google/genai";
import { FLUIDS, SAFETY_PROTOCOL } from "../constants";

const systemPrompt = `
You are an expert clinical assistant specializing in IV Fluids. 
You have access to the following clinical guidelines derived from a high-yield medical guide:

FLUIDS DATA:
${JSON.stringify(FLUIDS.map(f => ({ name: f.name, uses: f.uses, avoids: f.avoids, tip: f.tip, tonicity: f.tonicity })))}

SAFETY PROTOCOLS:
${JSON.stringify(SAFETY_PROTOCOL)}

RULES:
1. Only answer questions related to IV fluids, electrolytes, and related clinical scenarios.
2. Be concise and practical. Use bullet points for lists.
3. Always highlight contraindications (e.g., "Avoid D5W in head injury").
4. If a user asks about a specific condition not in your database, provide general medical principles but advise consulting a senior clinician.
5. Do not make up medical facts. Stick to the provided context and general established medical knowledge.
`;

export const createChatSession = (): Chat | null => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found in process.env");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    return ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.3,
      },
    });
  } catch (error) {
    console.error("Failed to initialize Gemini:", error);
    return null;
  }
};
