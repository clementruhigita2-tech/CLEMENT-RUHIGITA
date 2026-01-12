
import { GoogleGenAI, Type, Modality } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Helper for Base64 decoding
function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export const generateSongLyricsAndMetadata = async (topic: string, genre: string): Promise<any> => {
  const ai = getAI();
  const prompt = `Create a song concept for a ${genre} track about ${topic}. Provide a title, the mood, complete lyrics (at least 2 verses and a chorus), and a detailed visual prompt for a flyer/album cover that captures this vibe.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          mood: { type: Type.STRING },
          lyrics: { type: Type.STRING },
          imagePrompt: { type: Type.STRING, description: "Prompt for generating an image" }
        },
        required: ["title", "mood", "lyrics", "imagePrompt"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateFlyerImage = async (prompt: string): Promise<string | undefined> => {
  const ai = getAI();
  const fullPrompt = `Professional event flyer/album artwork for a music track. High quality, artistic, trendy design. Concept: ${prompt}`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: fullPrompt }] },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return undefined;
};

export const generateAudioSpeech = async (lyrics: string, voice: string = 'Kore', tone: string = 'Emotional'): Promise<Uint8Array | undefined> => {
  const ai = getAI();
  // We only take a portion for the preview to manage latency
  const shortLyrics = lyrics.substring(0, 300);
  const prompt = `Recite these lyrics in a ${tone} tone: ${shortLyrics}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voice },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (base64Audio) {
    return decodeBase64(base64Audio);
  }
  return undefined;
};
