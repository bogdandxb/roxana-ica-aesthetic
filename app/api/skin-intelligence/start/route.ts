import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-survey';
import { SOURCES, sanitizeAnswers, computeResult, answersAsText, PROFILES } from '@/lib/skin-intelligence';

function text(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

// Datele de contact + răspunsurile, trimise după ultima întrebare (înainte de afișarea rezultatului).
// Întoarce id + token, folosite la reluarea chestionarului și la clickul pe WhatsApp.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Câmp ascuns completat doar de roboți
    if (text(body.website, 200)) return NextResponse.json({ id: null, token: null });

    const nume = text(body.nume, 120);
    const telefon = text(body.telefon, 40);
    const email = text(body.email, 160);
    const sursaRaw = text(body.sursa, 20);
    const sursa = (SOURCES as readonly string[]).includes(sursaRaw) ? sursaRaw : 'website';

    if (!nume || !telefon) {
      return NextResponse.json({ error: 'Completează numele și numărul de telefon.' }, { status: 400 });
    }
    if (!/^[+\d\s().-]{8,20}$/.test(telefon)) {
      return NextResponse.json({ error: 'Numărul de telefon nu pare corect.' }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Adresa de e-mail nu pare corectă.' }, { status: 400 });
    }
    if (body.gdpr_consent !== true) {
      return NextResponse.json({ error: 'Este necesar acordul pentru prelucrarea datelor.' }, { status: 400 });
    }
    const answers = sanitizeAnswers(body.answers);
    if (!answers) return NextResponse.json({ error: 'Răspunsurile la chestionar sunt incomplete.' }, { status: 400 });

    // Rezultatul se calculează aici, nu se acceptă cel trimis de browser
    const r = computeResult(answers);
    const name = (c: string | null) => (c ? PROFILES[c as keyof typeof PROFILES].name : null);
    const now = new Date().toISOString();

    const { data, error } = await supabaseAdmin
      .from('skin_intelligence_leads')
      .insert({
        nume,
        telefon,
        email: email || null,
        sursa,
        gdpr_consent: true,
        gdpr_consent_at: now,
        raspunsuri: answersAsText(answers),
        profil_principal: name(r.primary),
        profil_secundar: name(r.secondary),
        profil_tertiar: name(r.third),
        completed_at: now,
      })
      .select('id, token')
      .single();

    if (error || !data) {
      console.error('Supabase error (skin_intelligence start):', error);
      return NextResponse.json({ error: 'Eroare la salvare' }, { status: 500 });
    }
    return NextResponse.json({ id: data.id, token: data.token });
  } catch (err) {
    console.error('Start error (skin_intelligence):', err);
    return NextResponse.json({ error: 'Eroare server' }, { status: 500 });
  }
}
