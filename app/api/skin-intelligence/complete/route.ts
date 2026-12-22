import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-survey';
import { sanitizeAnswers, computeResult, answersAsText, PROFILES } from '@/lib/skin-intelligence';

const UUID = /^[0-9a-f-]{36}$/i;

// Pasul 2: răspunsurile. Rezultatul se recalculează aici, nu se acceptă cel trimis de browser.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, token } = body;
    if (typeof id !== 'string' || typeof token !== 'string' || !UUID.test(id) || !UUID.test(token)) {
      return NextResponse.json({ error: 'Cerere invalidă' }, { status: 400 });
    }
    const answers = sanitizeAnswers(body.answers);
    if (!answers) return NextResponse.json({ error: 'Răspunsuri incomplete' }, { status: 400 });

    const r = computeResult(answers);
    const name = (c: string | null) => (c ? PROFILES[c as keyof typeof PROFILES].name : null);
    const now = new Date().toISOString();

    const { data, error } = await supabaseAdmin
      .from('skin_intelligence_leads')
      .update({
        raspunsuri: answersAsText(answers),
        profil_principal: name(r.primary),
        profil_secundar: name(r.secondary),
        profil_tertiar: name(r.third),
        completed_at: now,
        updated_at: now,
      })
      .eq('id', id)
      .eq('token', token)
      .select('id');

    if (error) {
      console.error('Supabase error (skin_intelligence complete):', error);
      return NextResponse.json({ error: 'Eroare la salvare' }, { status: 500 });
    }
    if (!data || data.length === 0) return NextResponse.json({ error: 'Solicitare negăsită' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Complete error (skin_intelligence):', err);
    return NextResponse.json({ error: 'Eroare server' }, { status: 500 });
  }
}
