import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-survey';
import { TRACK_EVENTS, type TrackEvent } from '@/lib/mentorat';

// Statistici anonime pentru pagina de mentorat: fără cookie-uri, fără IP, fără date personale.
export async function POST(request: NextRequest) {
  try {
    const { event_type, session_id } = await request.json();
    if (!TRACK_EVENTS.includes(event_type as TrackEvent)) {
      return NextResponse.json({ error: 'Invalid event' }, { status: 400 });
    }
    const sid = typeof session_id === 'string' ? session_id.slice(0, 64) : null;
    await supabaseAdmin.from('mentorat_tracking').insert({ event_type, session_id: sid });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Eroare server' }, { status: 500 });
  }
}
