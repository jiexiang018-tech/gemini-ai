
import { GoogleGenAI } from "@google/genai";
import type { Part } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = async (file: File): Promise<Part> => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

export const runMultiModalQuery = async (prompt: string, imageFile: File | null): Promise<string> => {
  if (!prompt && !imageFile) {
    throw new Error("Either a prompt or an image must be provided.");
  }
  
  const model = 'gemini-2.5-flash';
  
  const parts: Part[] = [];
  
  if (imageFile) {
    const imagePart = await fileToGenerativePart(imageFile);
    parts.push(imagePart);
  }

  if (prompt) {
    parts.push({ text: prompt });
  }

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: { parts: parts },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get response from AI. Please check the console for more details.");
  }
};
