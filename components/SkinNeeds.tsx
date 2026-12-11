'use client';

import { useState } from 'react';
import Link from 'next/link';
import { findTreatment, treatmentAnchor } from '@/lib/services';
import { EVALUARE_WHATSAPP_URL, SKIN_NEEDS_DISCLAIMER, SKIN_NEEDS_INTRO, skinNeeds } from '@/lib/skin-needs';

// „De ce are nevoie pielea ta?” — navigare după obiectivul pielii, pe lângă lista completă de tratamente.
// `currentPage` = pagina pe care e afișată secțiunea (linkurile spre aceeași pagină devin simple ancore).
export default function SkinNeeds({ currentPage }: { currentPage: string }) {
  const [active, setActive] = useState(skinNeeds[0].id);
  const need = skinNeeds.find(n => n.id === active) ?? skinNeeds[0];

  return (
    <section id="nevoile-pielii" className="py-20 px-4 md:px-6 bg-[#F8F6F2] scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col items-center text-center gap-5 mb-10">
          <span className="text-[#C6A769] tracking-[0.25em] text-xs uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Ghid după nevoile pielii
          </span>
          <h2 className="text-4xl md:text-5xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
            De ce are nevoie pielea ta?
          </h2>
          <div className="gold-line" />
          <p className="text-[#7A6F66] max-w-2xl text-sm leading-relaxed" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
            {SKIN_NEEDS_INTRO}
          </p>
        </div>

        {/* Cele 6 categorii */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4" role="tablist" aria-label="Nevoile pielii">
          {skinNeeds.map((n, i) => {
            const selected = n.id === active;
            return (
              <button
                key={n.id}
                role="tab"
                aria-selected={selected}
                aria-controls="nevoie-panou"
                onClick={() => setActive(n.id)}
                className={`text-left p-4 md:p-5 border transition-all duration-300 flex flex-col gap-1.5 ${
                  selected ? 'border-[#C6A769] bg-white shadow-[0_4px_20px_rgba(74,64,58,0.08)]' : 'border-[#E8E1D8] bg-[#F8F6F2] hover:border-[#C6A769]/60'
                }`}
              >
                <span className="text-[#C6A769] text-[10px] tracking-[0.2em]" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 600 }}>
                  0{i + 1}
                </span>
                <span className={`text-base md:text-xl leading-snug ${selected ? 'text-[#4A403A]' : 'text-[#7A6F66]'}`} style={{ fontFamily: 'var(--font-cormorant)', fontWeight: selected ? 500 : 400 }}>
                  {n.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tratamentele categoriei alese */}
        <div id="nevoie-panou" role="tabpanel" className="mt-6 bg-white border border-[#E8E1D8] p-5 md:p-8">
          <h3 className="text-2xl text-[#4A403A] mb-5" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>
            {need.title}
          </h3>
          <ul className="flex flex-col divide-y divide-[#E8E1D8]">
            {need.treatments.map(t => {
              const info = t.page && t.item ? findTreatment(t.page, t.item) : null;
              const href = t.page && t.item
                ? (t.page === currentPage ? '' : `/servicii/${t.page}`) + `#${treatmentAnchor(t.item)}`
                : null;
              const content = (
                <>
                  <span className="flex flex-col min-w-0">
                    <span className="text-[#4A403A] text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
                      {t.label}
                    </span>
                    {(info?.subtitle || t.hint) && (
                      <span className="text-[#7A6F66] text-xs mt-0.5" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
                        {[info?.subtitle, t.hint].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-3 flex-shrink-0">
                    {info?.price && (
                      <span className="text-[#C6A769]" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '18px', fontWeight: 600 }}>
                        {info.price}
                      </span>
                    )}
                    {href && <span className="text-[#C6A769] text-sm" aria-hidden="true">→</span>}
                  </span>
                </>
              );
              return (
                <li key={t.label}>
                  {href ? (
                    <Link href={href} className="flex items-center justify-between gap-4 py-3.5 group hover:bg-[#F8F6F2] -mx-2 px-2 transition-colors">
                      {content}
                    </Link>
                  ) : (
                    <div className="flex items-center justify-between gap-4 py-3.5">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
          {need.note && (
            <p className="mt-5 border-l-2 border-[#C6A769] pl-4 text-[#7A6F66] text-xs leading-relaxed" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
              {need.note}
            </p>
          )}
        </div>

        <div className="flex flex-col items-center text-center gap-5 mt-8">
          <p className="text-[#7A6F66] text-xs italic max-w-xl" style={{ fontFamily: 'var(--font-montserrat)' }}>
            {SKIN_NEEDS_DISCLAIMER}
          </p>
          <a href={EVALUARE_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold text-center" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Începem cu o evaluare
          </a>
        </div>
      </div>
    </section>
  );
}
