
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGadgetAdvice = async (userNeeds: string, customSystemInstruction?: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userNeeds,
      config: {
        systemInstruction: customSystemInstruction || "You are an expert gadget advisor for Marvorel Store in Aba, Nigeria. Keep it friendly and mention Aba's local context."
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't generate advice right now.";
  }
};

export const analyzeImage = async (base64Data: string, mimeType: string, prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType } },
          { text: prompt }
        ]
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return "Error analyzing the image. Please ensure it's a clear photo of a gadget or document.";
  }
};

export const generateProductVisual = async (prompt: string) => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `Professional high-end product photography of: ${prompt}. Cinematic lighting, 8k resolution, sleek aesthetic, marvorel tech style.`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64Data = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64Data}`;
    }
    throw new Error("No image generated");
  } catch (error) {
    console.error("Imagen API Error:", error);
    return null;
  }
};
