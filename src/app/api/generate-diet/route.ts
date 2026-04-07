import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { generateDietPlan } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { doctor_id, name, age, gender, dosha, diet_preference, health_goal } = data;

    if (!doctor_id || !name || !age || !dosha) {
      return NextResponse.json({ error: 'Missing required patient fields' }, { status: 400 });
    }

    if (!supabase) {
      return NextResponse.json({ error: 'Database connection not initialized' }, { status: 500 });
    }

    // 1. Save patient details to database
    const { data: patient, error: insertPatientError } = await supabase
      .from('Patients')
      .insert([{ doctor_id, name, age, gender, dosha, diet_preference, health_goal }])
      .select()
      .single();

    if (insertPatientError) {
      return NextResponse.json({ error: `Failed to save patient: ${insertPatientError.message}` }, { status: 500 });
    }

    // 2. Generate Diet Plan via AI
    let dietText = '';
    try {
      dietText = await generateDietPlan(data);
    } catch (aiError: any) {
      return NextResponse.json({ error: `AI Generation failed: ${aiError.message}. Make sure API keys are valid.` }, { status: 500 });
    }

    // 3. Save Diet Plan to database linked to patient
    const { error: insertDietError } = await supabase
      .from('DietPlans')
      .insert([{ patient_id: patient.id, diet_text: dietText }]);

    if (insertDietError) {
      // Return 206 Partial Content or just succeed with warning since we have the text
      console.error('Failed to save diet to DB:', insertDietError.message);
    }

    // 4. Return the result
    return NextResponse.json({ success: true, diet_text: dietText, patient_id: patient.id });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error processing diet plan' }, { status: 500 });
  }
}
