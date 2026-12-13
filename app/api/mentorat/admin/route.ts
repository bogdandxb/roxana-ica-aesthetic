import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-survey';
import { LEAD_STATUSES } from '@/lib/mentorat';

function checkAuth(request: NextRequest) {
  const pwd = request.headers.get('x-admin-password');
  return Boolean(pwd) && pwd === process.env.ADMIN_PASSWORD;
}

// GET: lista solicitărilor + statistici (period = all | 30d | 7d)
export async function GET(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const period = new URL(request.url).searchParams.get('period') || 'all';
  const days = period === '7d' ? 7 : period === '30d' ? 30 : null;
  const since = days ? new Date(Date.now() - days * 86400000).toISOString() : null;

  let leadsQ = supabaseAdmin.from('mentorat_leads').select('*').order('created_at', { ascending: false });
  if (since) leadsQ = leadsQ.gte('created_at', since);

  // Numărare exactă pe server (Supabase întoarce cel mult 1000 de rânduri pe cerere)
  const countEvent = async (t: string) => {
    let q = supabaseAdmin.from('mentorat_tracking').select('id', { count: 'exact', head: true }).eq('event_type', t);
    if (since) q = q.gte('created_at', since);
    const { count, error } = await q;
    if (error) throw error;
    return count ?? 0;
  };

  // Vizitatori unici = sesiuni distincte de browser (citite în pagini de câte 1000)
  const uniqueVisitors = async () => {
    const ids = new Set<string>();
    for (let from = 0; from < 50000; from += 1000) {
      let q = supabaseAdmin.from('mentorat_tracking').select('session_id').eq('event_type', 'page_view').range(from, from + 999);
      if (since) q = q.gte('created_at', since);
      const { data, error } = await q;
      if (error) throw error;
      (data || []).forEach(r => r.session_id && ids.add(r.session_id));
      if (!data || data.length < 1000) break;
    }
    return ids.size;
  };

  try {
    const [leadsRes, vizite, formulareDeschise, clickuriWhatsapp, vizitatoriUnici] = await Promise.all([
      leadsQ,
      countEvent('page_view'),
      countEvent('form_open'),
      countEvent('whatsapp_click'),
      uniqueVisitors(),
    ]);
    if (leadsRes.error) throw leadsRes.error;
    const leads = leadsRes.data || [];

    return NextResponse.json({
      leads,
      stats: {
        vizite,
        vizitatoriUnici,
        formulareDeschise,
        formulareTrimise: leads.length,
        clickuriWhatsapp,
        inscrise: leads.filter(l => l.status === 'Înscrisă').length,
      },
    });
  } catch (err) {
    console.error('Mentorat admin error:', err);
    return NextResponse.json({ error: 'Eroare' }, { status: 500 });
  }
}

// PATCH: status + notițe pentru o solicitare
export async function PATCH(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id, status, notite } = await request.json();
  if (typeof id !== 'string' || !id) return NextResponse.json({ error: 'Lipsește id' }, { status: 400 });

  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (status !== undefined) {
    if (!LEAD_STATUSES.includes(status)) return NextResponse.json({ error: 'Status invalid' }, { status: 400 });
    update.status = status;
  }
  if (notite !== undefined) update.notite = typeof notite === 'string' ? notite.slice(0, 5000) : null;

  const { error } = await supabaseAdmin.from('mentorat_leads').update(update).eq('id', id);
  if (error) return NextResponse.json({ error: 'Eroare la salvare' }, { status: 500 });
  return NextResponse.json({ success: true });
}
