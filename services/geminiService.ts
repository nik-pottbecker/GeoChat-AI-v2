
import { GoogleGenAI } from "@google/genai";
import type { Source } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface GeminiResponse {
  text: string;
  sources: Source[];
}

export async function getChatResponse(
  prompt: string, 
  location: { latitude: number; longitude: number } | null
): Promise<GeminiResponse> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        tools: [{ googleSearch: {} }, { googleMaps: {} }],
        ...(location && {
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: location.latitude,
                longitude: location.longitude,
              },
            },
          },
        }),
      },
    });

    const text = response.text;
    const sources: Source[] = [];
    
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
      for (const chunk of groundingChunks) {
        if (chunk.web) {
          sources.push({
            type: 'web',
            title: chunk.web.title || 'Unknown Source',
            uri: chunk.web.uri,
          });
        } else if (chunk.maps) {
          sources.push({
            type: 'maps',
            title: chunk.maps.title || 'Map Location',
            uri: chunk.maps.uri,
          });
        }
      }
    }

    return { text, sources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get response from AI: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while fetching the AI response.");
  }
}
