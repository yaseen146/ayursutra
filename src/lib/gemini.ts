import { GoogleGenAI } from '@google/genai';

// Initialize the Google Gen AI client checking if the key exists to prevent immediate crash on build
const genAI = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;

export async function generateDietPlan(patientData: any) {
  if (!genAI) {
    throw new Error('GEMINI_API_KEY is not defined in environment variables');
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

  const response = await genAI.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text || '';
}
