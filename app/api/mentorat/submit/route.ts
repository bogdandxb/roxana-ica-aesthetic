import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-survey';
import { ETAPE, DIRECTII_FORMULAR } from '@/lib/mentorat';

function text(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Câmp ascuns completat doar de roboți
    if (text(body.website, 200)) return NextResponse.json({ success: true });

    const nume = text(body.nume, 120);
    const telefon = text(body.telefon, 40);
    const email = text(body.email, 160);
    const localitate = text(body.localitate, 120);
    const instagram = text(body.instagram, 160);
    const etapa = text(body.etapa, 200);
    const obiectiv = text(body.obiectiv, 2000);
    const directii = Array.isArray(body.directii)
      ? body.directii.filter((d: unknown): d is string => typeof d === 'string' && DIRECTII_FORMULAR.includes(d))
      : [];

    if (!nume || !telefon || !email || !localitate) {
      return NextResponse.json({ error: 'Completează numele, telefonul, e-mailul și localitatea.' }, { status: 400 });
    }
    if (!/^[+\d\s().-]{8,20}$/.test(telefon)) {
      return NextResponse.json({ error: 'Numărul de telefon nu pare corect.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Adresa de e-mail nu pare corectă.' }, { status: 400 });
    }
    if (!ETAPE.includes(etapa)) {
      return NextResponse.json({ error: 'Alege etapa profesională în care te afli.' }, { status: 400 });
    }
    if (directii.length === 0) {
      return NextResponse.json({ error: 'Alege cel puțin o direcție de dezvoltare.' }, { status: 400 });
    }
    if (body.gdpr_consent !== true) {
      return NextResponse.json({ error: 'Este necesar acordul pentru prelucrarea datelor.' }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from('mentorat_leads').insert({
      nume,
      telefon,
      email,
      localitate,
      instagram: instagram || null,
      etapa,
      directii,
      obiectiv: obiectiv || null,
      sursa: text(body.sursa, 200) || null,
      pagina: text(body.pagina, 300) || null,
      gdpr_consent: true,
      gdpr_consent_at: new Date().toISOString(),
    });

    if (error) {
      console.error('Supabase error (mentorat_leads):', error);
      return NextResponse.json({ error: 'Eroare la salvare' }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Submit error (mentorat):', err);
    return NextResponse.json({ error: 'Eroare server' }, { status: 500 });
  }
}
