import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// NOTE: API Key must be in process.env.API_KEY
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const sendChatMessage = async (
  message: string, 
  history: { role: 'user' | 'model', parts: { text: string }[] }[]
): Promise<string> => {
  try {
    if (!apiKey) {
        return "I'm sorry, my connection configuration (API Key) is missing. Please contact the administrator.";
    }

    const modelId = 'gemini-2.5-flash';
    
    const systemInstruction = `You are "SequelBot", a helpful, professional, and slightly witty AI consultant for the company "SequelString". 
    
    About SequelString:
    - We specialize in Intelligent Automation, Data Engineering, and Cloud Transformation.
    - We are similar to companies like UiPath but focused on bespoke implementation.
    
    Your role:
    - Answer questions about our services (RPA, AI, Cloud, Security).
    - Keep answers concise (under 100 words).
    `;

    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: systemInstruction,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I apologize, I couldn't generate a response.";
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the knowledge base right now. Please try again later.";
  }
};

export const generateImage = async (prompt: string): Promise<string | null> => {
  if (!apiKey) {
      console.warn("No API Key found for image generation");
      return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt },
        ],
      },
      // Config for image generation (aspect ratio 16:9 for web cards)
      config: {
        imageConfig: {
          aspectRatio: "16:9", 
        }
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return null;
  }
};