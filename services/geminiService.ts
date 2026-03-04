
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { AgeGroup, AGE_GROUP_CONFIG, LessonContent, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function withRetry<T>(fn: () => Promise<T>, retries = 1, delay = 500): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const isQuotaError = error?.message?.includes('quota') || error?.status === 429;
    if (retries > 0 && isQuotaError) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return withRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

export const generateLearningContent = async (
  subject: string, 
  ageGroup: AgeGroup, 
  topic: string,
  language: Language = 'nl'
): Promise<LessonContent> => {
  return withRetry(async () => {
    const model = "gemini-3-flash-preview";
    const config = AGE_GROUP_CONFIG[ageGroup];
    
    const langMap: Record<Language, string> = {
      nl: 'Nederlands',
      en: 'English',
      de: 'Deutsch',
      fr: 'Français',
      es: 'Español'
    };
    
    const targetLang = langMap[language];
    const diff = config.difficulty[language] || config.difficulty['en'];
    
    const prompt = `Teacher for ${ageGroup}. Lesson about "${topic}" (${subject}).
    GUIDELINES: ${diff}
    DO NOT mention AI, computers, or technology in the output. The child should feel this is a magical storybook experience.
    
    JSON FORMAT:
    {
      "storyTitle": "Short & catchy",
      "storyText": "Max 3-4 sentences",
      "imagePrompt": "Simple cheerful illustration of [TOPIC]",
      "quiz": [
        {
          "preExplanation": "1 sentence context",
          "question": "Question (max 10 words)",
          "options": ["A", "B", "C"],
          "correctAnswer": "A",
          "explanation": "Short explanation",
          "imagePrompt": "Clear visual hint for the question"
        }
      ]
    }
    Output everything in ${targetLang}.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            storyTitle: { type: Type.STRING },
            storyText: { type: Type.STRING },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  preExplanation: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  imagePrompt: { type: Type.STRING }
                },
                required: ["preExplanation", "question", "options", "correctAnswer", "explanation", "imagePrompt"]
              }
            },
            imagePrompt: { type: Type.STRING }
          },
          required: ["storyTitle", "storyText", "quiz", "imagePrompt"]
        }
      }
    });

    return JSON.parse(response.text);
  });
};

export const generateLessonAudio = async (text: string, language: Language = 'nl') => {
  return withRetry(async () => {
    const prefixMap: Record<Language, string> = {
      nl: 'Vrolijk: ',
      en: 'Cheerful: ',
      de: 'Fröhlich: ',
      fr: 'Joyeux: ',
      es: 'Alegre: '
    };
    const prefix = prefixMap[language] || 'Cheerful: ';
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `${prefix}${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  });
};

export const generateLessonImage = async (prompt: string) => {
  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `Digital kids illustration, bright colors, simple shapes, storybook style: ${prompt}` }],
      },
      config: { imageConfig: { aspectRatio: "16:9" } }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  });
};
