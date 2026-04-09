import { GoogleGenAI } from '@google/genai';

// Initialize the Google Gen AI client checking if the key exists to prevent immediate crash on build
const genAI = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;

export async function generateDietPlan(patientData: any, retries = 3): Promise<string> {
  if (!genAI) {
    throw new Error('System error: API connectivity is missing. Please contact support.');
  }

  const prompt = `You are an expert Ayurvedic doctor. Generate an Ayurvedic diet plan based on the following patient details:
Name: ${patientData.name}
Age: ${patientData.age}
Gender: ${patientData.gender}
Dominant Dosha: ${patientData.dosha}
Diet Preference: ${patientData.diet_preference}
Health Goal: ${patientData.health_goal}

Format the response clearly using markdown. Include:
- Breakfast
- Lunch
- Dinner
- Snacks
- A short explanation of why this diet suits their Dosha and health goal.`;

  for (let i = 0; i < retries; i++) {
    try {
      const response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      if (!response.text) {
         throw new Error('Empty response from AI engine');
      }
      return response.text;
    } catch (error: any) {
      if (i === retries - 1) {
        // Last attempt failed
        const errMessage = error.message?.toLowerCase() || '';
        if (errMessage.includes('503') || errMessage.includes('overloaded') || errMessage.includes('quota')) {
          throw new Error('Our AI analysis engine is currently handling heavy traffic. Please wait a moment and try again.');
        }
        throw new Error('We encountered an issue preparing the Ayurvedic analysis. Please try again shortly.');
      }
      // Wait before retrying (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, 1500 * (i + 1)));
    }
  }
  
  throw new Error('Failed to connect to the AI service. Please try again.');
}
