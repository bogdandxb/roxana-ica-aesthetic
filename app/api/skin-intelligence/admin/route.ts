import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-survey';
import { LEAD_STATUSES } from '@/lib/skin-intelligence';

function checkAuth(request: NextRequest) {
  const pwd = request.headers.get('x-admin-password');
  return Boolean(pwd) && pwd === process.env.ADMIN_PASSWORD;
}

const COLUMNS =
  'id, created_at, updated_at, nume, telefon, email, sursa, gdpr_consent_at, completed_at, raspunsuri, profil_principal, profil_secundar, profil_tertiar, whatsapp_click_at, status, notite';

// GET: lista solicitărilor (fără token-ul secret)
export async function GET(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const leads: Record<string, unknown>[] = [];
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await supabaseAdmin
      .from('skin_intelligence_leads')
      .select(COLUMNS)
      .order('created_at', { ascending: false })
      .range(from, from + 999);
    if (error) {
      console.error('Skin Intelligence admin error:', error);
      return NextResponse.json({ error: 'Eroare' }, { status: 500 });
    }
    leads.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  return NextResponse.json({ leads });
}

// PATCH: status + notițe
export async function PATCH(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id, status, notite } = await request.json();
  if (typeof id !== 'string' || !id) return NextResponse.json({ error: 'Lipsește id' }, { status: 400 });

  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (status !== undefined) {
    if (!(LEAD_STATUSES as readonly string[]).includes(status)) return NextResponse.json({ error: 'Status invalid' }, { status: 400 });
    update.status = status;
  }
  if (notite !== undefined) update.notite = typeof notite === 'string' ? notite.slice(0, 5000) : null;

  const { error } = await supabaseAdmin.from('skin_intelligence_leads').update(update).eq('id', id);
  if (error) return NextResponse.json({ error: 'Eroare la salvare' }, { status: 500 });
  return NextResponse.json({ success: true });
}
