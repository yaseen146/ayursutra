import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET all patients for a doctor, and their diet plans
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get('doctorId');

    if (!doctorId) {
      return NextResponse.json({ error: 'Doctor ID required' }, { status: 400 });
    }

    if (!supabase) {
      return NextResponse.json({ error: 'Database connection not initialized' }, { status: 500 });
    }

    const { data: patients, error } = await supabase
      .from('Patients')
      .select('*, DietPlans(id, diet_text)')
      .eq('doctor_id', parseInt(doctorId))
      .order('id', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, patients });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

// DELETE a patient and their related diet plans safely
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('id');

    if (!patientId) {
      return NextResponse.json({ error: 'Patient ID required' }, { status: 400 });
    }

    if (!supabase) {
      return NextResponse.json({ error: 'Database connection not initialized' }, { status: 500 });
    }

    // 1. Delete associated diet plans first (Safe delete)
    const { error: dietDeleteError } = await supabase
      .from('DietPlans')
      .delete()
      .eq('patient_id', parseInt(patientId));

    if (dietDeleteError) {
      return NextResponse.json({ error: `Failed to delete related diet plans: ${dietDeleteError.message}` }, { status: 500 });
    }

    // 2. Delete the patient
    const { error: patientDeleteError } = await supabase
      .from('Patients')
      .delete()
      .eq('id', parseInt(patientId));

    if (patientDeleteError) {
      return NextResponse.json({ error: `Failed to delete patient: ${patientDeleteError.message}` }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
