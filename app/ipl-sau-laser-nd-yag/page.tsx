import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { EVALUARE_WHATSAPP_URL } from '@/lib/skin-needs';

const pageUrl = 'https://www.roxanaicaaesthetic.com/ipl-sau-laser-nd-yag';

export const metadata: Metadata = {
  title: 'IPL sau Laser Nd:YAG Brașov – ghid comparativ | Roxana Ica Aesthetic',
  description:
    'IPL sau Laser Nd:YAG – care este potrivit pentru pielea ta? Diferențele dintre lumina intens pulsată și laserul Nd:YAG, explicate simplu. Roxana Ica Aesthetic, Brașov.',
  alternates: { canonical: pageUrl },
};

const rows: [string, string, string][] = [
  ['Tehnologie', 'Lumină intens pulsată', 'Lumină laser'],
  ['Abordare', 'Suprafețe cutanate mai extinse', 'Acțiune țintită, în funcție de modul de emisie'],
  ['Pete solare superficiale', 'Indicat în cazuri eligibile', 'Cazuri selectate'],
  ['Roșeață difuză', 'Indicat în cazuri eligibile', 'În funcție de configurația laserului'],
  ['Cuperoză', 'Indicat în cazuri eligibile', 'Cazuri selectate'],
  ['Rozacee vasculară', 'Poate ameliora roșeața', 'Cazuri selectate'],
  ['Ten acneic', 'Tratament complementar', 'Tratament complementar'],
  ['Fotorejuvenare', 'Da', 'Da, în modul corespunzător'],
  ['Uniformizarea tonului', 'Da', 'Cazuri selectate'],
  ['Carbon Hollywood Peel', 'Nu', 'Da, în modul corespunzător'],
  ['Îndepărtarea tatuajelor', 'Nu', 'Da, cu modul laser adecvat'],
];

const font = { m: { fontFamily: 'var(--font-montserrat)' }, c: { fontFamily: 'var(--font-cormorant)' } };

export default function IplVsLaserPage() {
  return (
    <>
      <Navigation />

      <section className="pt-36 pb-16 px-6 bg-[#E8E1D8]">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
          <span className="text-[#C6A769] tracking-[0.25em] text-xs uppercase" style={font.m}>
            Ghid comparativ
          </span>
          <h1 className="text-4xl md:text-5xl text-[#4A403A] leading-tight" style={{ ...font.c, fontWeight: 300 }}>
            IPL sau Laser Nd:YAG – care este potrivit pentru pielea ta?
          </h1>
          <div className="gold-line" />
          <p className="text-[#7A6F66] text-sm leading-relaxed max-w-2xl" style={{ ...font.m, fontWeight: 400 }}>
            Ambele tehnologii utilizează energia luminoasă, însă acționează diferit asupra structurilor pielii. Alegerea tehnologiei depinde de particularitățile pielii, fototip, sensibilitate și obiectivul tratamentului.
          </p>
        </div>
      </section>

      {/* Tabel comparativ */}
      <section className="py-16 px-4 md:px-6 bg-[#F8F6F2]">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-[#E8E1D8]">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-[#4A403A] text-white">
              {['Obiectiv', 'IPL', 'Laser Nd:YAG'].map(h => (
                <div key={h} className="px-3 md:px-5 py-3 text-[10px] md:text-xs tracking-widest uppercase" style={{ ...font.m, fontWeight: 600 }}>
                  {h}
                </div>
              ))}
            </div>
            {rows.map(([obiectiv, ipl, laser], i) => (
              <div key={obiectiv} className={`grid grid-cols-[1.1fr_1fr_1fr] ${i % 2 ? 'bg-[#F8F6F2]' : 'bg-white'} border-t border-[#E8E1D8]`}>
                <div className="px-3 md:px-5 py-3 text-[#4A403A] text-xs md:text-sm" style={{ ...font.m, fontWeight: 500 }}>{obiectiv}</div>
                <div className="px-3 md:px-5 py-3 text-[#7A6F66] text-xs md:text-sm" style={{ ...font.m, fontWeight: 400 }}>{ipl}</div>
                <div className="px-3 md:px-5 py-3 text-[#7A6F66] text-xs md:text-sm" style={{ ...font.m, fontWeight: 400 }}>{laser}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Când alegem fiecare tehnologie */}
      <section className="pb-16 px-6 bg-[#F8F6F2]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-[#E8E1D8] p-7 flex flex-col gap-4">
            <h2 className="text-2xl text-[#4A403A]" style={{ ...font.c, fontWeight: 400 }}>Când alegem IPL?</h2>
            <p className="text-[#7A6F66] text-sm leading-relaxed" style={{ ...font.m, fontWeight: 400 }}>
              IPL este utilizat în tratamente destinate uniformizării aspectului pielii, diminuării roșeții persistente, estompării petelor solare superficiale și ameliorării semnelor de fotoîmbătrânire. Poate fi integrat și în tratamente complementare pentru tenul acneic.
            </p>
            <Link href="/servicii/ipl#preturi" className="text-[#B8952A] text-xs tracking-widest uppercase mt-auto hover:text-[#4A403A] transition-colors" style={{ ...font.m, fontWeight: 500 }}>
              Tratamente IPL și prețuri →
            </Link>
          </div>
          <div className="bg-[#E8E1D8] p-7 flex flex-col gap-4">
            <h2 className="text-2xl text-[#4A403A]" style={{ ...font.c, fontWeight: 400 }}>Când alegem Laser Nd:YAG?</h2>
            <p className="text-[#7A6F66] text-sm leading-relaxed" style={{ ...font.m, fontWeight: 400 }}>
              Laserul Nd:YAG permite o abordare țintită, fiind utilizat în tratamente de rejuvenare, rafinare a texturii cutanate, corectare a anumitor tipuri de pigmentare, Carbon Hollywood Peel și îndepărtarea progresivă a tatuajelor, în funcție de modul de emisie utilizat.
            </p>
            <Link href="/servicii/laser-yag#preturi" className="text-[#B8952A] text-xs tracking-widest uppercase mt-auto hover:text-[#4A403A] transition-colors" style={{ ...font.m, fontWeight: 500 }}>
              Tratamente Laser Nd:YAG și prețuri →
            </Link>
          </div>
        </div>
        <p className="max-w-4xl mx-auto mt-6 text-[#7A6F66] text-xs leading-relaxed italic" style={font.m}>
          IPL și laserul Nd:YAG nu reprezintă o indicație standard pentru melasmă, care necesită o abordare individualizată. Tratamentele pentru tenul acneic și pentru roșeață au rol complementar și urmăresc ameliorarea aspectului pielii.
        </p>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-[#E8E1D8]">
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center gap-5">
          <h2 className="text-3xl text-[#4A403A]" style={{ ...font.c, fontWeight: 300 }}>Nu știi ce tehnologie să alegi?</h2>
          <div className="gold-line" />
          <p className="text-[#7A6F66] text-sm leading-relaxed" style={{ ...font.m, fontWeight: 400 }}>
            Nu este necesar să alegi singură tehnologia. În urma evaluării pielii, stabilim tratamentul potrivit nevoilor tale, ținând cont de sensibilitate, fototip și rezultatele urmărite.
          </p>
          <a href={EVALUARE_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold text-center mt-2" style={font.m}>
            Începem cu o evaluare
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
