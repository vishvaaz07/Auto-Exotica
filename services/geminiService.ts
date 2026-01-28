import { GoogleGenAI, Type } from "@google/genai";
import { Car } from "../types";

// Helper to generate random IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

export const fetchCarsFromAI = async (): Promise<Car[]> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Generate a list of 6 unique, exciting cars. Include a mix of hypercars, classics, and futuristic concepts. For each, provide a name, a compelling short description (max 20 words), and a category (e.g., 'Hypercar', 'Classic', 'Concept').",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            category: { type: Type.STRING },
          },
          required: ["name", "description", "category"],
        },
      },
    },
  });

  const data = JSON.parse(response.text || "[]");

  // Map the AI response to our Car interface, adding placeholder images
  // Note: Since we can't generate real images of specific cars without an image model and 
  // complex prompt engineering for this specific constraints, we use high-quality placeholders.
  return data.map((item: any, index: number) => ({
    id: generateId(),
    name: item.name,
    description: item.description,
    category: item.category,
    // Using distinct seeds to ensure different images
    imageUrl: `https://picsum.photos/800/600?random=${index + Date.now()}`,
  }));
};