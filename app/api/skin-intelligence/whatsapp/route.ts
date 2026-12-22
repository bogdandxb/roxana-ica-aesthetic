import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-survey';

const UUID = /^[0-9a-f-]{36}$/i;

// Notează că clienta a apăsat butonul WhatsApp de la final (vizibil în admin).
export async function POST(request: NextRequest) {
  try {
    const { id, token } = await request.json();
    if (typeof id !== 'string' || typeof token !== 'string' || !UUID.test(id) || !UUID.test(token)) {
      return NextResponse.json({ error: 'Cerere invalidă' }, { status: 400 });
    }
    const now = new Date().toISOString();
    const { error } = await supabaseAdmin
      .from('skin_intelligence_leads')
      .update({ whatsapp_click_at: now, updated_at: now })
      .eq('id', id)
      .eq('token', token);
    if (error) return NextResponse.json({ error: 'Eroare la salvare' }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Eroare server' }, { status: 500 });
  }
}
