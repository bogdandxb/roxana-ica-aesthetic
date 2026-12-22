'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  QUESTIONS, PROFILES, SENSITIVITY_NOTE, GUIDANCE_NOTE,
  computeResult, whatsappLink, toggleOption, detectSource,
  type Answers, type Code,
} from '@/lib/skin-intelligence';

const MONT = 'var(--font-montserrat)';
const CORM = 'var(--font-cormorant)';
const GOLD = '#B8952A';
const TAUPE = '#4A403A';
const GREY = '#7A6F66';
const TOTAL = QUESTIONS.length;

type Step = 'intro' | 'contact' | number | 'result';
type Lead = { id: string; token: string } | null;

export default function SkinIntelligenceClient() {
  const [step, setStep] = useState<Step>('intro');
  const [answers, setAnswers] = useState<Answers>({});
  const [lead, setLead] = useState<Lead>(null);
  const [round, setRound] = useState(0); // crește la fiecare completare, ca rezultatul să fie salvat din nou la reluare
  const [preSaved, setPreSaved] = useState(false); // prima completare se salvează odată cu datele de contact
  const topRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const toggle = (qIndex: number, key: string) => {
    const q = QUESTIONS[qIndex];
    setAnswers(a => ({ ...a, [q.id]: toggleOption(q, a[q.id] ?? [], key) }));
  };

  const next = (qIndex: number) => {
    if (qIndex + 1 < TOTAL) setStep(qIndex + 1);
    else if (!lead) setStep('contact'); // datele de contact se cer după ultima întrebare, înainte de rezultat
    else { setPreSaved(false); setRound(r => r + 1); setStep('result'); }
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <div ref={topRef} className="max-w-xl mx-auto px-5 scroll-mt-28">
      {step === 'intro' && <Intro headingRef={headingRef} onStart={() => setStep(0)} />}
      {step === 'contact' && (
        <ContactScreen
          answers={answers}
          headingRef={headingRef}
          onBack={() => setStep(TOTAL - 1)}
          onSaved={l => { setLead(l); setPreSaved(true); setRound(r => r + 1); setStep('result'); }}
        />
      )}
      {typeof step === 'number' && (
        <QuestionScreen
          index={step}
          selected={answers[QUESTIONS[step].id] ?? []}
          headingRef={headingRef}
          onToggle={key => toggle(step, key)}
          onBack={() => setStep(step === 0 ? 'intro' : step - 1)}
          onNext={() => next(step)}
        />
      )}
      {step === 'result' && (
        <ResultScreen key={round} answers={answers} lead={lead} preSaved={preSaved} headingRef={headingRef} onRestart={restart} />
      )}
    </div>
  );
}

// ─── Introducere ───────────────────────────────────────────────────────────
function Intro({ headingRef, onStart }: { headingRef: React.RefObject<HTMLHeadingElement | null>; onStart: () => void }) {
  return (
    <section className="text-center py-6 md:py-10">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="uppercase outline-none"
        style={{ fontFamily: MONT, color: GOLD, fontSize: '0.8rem', letterSpacing: '0.35em', fontWeight: 500 }}
      >
        Skin Intelligence
      </h1>
      <p className="mt-6 text-4xl md:text-5xl leading-tight" style={{ fontFamily: CORM, color: TAUPE, fontWeight: 300 }}>
        Îți cunoști pielea.
        <br />
        <em>Dar îi cunoști și nevoile?</em>
      </p>
      <div className="gold-line mx-auto my-8" />
      <p className="text-lg md:text-xl leading-relaxed" style={{ fontFamily: CORM, color: GREY }}>
        Hidratarea, fermitatea, luminozitatea, sensibilitatea și uniformitatea pielii se modifică pe parcursul vieții.
      </p>
      <p className="mt-4 text-lg md:text-xl leading-relaxed" style={{ fontFamily: CORM, color: TAUPE }}>
        Răspunde la 10 întrebări și descoperă profilul actual de îngrijire al pielii tale.
      </p>
      <p className="mt-8 text-xs uppercase" style={{ fontFamily: MONT, color: GOLD, letterSpacing: '0.25em' }}>
        2 minute <span aria-hidden="true" className="mx-3" style={{ color: '#D8C9A8' }}>|</span> Rezultat personalizat
      </p>
      <button type="button" onClick={onStart} className="btn-gold mt-10" style={{ fontFamily: MONT }}>
        Descoperă profilul pielii tale
      </button>
    </section>
  );
}

// ─── Date de contact (după ultima întrebare, înainte de rezultat) ─────────
function ContactScreen({
  answers, headingRef, onBack, onSaved,
}: {
  answers: Answers;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onBack: () => void;
  onSaved: (l: { id: string; token: string }) => void;
}) {
  const [nume, setNume] = useState('');
  const [telefon, setTelefon] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // capcană pentru roboți
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!nume.trim() || !telefon.trim()) { setError('Completează numele și numărul de telefon.'); return; }
    if (!/^[+\d\s().-]{8,20}$/.test(telefon.trim())) { setError('Numărul de telefon nu pare corect.'); return; }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError('Adresa de e-mail nu pare corectă.'); return; }
    if (!consent) { setError('Bifează acordul pentru prelucrarea datelor ca să poți continua.'); return; }

    setSending(true);
    try {
      const res = await fetch('/api/skin-intelligence/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nume, telefon, email, gdpr_consent: consent, sursa: detectSource(window.location.search, document.referrer), website, answers }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) { setError(json.error || 'Nu am putut salva datele. Te rog încearcă din nou.'); return; }
      onSaved({ id: json.id, token: json.token });
    } catch {
      setError('Nu am putut salva datele. Verifică conexiunea la internet și încearcă din nou.');
    } finally {
      setSending(false);
    }
  };

  const inputCls = 'w-full px-4 py-3.5 text-sm bg-white outline-none focus:shadow-[0_0_0_1.5px_#C6A769]';
  const inputStyle = { fontFamily: MONT, color: TAUPE, boxShadow: '0 0 0 1px #E8E1D8' };
  const labelCls = 'block text-[0.7rem] uppercase tracking-widest mb-2';
  const labelStyle = { fontFamily: MONT, color: TAUPE, fontWeight: 500 };

  return (
    <section className="py-4 md:py-8">
      <p className="text-center text-xs uppercase" style={{ fontFamily: MONT, color: GOLD, letterSpacing: '0.3em' }}>
        Ultimul pas
      </p>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-5 text-center text-3xl md:text-4xl leading-tight outline-none"
        style={{ fontFamily: CORM, color: TAUPE, fontWeight: 300 }}
      >
        Profilul pielii tale este gata.
      </h2>
      <p className="mt-4 text-center text-sm leading-relaxed" style={{ fontFamily: MONT, color: GREY }}>
        Lasă-mi datele tale de contact pentru a-ți vedea rezultatul și pentru a stabili împreună o programare pentru analiza pielii și consultația individuală.
      </p>

      <form onSubmit={submit} noValidate className="mt-8 bg-white px-6 py-8 md:px-8 flex flex-col gap-5" style={{ boxShadow: '0 0 0 1px #E8E1D8' }}>
        <div>
          <label htmlFor="si-nume" className={labelCls} style={labelStyle}>Nume și prenume *</label>
          <input id="si-nume" type="text" autoComplete="name" required value={nume} onChange={e => setNume(e.target.value)}
            className={inputCls} style={inputStyle} placeholder="ex: Maria Popescu" />
        </div>
        <div>
          <label htmlFor="si-telefon" className={labelCls} style={labelStyle}>Număr de telefon *</label>
          <input id="si-telefon" type="tel" autoComplete="tel" inputMode="tel" required value={telefon} onChange={e => setTelefon(e.target.value)}
            className={inputCls} style={inputStyle} placeholder="ex: 07xx xxx xxx" />
        </div>
        <div>
          <label htmlFor="si-email" className={labelCls} style={labelStyle}>
            E-mail <span style={{ color: '#9A8F86', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(opțional)</span>
          </label>
          <input id="si-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)}
            className={inputCls} style={inputStyle} placeholder="ex: maria@email.com" />
        </div>
        <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
          <label htmlFor="si-website">Website</label>
          <input id="si-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 shrink-0 accent-[#B8952A]" />
          <span className="text-xs leading-relaxed" style={{ fontFamily: MONT, color: GREY }}>
            Sunt de acord cu transmiterea datelor mele de contact și a răspunsurilor la chestionar, în scopul evaluării pielii și al contactării mele pentru programare, conform{' '}
            <Link href="/politica-de-confidentialitate" target="_blank" className="underline" style={{ color: GOLD }}>
              Politicii de confidențialitate
            </Link>
            . *
          </span>
        </label>

        {error && (
          <p role="alert" className="text-xs" style={{ fontFamily: MONT, color: '#B91C1C' }}>{error}</p>
        )}

        <button type="submit" disabled={sending} className="btn-gold mt-2 disabled:opacity-60" style={{ fontFamily: MONT }}>
          {sending ? 'Se trimite…' : 'Vezi rezultatul'}
        </button>
      </form>

      <button type="button" onClick={onBack} className="mt-6 text-xs uppercase tracking-widest py-3 pr-4 hover:opacity-70 transition-opacity"
        style={{ fontFamily: MONT, color: GREY }}>
        ← Înapoi
      </button>
    </section>
  );
}

// ─── Întrebare (selecție multiplă) ─────────────────────────────────────────
function QuestionScreen({
  index, selected, headingRef, onToggle, onBack, onNext,
}: {
  index: number;
  selected: string[];
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onToggle: (key: string) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const q = QUESTIONS[index];
  const pct = Math.round(((index + 1) / TOTAL) * 100);
  const labelId = `si-q-${q.id}`;
  const hintId = `si-h-${q.id}`;
  const canContinue = selected.length > 0;

  return (
    <section className="py-4 md:py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs uppercase tracking-widest" style={{ fontFamily: MONT, color: GOLD, fontWeight: 500 }}>
            Întrebarea {index + 1} din {TOTAL}
          </span>
          <span className="text-xs" style={{ fontFamily: MONT, color: '#9A8F86' }}>{pct}%</span>
        </div>
        <div
          role="progressbar"
          aria-label="Progres chestionar"
          aria-valuemin={1}
          aria-valuemax={TOTAL}
          aria-valuenow={index + 1}
          style={{ height: 2, width: '100%', background: '#E8E1D8' }}
        >
          <div style={{ height: 2, width: `${pct}%`, background: 'linear-gradient(90deg, #C9A84C, #C6A769)', transition: 'width 0.4s ease' }} />
        </div>
      </div>

      <h2
        id={labelId}
        ref={headingRef}
        tabIndex={-1}
        className="text-2xl md:text-[1.9rem] leading-snug outline-none"
        style={{ fontFamily: CORM, color: TAUPE, fontWeight: 400 }}
      >
        {q.text}
      </h2>
      <p id={hintId} className="mt-2 mb-6 text-xs" style={{ fontFamily: MONT, color: '#9A8F86', fontStyle: 'italic' }}>
        {q.hint}
      </p>

      <div role="group" aria-labelledby={labelId} aria-describedby={hintId} className="flex flex-col gap-2.5">
        {q.options.map(o => {
          const on = selected.includes(o.key);
          return (
            <button
              key={o.key}
              type="button"
              role="checkbox"
              aria-checked={on}
              onClick={() => onToggle(o.key)}
              className="w-full text-left transition-all duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A769]"
              style={{
                fontFamily: MONT,
                fontWeight: on ? 500 : 400,
                background: on ? '#FBF7F0' : 'white',
                color: on ? TAUPE : GREY,
                boxShadow: on ? '0 0 0 1.5px #C6A769' : '0 0 0 1px #E8E1D8',
                padding: '14px 18px',
                minHeight: 54,
              }}
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 flex items-center justify-center transition-colors"
                  style={{
                    width: 20, height: 20,
                    border: `1.5px solid ${on ? '#C6A769' : '#D5CCC2'}`,
                    background: on ? '#C6A769' : 'white',
                  }}
                >
                  {on && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6.2 5 8.6 9.6 3.6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className="text-sm leading-snug">{o.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-9">
        <button
          type="button"
          onClick={onBack}
          className="text-xs uppercase tracking-widest py-3 pr-4 hover:opacity-70 transition-opacity"
          style={{ fontFamily: MONT, color: GREY }}
        >
          ← Înapoi
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canContinue}
          className="btn-gold disabled:opacity-35 disabled:cursor-not-allowed disabled:shadow-none"
          style={{ fontFamily: MONT, padding: '12px 30px' }}
        >
          {index + 1 < TOTAL ? 'Continuă' : 'Vezi rezultatul'}
        </button>
      </div>
      {!canContinue && (
        <p className="mt-4 text-center text-xs" style={{ fontFamily: MONT, color: '#9A8F86' }}>
          Alege cel puțin un răspuns pentru a continua.
        </p>
      )}
    </section>
  );
}

// ─── Rezultat ──────────────────────────────────────────────────────────────
function ResultScreen({
  answers, lead, preSaved, headingRef, onRestart,
}: {
  answers: Answers;
  lead: Lead;
  preSaved: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
}) {
  const r = computeResult(answers);
  const p = PROFILES[r.primary];
  const extras = [r.secondary, r.third].filter((c): c is Code => Boolean(c)).map(c => PROFILES[c]);
  const [saveState, setSaveState] = useState<'saving' | 'saved' | 'error'>(preSaved ? 'saved' : 'saving');
  const [attempt, setAttempt] = useState(0);

  // La reluarea chestionarului salvează noile răspunsuri (prima dată ele pleacă odată cu datele de contact)
  useEffect(() => {
    if (!lead || (preSaved && attempt === 0)) return;
    let alive = true;
    fetch('/api/skin-intelligence/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: lead.id, token: lead.token, answers }),
    })
      .then(res => { if (alive) setSaveState(res.ok ? 'saved' : 'error'); })
      .catch(() => { if (alive) setSaveState('error'); });
    return () => { alive = false; };
  }, [lead, answers, attempt, preSaved]);

  const retry = () => { setSaveState('saving'); setAttempt(a => a + 1); };

  const onWhatsapp = () => {
    if (!lead) return;
    fetch('/api/skin-intelligence/whatsapp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: lead.id, token: lead.token }),
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <section className="py-4 md:py-8">
      <p className="text-center text-xs uppercase" style={{ fontFamily: MONT, color: GOLD, letterSpacing: '0.3em' }}>
        Profilul pielii tale
      </p>

      {/* Prioritatea principală */}
      <div className="mt-8 bg-white px-6 py-10 md:px-10 text-center" style={{ boxShadow: '0 0 0 1px #E8E1D8', borderTop: '2px solid #C6A769' }}>
        <p className="text-[0.65rem] uppercase" style={{ fontFamily: MONT, color: '#9A8F86', letterSpacing: '0.3em' }}>
          {extras.length ? 'Prioritate principală' : 'Profilul tău'}
        </p>
        <p className="mt-4 text-5xl" style={{ fontFamily: CORM, color: '#C6A769', fontWeight: 300 }} aria-hidden="true">
          {p.nr}
        </p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-2 text-3xl md:text-4xl uppercase outline-none"
          style={{ fontFamily: CORM, color: TAUPE, fontWeight: 400, letterSpacing: '0.12em' }}
        >
          {p.name}
        </h2>
        <p className="mt-2 text-lg" style={{ fontFamily: CORM, color: GREY, fontStyle: 'italic' }}>
          {p.subtitle}
        </p>
        <div className="gold-line mx-auto my-7" />
        <p className="text-2xl md:text-[1.7rem] leading-snug" style={{ fontFamily: CORM, color: TAUPE, fontStyle: 'italic', fontWeight: 400 }}>
          {p.hook}
        </p>
        <p className="mt-6 text-sm leading-relaxed text-left md:text-center" style={{ fontFamily: MONT, color: GREY }}>
          {p.text}
        </p>
      </div>

      {/* Direcțiile suplimentare + textul care le leagă */}
      {extras.length > 0 && (
        <div className="mt-5 bg-white px-6 py-8 md:px-10" style={{ boxShadow: '0 0 0 1px #E8E1D8' }}>
          <div className={`grid gap-6 ${extras.length === 2 ? 'sm:grid-cols-2' : ''}`}>
            {extras.map((s, i) => (
              <div key={s.code}>
                <p className="text-[0.65rem] uppercase" style={{ fontFamily: MONT, color: '#9A8F86', letterSpacing: '0.3em' }}>
                  {i === 0 ? 'Prioritate secundară' : 'A treia direcție'}
                </p>
                <p className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl" style={{ fontFamily: CORM, color: '#C6A769', fontWeight: 300 }} aria-hidden="true">{s.nr}</span>
                  <span className="text-xl md:text-2xl uppercase" style={{ fontFamily: CORM, color: TAUPE, letterSpacing: '0.1em' }}>{s.name}</span>
                </p>
                <p className="text-base" style={{ fontFamily: CORM, color: GREY, fontStyle: 'italic' }}>{s.subtitle}</p>
              </div>
            ))}
          </div>
          {(r.combo || r.triple) && (
            <>
              <div className="my-6" style={{ height: 1, background: '#EFE9E1' }} />
              <h3 className="text-xl md:text-2xl" style={{ fontFamily: CORM, color: TAUPE, fontWeight: 400 }}>
                {r.triple ? 'Trei direcții, o singură strategie' : `${p.name} & ${extras[0].short}`}
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ fontFamily: MONT, color: GREY }}>
                {r.triple || r.combo}
              </p>
            </>
          )}
        </div>
      )}

      {r.sensitivityNote && (
        <p className="mt-5 px-6 py-5 text-sm leading-relaxed" style={{ fontFamily: MONT, color: GREY, background: '#FBF7F0', borderLeft: '2px solid #C6A769' }}>
          {SENSITIVITY_NOTE}
        </p>
      )}
      {r.guidanceNote && (
        <p className="mt-5 px-6 py-5 text-sm leading-relaxed" style={{ fontFamily: MONT, color: GREY, background: '#FBF7F0', borderLeft: '2px solid #C6A769' }}>
          {GUIDANCE_NOTE}
        </p>
      )}

      {/* Skin Analyzer & consultație individuală */}
      <div className="mt-14 text-center">
        <div className="gold-line mx-auto mb-10" />
        <h2 className="text-3xl md:text-4xl leading-tight" style={{ fontFamily: CORM, color: TAUPE, fontWeight: 300 }}>
          Am descoperit împreună primele indicii.
          <br />
          <em>Acum este momentul să înțelegem pielea ta în detaliu.</em>
        </h2>
        <div className="mt-8 bg-white px-4 pt-6 pb-2" style={{ boxShadow: '0 0 0 1px #E8E1D8' }}>
          <Image
            src="/images/skin-intelligence/skin-analyzer.webp"
            alt="Aparatul Skin Analyzer din cabinet, folosit pentru analiza instrumentală a pielii"
            width={1200}
            height={895}
            sizes="(max-width: 640px) 90vw, 540px"
            className="w-full h-auto"
          />
        </div>
        <div className="mt-8 space-y-4 text-left md:text-center">
          <p className="text-lg leading-relaxed" style={{ fontFamily: CORM, color: TAUPE }}>
            Fiecare piele are particularități care necesită o abordare individualizată.
          </p>
          <p className="text-sm leading-relaxed" style={{ fontFamily: MONT, color: GREY }}>
            Analiza instrumentală cu Skin Analyzer îmi permite să explorez caracteristicile pielii tale în detaliu, dincolo de ceea ce putem observa într-o simplă oglindă.
          </p>
          <p className="text-sm leading-relaxed" style={{ fontFamily: MONT, color: GREY }}>
            Această analiză este completată de o consultație individuală, în cadrul căreia discutăm despre istoricul pielii, rutina cosmetică, stilul de viață, preocupările și obiectivele tale.
          </p>
          <p className="text-sm leading-relaxed" style={{ fontFamily: MONT, color: GREY }}>
            Pe baza informațiilor obținute, construim împreună o strategie personalizată de tratamente și îngrijire, adaptată nevoilor actuale ale pielii tale.
          </p>
        </div>
        <p className="mt-8 text-2xl md:text-[1.7rem] leading-snug" style={{ fontFamily: CORM, color: TAUPE, fontStyle: 'italic' }}>
          Fiecare piele are o poveste. Fiecare tratament are o strategie.
        </p>

        {/* Confirmarea primirii */}
        <div className="mt-10 bg-white px-6 py-7" style={{ boxShadow: '0 0 0 1px #E8E1D8', borderTop: '2px solid #C6A769' }} aria-live="polite">
          {saveState === 'saving' && (
            <p className="text-sm" style={{ fontFamily: MONT, color: '#9A8F86' }}>Se trimite rezultatul…</p>
          )}
          {saveState === 'saved' && (
            <p className="text-lg leading-relaxed" style={{ fontFamily: CORM, color: TAUPE }}>
              Îți mulțumesc pentru încredere! Am primit solicitarea ta și rezultatul chestionarului. Te voi contacta pentru a stabili împreună detaliile programării.
            </p>
          )}
          {saveState === 'error' && (
            <div>
              <p className="text-sm" style={{ fontFamily: MONT, color: '#B91C1C' }}>
                Rezultatul nu a putut fi trimis. Verifică conexiunea la internet.
              </p>
              <button type="button" onClick={retry} className="mt-3 text-xs uppercase tracking-widest py-2.5 px-5"
                style={{ fontFamily: MONT, color: TAUPE, boxShadow: '0 0 0 1px #D5CCC2' }}>
                Încearcă din nou
              </button>
            </div>
          )}
        </div>

        <p className="mt-9 text-xs" style={{ fontFamily: MONT, color: '#9A8F86' }}>
          Preferi să stabilim programarea acum?
        </p>
        <a
          href={whatsappLink(r)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onWhatsapp}
          className="btn-gold mt-3"
          style={{ fontFamily: MONT }}
        >
          Programează analiza pielii tale
        </a>
        <p className="mt-10 text-2xl" style={{ fontFamily: CORM, color: GOLD, fontStyle: 'italic' }}>
          Diferența se simte.
        </p>
        <button
          type="button"
          onClick={onRestart}
          className="mt-8 text-xs uppercase tracking-widest py-3 px-6 hover:bg-white transition-colors"
          style={{ fontFamily: MONT, color: GREY, boxShadow: '0 0 0 1px #D5CCC2' }}
        >
          ↺ Reia chestionarul
        </button>
        <p className="mt-12 text-[0.7rem] leading-relaxed" style={{ fontFamily: MONT, color: '#A39A92' }}>
          Rezultatul chestionarului are caracter orientativ și nu reprezintă un diagnostic medical.
        </p>
      </div>
    </section>
  );
}
