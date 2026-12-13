'use client';

import type { TrackEvent } from '@/lib/mentorat';

// Identificator aleator doar pentru fila curentă (sessionStorage, nu cookie) — numără vizitatorii unici
// fără să știe cine sunt. Se șterge când se închide fila.
function sessionId(): string {
  try {
    let id = sessionStorage.getItem('mentorat_sid');
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem('mentorat_sid', id);
    }
    return id;
  } catch {
    return '';
  }
}

export function track(event_type: TrackEvent) {
  try {
    const body = JSON.stringify({ event_type, session_id: sessionId() });
    // keepalive: evenimentul ajunge chiar dacă pagina se închide (ex. click pe WhatsApp)
    fetch('/api/mentorat/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
  } catch {
    /* statisticile nu trebuie să blocheze pagina */
  }
}

export const OPEN_FORM_EVENT = 'mentorat:open-form';

export function openMentoratForm() {
  window.dispatchEvent(new Event(OPEN_FORM_EVENT));
}
