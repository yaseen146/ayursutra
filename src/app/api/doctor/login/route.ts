import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password required' }, { status: 400 });
    }

    if (!supabase) {
      return NextResponse.json({ error: 'Database connection not initialized' }, { status: 500 });
    }

    // Check if doctor exists
    const { data: existingDoctor, error: fetchError } = await supabase
      .from('Doctors')
      .select('*')
      .eq('username', username)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') {
      // PGRST116 is "no rows found", handle actual errors
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    if (existingDoctor) {
      if (existingDoctor.password === password) {
        return NextResponse.json({ success: true, doctor: existingDoctor });
      } else {
        return NextResponse.json({ error: 'Invalid password for existing username' }, { status: 401 });
      }
    } else {
      // Create new doctor since it doesn't exist
      const { data: newDoctor, error: insertError } = await supabase
        .from('Doctors')
        .insert([{ username, password }])
        .select()
        .single();

      if (insertError) {
        return NextResponse.json({ error: insertError.message }, { status: 500 });
      }

      return NextResponse.json({ success: true, doctor: newDoctor });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error during auth' }, { status: 500 });
  }
}
