'use client';

import { useRef } from 'react';

// Fiecare pereche: titlu + descriere scurtă (obiectivul tratamentului) + mențiune opțională (ex. nr. ședințe).
// Pozele sunt cele originale, fără retușuri. Nu se inventează nr. de ședințe, durate sau tehnologii.
interface Pair {
  before: string;
  after: string;
  title: string;
  description: string;
  note?: string;
  // Recenzia clientei din poze — doar cu acordul ei
  quote?: { text: string; author: string };
}

const SLOW_AGING_DESC =
  'Tratament profesional personalizat, adaptat nevoilor pielii, cu obiectivul îmbunătățirii calității cutanate, hidratării, luminozității și aspectului semnelor de îmbătrânire.';

const BODY_TITLE = 'Body Contouring – remodelare corporală personalizată';
const BODY_DESC =
  'Tratamente corporale adaptate particularităților și zonei tratate, cu obiective precum îmbunătățirea conturului corporal, fermității pielii și diminuarea aspectului celulitei.';

const pairsMap: Record<string, Pair[]> = {
  'tratamente-faciale': [
    {
      before: '/images/before-after/5.jpg', after: '/images/before-after/6.jpg',
      title: 'Acne Control – tratament personalizat',
      note: 'Aproximativ 6 ședințe',
      description: 'Rezultat obținut în urma unui program personalizat, care a integrat diferite tratamente profesionale, adaptate progresiv în funcție de evoluția pielii, cu obiectivul reducerii imperfecțiunilor inflamatorii și îmbunătățirii aspectului general al tenului.',
    },
    {
      before: '/images/before-after/3.jpg', after: '/images/before-after/4.jpg',
      title: 'Pigment Correction – tratament personalizat pentru melasmă',
      description: 'Program personalizat de îngrijire destinat estompării hiperpigmentărilor și uniformizării tonului cutanat, adaptat particularităților pielii și evoluției acesteia.',
      // Recenzia Tamarei — publicată cu acordul ei (confirmat 11 dec 2026)
      quote: {
        text: 'Mi-a curățat fața de pete pigmentare vechi de peste 20 ani. Acum tenul meu radiază, nu mai am complexe și am trecut de la fond de ten cu acoperire mare la bb cream și nimic altceva.',
        author: 'Tamara Trifan',
      },
    },
    { before: '/images/before-after/7.jpg', after: '/images/before-after/8.jpg', title: 'Slow Aging – diminuarea aspectului liniilor fine', description: SLOW_AGING_DESC },
    { before: '/images/before-after/1.jpg', after: '/images/before-after/2.jpg', title: 'Hidratare, luminozitate și rafinarea texturii', description: SLOW_AGING_DESC },
    { before: '/images/before-after/11.jpg', after: '/images/before-after/12.jpg', title: 'Slow Aging – revitalizare facială', description: SLOW_AGING_DESC },
    { before: '/images/before-after/9.jpg', after: '/images/before-after/10.jpg', title: 'Îmbunătățirea texturii și luminozității', description: SLOW_AGING_DESC },
  ],
  'remodelare-corporala': [1, 3, 5, 7, 9, 11].map(n => ({
    before: `/images/before-after-remodelare/${n}.jpg`,
    after: `/images/before-after-remodelare/${n + 1}.jpg`,
    title: BODY_TITLE,
    description: BODY_DESC,
  })),
};

function BeforeAfterCard({ pair }: { pair: Pair }) {
  return (
    <div className="flex-shrink-0 w-[82vw] max-w-80 snap-start overflow-hidden bg-white flex flex-col" style={{ boxShadow: '0 4px 20px rgba(74,64,58,0.12)' }}>
      <div className="flex">
        <div className="relative flex-1">
          <img src={pair.before} alt={`Înainte – ${pair.title}`} className="w-full h-56 md:h-64 object-cover object-center" />
          <div className="absolute bottom-0 left-0 right-0 py-1.5 text-center" style={{ background: 'rgba(74,64,58,0.75)' }}>
            <span className="text-white text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>Before</span>
          </div>
        </div>
        <div className="w-px bg-white/60" />
        <div className="relative flex-1">
          <img src={pair.after} alt={`După – ${pair.title}`} className="w-full h-56 md:h-64 object-cover object-center" />
          <div className="absolute bottom-0 left-0 right-0 py-1.5 text-center" style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.85), rgba(139,105,20,0.85))' }}>
            <span className="text-white text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>After</span>
          </div>
        </div>
      </div>
      <div className="p-4 flex flex-col gap-1.5">
        <p className="text-[#4A403A] text-lg leading-snug" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 500 }}>
          {pair.title}
        </p>
        {pair.note && (
          <p className="text-[#B8952A] text-[11px] tracking-wide uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
            {pair.note}
          </p>
        )}
        <p className="text-[#7A6F66] text-xs leading-relaxed" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
          {pair.description}
        </p>
        {pair.quote && (
          <blockquote className="mt-2 border-l-2 border-[#C6A769] pl-3">
            <p className="text-[#4A403A] text-[15px] leading-snug italic" style={{ fontFamily: 'var(--font-cormorant)' }}>
              „{pair.quote.text}”
            </p>
            <footer className="text-[#B8952A] text-[10px] tracking-widest uppercase mt-1.5" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
              — {pair.quote.author}, clientă
            </footer>
          </blockquote>
        )}
      </div>
    </div>
  );
}

export default function BeforeAfterCarousel({ slug }: { slug: string }) {
  const pairs = pairsMap[slug] ?? [];
  const trackRef = useRef<HTMLDivElement>(null);
  if (pairs.length === 0) return null;

  const scrollByCards = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.9, 1040), behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-[#F8F6F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center gap-5 mb-12">
          <span className="text-[#C6A769] tracking-[0.25em] text-xs uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Rezultate Reale
          </span>
          <h2 className="text-4xl md:text-5xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
            Before & After
          </h2>
          <div className="gold-line" />
        </div>
      </div>

      <style>{`
        .ba-track { scrollbar-width: none; }
        .ba-track::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div ref={trackRef} className="ba-track flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory px-4 md:px-6 pb-4 scroll-px-4 md:scroll-px-6 items-stretch">
          {pairs.map((pair, i) => (
            <BeforeAfterCard key={i} pair={pair} />
          ))}
        </div>
        <div className="hidden md:flex justify-center gap-4 mt-6">
          <button onClick={() => scrollByCards(-1)} aria-label="Rezultatele anterioare" className="w-11 h-11 border border-[#C6A769] text-[#C6A769] hover:bg-[#C6A769] hover:text-white transition-colors">←</button>
          <button onClick={() => scrollByCards(1)} aria-label="Rezultatele următoare" className="w-11 h-11 border border-[#C6A769] text-[#C6A769] hover:bg-[#C6A769] hover:text-white transition-colors">→</button>
        </div>
        <p className="md:hidden text-center text-[#7A6F66] text-xs mt-3" style={{ fontFamily: 'var(--font-montserrat)' }}>
          Glisează pentru mai multe rezultate →
        </p>
      </div>

      <p className="text-center text-[#7A6F66] text-xs italic mt-8 px-6 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-montserrat)' }}>
        Rezultate reale obținute în cabinetul Roxana Ica Aesthetic. Fiecare tratament este personalizat, iar rezultatele și ritmul de evoluție diferă în funcție de particularitățile individuale.
      </p>
    </section>
  );
}
