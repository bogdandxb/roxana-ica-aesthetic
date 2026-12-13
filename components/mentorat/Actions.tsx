'use client';

import { useEffect } from 'react';
import { MENTORAT_WHATSAPP_URL } from '@/lib/mentorat';
import { track, openMentoratForm } from './track';

// O singură vizită per încărcare de pagină
export function PageViewTracker() {
  useEffect(() => {
    track('page_view');
  }, []);
  return null;
}

export function OpenFormButton({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <button type="button" onClick={openMentoratForm} className={className} style={style} aria-haspopup="dialog">
      {children}
    </button>
  );
}

export function WhatsAppLink({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <a
      href={MENTORAT_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click')}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
}
