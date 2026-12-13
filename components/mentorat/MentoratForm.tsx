'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ETAPE, DIRECTII_FORMULAR } from '@/lib/mentorat';
import { track, OPEN_FORM_EVENT } from './track';

const m = { fontFamily: 'var(--font-montserrat)' };
const c = { fontFamily: 'var(--font-cormorant)' };

const ALL = 'Toate cele de mai sus';

const empty = {
  nume: '', telefon: '', email: '', localitate: '', instagram: '',
  etapa: '', directii: [] as string[], obiectiv: '', gdpr: false, website: '',
};

// De unde a venit vizitatoarea: ?utm_source=… sau site-ul anterior (ex. instagram.com). Nimic personal.
function detectSource(): string {
  try {
    const utm = new URLSearchParams(window.location.search).get('utm_source');
    if (utm) return utm;
    if (document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, '');
      if (host && !host.endsWith('roxanaicaaesthetic.com')) return host;
      if (host) return 'site (navigare internă)';
    }
    return 'acces direct';
  } catch {
    return '';
  }
}

export default function MentoratForm() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    const open = () => {
      const d = dialogRef.current;
      if (!d || d.open) return;
      d.showModal();
      document.body.style.overflow = 'hidden';
      track('form_open');
    };
    window.addEventListener(OPEN_FORM_EVENT, open);
    // Link direct către formular: …/mentorat-cosmetica-business-marketing#solicita
    if (window.location.hash === '#solicita') open();
    return () => window.removeEventListener(OPEN_FORM_EVENT, open);
  }, []);

  const close = () => dialogRef.current?.close();
  const onClose = () => {
    document.body.style.overflow = '';
    if (status === 'done') {
      setForm(empty);
      setStatus('idle');
    }
  };

  const set = <K extends keyof typeof empty>(k: K, v: (typeof empty)[K]) => setForm(f => ({ ...f, [k]: v }));

  const toggleDirectie = (d: string) => {
    setForm(f => {
      if (d === ALL) return { ...f, directii: f.directii.includes(ALL) ? [] : [...DIRECTII_FORMULAR] };
      const has = f.directii.includes(d);
      const next = has ? f.directii.filter(x => x !== d && x !== ALL) : [...f.directii, d];
      const allIndividual = DIRECTII_FORMULAR.filter(x => x !== ALL).every(x => next.includes(x));
      return { ...f, directii: allIndividual ? [...DIRECTII_FORMULAR] : next.filter(x => x !== ALL) };
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.etapa) return setError('Alege etapa profesională în care te afli.');
    if (form.directii.length === 0) return setError('Alege cel puțin o direcție de dezvoltare.');
    if (!form.gdpr) return setError('Este necesar acordul pentru prelucrarea datelor.');

    setStatus('sending');
    try {
      const res = await fetch('/api/mentorat/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          // „Toate cele de mai sus” se salvează ca atare, fără să repete fiecare opțiune
          directii: form.directii.includes(ALL) ? [ALL] : form.directii,
          gdpr_consent: form.gdpr,
          sursa: detectSource(),
          pagina: window.location.pathname,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || 'A apărut o eroare. Te rog încearcă din nou.');
        setStatus('idle');
        return;
      }
      setStatus('done');
    } catch {
      setError('Nu s-a putut trimite. Verifică conexiunea la internet și încearcă din nou.');
      setStatus('idle');
    }
  };

  const input = 'w-full bg-white border border-[#E8E1D8] px-4 py-3 text-sm text-[#4A403A] outline-none focus:border-[#C6A769] transition-colors rounded-none';
  const label = 'block text-[11px] tracking-[0.15em] uppercase text-[#7A6F66] mb-2';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={e => { if (e.target === dialogRef.current) close(); }}
      aria-labelledby="mentorat-form-title"
      className="m-auto w-[calc(100%-1.5rem)] max-w-xl max-h-[92dvh] p-0 bg-[#F8F6F2] text-[#4A403A] shadow-2xl backdrop:bg-[#4A403A]/60 backdrop:backdrop-blur-[2px] open:animate-[fadeInUp_0.35s_ease]"
    >
      <div className="relative px-6 py-8 md:px-10 md:py-10">
        <button
          type="button"
          onClick={close}
          aria-label="Închide formularul"
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-[#7A6F66] hover:text-[#4A403A] transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3}><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
        </button>

        {status === 'done' ? (
          <div className="flex flex-col items-center text-center gap-5 py-8" role="status">
            <span className="text-[#C6A769] text-2xl" aria-hidden="true">✦</span>
            <h2 id="mentorat-form-title" className="text-3xl" style={{ ...c, fontWeight: 300 }}>Mulțumesc!</h2>
            <div className="gold-line" />
            <p className="text-sm leading-relaxed text-[#7A6F66] max-w-sm" style={m}>
              Îți mulțumesc pentru interesul acordat programului de mentorat. Voi reveni personal pentru a discuta despre obiectivele tale și despre modul în care putem lucra împreună.
            </p>
            <p className="text-[#B8952A]! text-xs tracking-widest uppercase" style={{ ...m, fontWeight: 500 }}>Roxana Ica</p>
            <button type="button" onClick={close} className="btn-outline mt-2" style={m}>Închide</button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-6" style={m} noValidate={false}>
            <div className="flex flex-col gap-2 pr-8">
              <span className="text-[#B8952A] text-[11px] tracking-[0.25em] uppercase" style={{ fontWeight: 500 }}>Mentorat personalizat 1:1</span>
              <h2 id="mentorat-form-title" className="text-3xl md:text-4xl leading-tight" style={{ ...c, fontWeight: 300 }}>
                Solicită o discuție individuală
              </h2>
              <p className="text-[#7A6F66] text-sm leading-relaxed" style={{ fontWeight: 300 }}>
                Câteva informații despre tine, ca discuția noastră să pornească de la obiectivele tale. Nu este nevoie de cont.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="mf-nume" className={label}>Nume și prenume *</label>
                <input id="mf-nume" required autoComplete="name" maxLength={120} value={form.nume} onChange={e => set('nume', e.target.value)} className={input} />
              </div>
              <div>
                <label htmlFor="mf-tel" className={label}>Telefon *</label>
                <input id="mf-tel" required type="tel" inputMode="tel" autoComplete="tel" maxLength={20} value={form.telefon} onChange={e => set('telefon', e.target.value)} className={input} />
              </div>
              <div>
                <label htmlFor="mf-email" className={label}>E-mail *</label>
                <input id="mf-email" required type="email" autoComplete="email" maxLength={160} value={form.email} onChange={e => set('email', e.target.value)} className={input} />
              </div>
              <div>
                <label htmlFor="mf-loc" className={label}>Localitate *</label>
                <input id="mf-loc" required autoComplete="address-level2" maxLength={120} value={form.localitate} onChange={e => set('localitate', e.target.value)} className={input} />
              </div>
              <div>
                <label htmlFor="mf-ig" className={label}>Profil Instagram <span className="normal-case tracking-normal">(opțional)</span></label>
                <input id="mf-ig" placeholder="@" maxLength={160} value={form.instagram} onChange={e => set('instagram', e.target.value)} className={input} />
              </div>
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-[#4A403A] text-sm mb-3" style={{ fontWeight: 600 }}>În ce etapă profesională te afli? *</legend>
              {ETAPE.map(e => (
                <label key={e} className={`flex items-start gap-3 px-4 py-3 border cursor-pointer transition-colors text-sm ${form.etapa === e ? 'border-[#C6A769] bg-white' : 'border-[#E8E1D8] hover:border-[#C6A769]/60'}`}>
                  <input type="radio" name="etapa" value={e} checked={form.etapa === e} onChange={() => set('etapa', e)} className="mt-0.5 accent-[#B8952A]" />
                  <span className="text-[#4A403A]" style={{ fontWeight: 400 }}>{e}</span>
                </label>
              ))}
            </fieldset>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-[#4A403A] text-sm mb-1" style={{ fontWeight: 600 }}>În ce direcție îți dorești cel mai mult să te dezvolți? *</legend>
              <p className="text-[#7A6F66] text-xs mb-2">Poți alege mai multe variante.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DIRECTII_FORMULAR.map(d => {
                  const on = form.directii.includes(d);
                  return (
                    <label key={d} className={`flex items-start gap-3 px-4 py-3 border cursor-pointer transition-colors text-sm ${d === ALL ? 'sm:col-span-2' : ''} ${on ? 'border-[#C6A769] bg-white' : 'border-[#E8E1D8] hover:border-[#C6A769]/60'}`}>
                      <input type="checkbox" checked={on} onChange={() => toggleDirectie(d)} className="mt-0.5 accent-[#B8952A]" />
                      <span className="text-[#4A403A]" style={{ fontWeight: 400 }}>{d}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="mf-obiectiv" className="block text-[#4A403A] text-sm mb-2" style={{ fontWeight: 600 }}>
                Ce îți dorești să obții în urma celor trei luni de mentorat? <span className="text-[#7A6F66]" style={{ fontWeight: 400 }}>(opțional)</span>
              </label>
              <textarea id="mf-obiectiv" rows={4} maxLength={2000} value={form.obiectiv} onChange={e => set('obiectiv', e.target.value)} className={`${input} resize-y min-h-[110px]`} />
            </div>

            {/* Câmp capcană pentru roboți — ascuns pentru oameni */}
            <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
              <label htmlFor="mf-website">Website</label>
              <input id="mf-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={e => set('website', e.target.value)} />
            </div>

            <label className="flex items-start gap-3 text-xs leading-relaxed text-[#7A6F66] cursor-pointer">
              <input type="checkbox" required checked={form.gdpr} onChange={e => set('gdpr', e.target.checked)} className="mt-0.5 accent-[#B8952A] shrink-0" />
              <span>
                Sunt de acord ca datele transmise să fie folosite de Roxana Ica Aesthetic pentru a mă contacta în legătură cu programul de mentorat, conform{' '}
                <Link href="/politica-de-confidentialitate" target="_blank" className="underline underline-offset-2 text-[#4A403A] hover:text-[#B8952A]">
                  politicii de confidențialitate
                </Link>. *
              </span>
            </label>

            {error && <p role="alert" className="text-sm text-[#9B3B2F]!">{error}</p>}

            <button type="submit" disabled={status === 'sending'} className="btn-gold w-full text-center disabled:opacity-60" style={m}>
              {status === 'sending' ? 'Se trimite…' : 'Solicită o discuție individuală'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
