import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Disclosure from '@/components/mentorat/Disclosure';
import MentoratForm from '@/components/mentorat/MentoratForm';
import { PageViewTracker, OpenFormButton, WhatsAppLink } from '@/components/mentorat/Actions';
import { DIRECTIONS, PILLARS, FAQ, MENTORAT_URL, type DirectionIcon } from '@/lib/mentorat';

const TITLE = 'Mentorat în cosmetică, Business și Marketing | Roxana Ica Brașov';
const DESCRIPTION =
  'Mentorat personalizat 1:1 de 3 luni în cosmetică, business și marketing, cu Roxana Ica, Brașov. Educație, practică, Instagram, website și strategie antreprenorială.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'mentorat cosmetică România', 'mentorat cosmetică Brașov', 'mentorat pentru cosmeticiene',
    'business în cosmetică', 'marketing pentru saloane de cosmetică', 'dezvoltare profesională în cosmetică',
    'Roxana Ica mentorat',
  ],
  alternates: { canonical: MENTORAT_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: MENTORAT_URL,
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Roxana Ica Aesthetic',
    images: [{ url: '/images/servicii/mentorat.jpg', alt: 'Roxana Ica, mentor în cosmetică, business și marketing' }],
  },
};

const m = { fontFamily: 'var(--font-montserrat)' };
const c = { fontFamily: 'var(--font-cormorant)' };

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mentorat Personalizat 1:1 în cosmetică, business și marketing',
    serviceType: 'Mentorat pentru cosmeticiene',
    description: DESCRIPTION,
    url: MENTORAT_URL,
    image: 'https://www.roxanaicaaesthetic.com/images/servicii/mentorat.jpg',
    areaServed: [{ '@type': 'City', name: 'Brașov' }, { '@type': 'Country', name: 'România' }],
    provider: {
      '@type': 'BeautySalon',
      name: 'Roxana Ica Aesthetic',
      url: 'https://www.roxanaicaaesthetic.com',
      telephone: '+40771569093',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Strada Dihamului 16A',
        addressLocality: 'Brașov',
        addressCountry: 'RO',
      },
      founder: { '@type': 'Person', name: 'Roxana Ica' },
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Acasă', item: 'https://www.roxanaicaaesthetic.com' },
      { '@type': 'ListItem', position: 2, name: 'Mentorat', item: MENTORAT_URL },
    ],
  },
];

// Iconițe minimaliste, linie subțire aurie
function Icon({ name }: { name: DirectionIcon }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 md:w-10 md:h-10 text-[#B8952A]" aria-hidden="true">
      {name === 'educatie' && (
        <g {...p}>
          <path d="M6 12c5-2 10-2 14 1 4-3 9-3 14-1v19c-5-2-10-2-14 1-4-3-9-3-14-1z" />
          <path d="M20 13v19" />
        </g>
      )}
      {name === 'business' && (
        <g {...p}>
          <path d="M7 33h26" />
          <path d="M11 33V22M18 33V16M25 33V19M32 33V9" />
          <path d="M9 17l8-7 7 4 9-8" />
        </g>
      )}
      {name === 'marketing' && (
        <g {...p}>
          <path d="M20 5l2.6 9.4L32 17l-9.4 2.6L20 29l-2.6-9.4L8 17l9.4-2.6z" />
          <path d="M31 27l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" />
        </g>
      )}
      {name === 'dezvoltare' && (
        <g {...p}>
          <circle cx="20" cy="20" r="14" />
          <path d="M25.5 14.5l-3.5 7.5-7.5 3.5 3.5-7.5z" />
          <path d="M20 6v2M20 32v2M6 20h2M32 20h2" />
        </g>
      )}
    </svg>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`${light ? 'text-[#C6A769]' : 'text-[#B8952A]'} tracking-[0.28em] text-[11px] uppercase`} style={{ ...m, fontWeight: 500 }}>
      {children}
    </span>
  );
}

export default function MentoratPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageViewTracker />
      <Navigation />
      <MentoratForm />

      <main>
        {/* 1. HERO */}
        <section className="relative bg-[#F8F6F2] overflow-hidden md:pt-32 md:pb-12">
          {/* Telefon: poza sus, estompată spre crem */}
          <div className="md:hidden relative h-[62vh] min-h-[420px]">
            <Image
              src="/images/servicii/mentorat.jpg"
              alt="Roxana Ica, mentor în cosmetică, business și marketing, în cabinetul din Brașov"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_25%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#F8F6F2]" />
          </div>

          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
            <div className="flex flex-col gap-6 md:gap-4 -mt-16 md:mt-0 relative z-10 text-center md:text-left items-center md:items-start">
              <Eyebrow>Roxana Ica Aesthetic</Eyebrow>
              <h1 className="text-[2.6rem] leading-[1.05] md:text-5xl lg:text-6xl text-[#4A403A]" style={{ ...c, fontWeight: 300 }}>
                Mentorat Personalizat <span className="text-[#B8952A]">1:1</span>
              </h1>
              <p className="text-[#4A403A]! text-xs md:text-sm tracking-[0.22em] uppercase leading-relaxed" style={{ ...m, fontWeight: 500 }}>
                3 luni de dezvoltare profesională și antreprenorială
              </p>
              <div className="gold-line" />
              <p className="text-2xl md:text-[1.7rem] text-[#4A403A]! leading-snug" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
                Gândește ca un cosmetolog.<br />Construiește ca un antreprenor.
              </p>
              <p className="text-[#7A6F66] text-[10px] md:text-[11px] tracking-[0.3em] uppercase" style={{ ...m, fontWeight: 500 }}>
                Educație <span className="text-[#C6A769]">•</span> Business <span className="text-[#C6A769]">•</span> Marketing <span className="text-[#C6A769]">•</span> Vizibilitate
              </p>
              <p className="text-[#7A6F66] text-sm md:text-base leading-relaxed max-w-md" style={{ ...m, fontWeight: 300 }}>
                Nu este doar despre ceea ce înveți. Este despre ceea ce construiești.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-2 md:mt-3 w-full sm:w-auto">
                <OpenFormButton className="btn-gold text-center" style={m}>Programează o discuție individuală</OpenFormButton>
                <a href="#program" className="btn-outline text-center" style={m}>Descoperă programul</a>
              </div>
            </div>

            {/* Calculator: poza în chenar auriu */}
            <div className="hidden md:flex justify-end">
             <div className="relative h-[min(68vh,580px)] aspect-[4/5]">
              <div className="absolute -top-4 -right-4 w-full h-full border border-[#C6A769]/60" aria-hidden="true" />
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src="/images/servicii/mentorat.jpg"
                  alt="Roxana Ica, mentor în cosmetică, business și marketing, în cabinetul din Brașov"
                  fill
                  priority
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover object-[center_30%]"
                />
              </div>
             </div>
            </div>
          </div>
          <div className="h-16 md:hidden" />
        </section>

        {/* 2. INTRODUCERE */}
        <section id="program" className="scroll-mt-24 bg-[#E8E1D8] py-20 md:py-28 px-6">
          <div className="max-w-3xl mx-auto flex flex-col gap-7">
            <Eyebrow>Mentorat pentru cosmeticiene</Eyebrow>
            <h2 className="text-4xl md:text-5xl text-[#4A403A]! leading-tight" style={{ ...c, fontWeight: 300 }}>
              Ești mai mult decât un specialist în cosmetică. <em className="text-[#B8952A]" style={{ fontWeight: 400 }}>Ești antreprenoare.</em>
            </h2>
            <div className="flex flex-col gap-5 text-[#7A6F66] text-[15px] leading-relaxed" style={{ ...m, fontWeight: 300 }}>
              <p>Construiești un brand. Creezi experiențe. Iei decizii. Investești în cunoaștere și îți construiești propriul viitor profesional.</p>
              <p className="text-[#4A403A]!" style={{ fontWeight: 400 }}>Cum transformi toate acestea într-un business care reflectă valoarea muncii tale?</p>
              <p>Cum îți definești identitatea profesională, îți construiești autoritatea, atragi clientele potrivite și dezvolți un business profitabil?</p>
            </div>
            <blockquote className="border-l border-[#C6A769] pl-6 md:pl-8 my-3">
              <p className="text-2xl md:text-3xl text-[#4A403A]! leading-snug" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
                Am creat acest mentorat pentru a reuni două lumi care trebuie să evolueze împreună: știința cosmeticii și știința businessului.
              </p>
            </blockquote>
            <div className="flex flex-col gap-5 text-[#7A6F66] text-[15px] leading-relaxed" style={{ ...m, fontWeight: 300 }}>
              <p>Nu este un simplu curs. Este un program individual de dezvoltare, în care lucrăm atât la profesionistul care devii, cât și la businessul pe care îl construiești.</p>
              <p>Indiferent dacă ești la început de carieră sau ai deja ani de experiență, punctul de plecare este același: nivelul tău actual, obiectivele tale și viziunea ta profesională.</p>
            </div>
          </div>
        </section>

        {/* 3. PERSONALIZAREA PROGRAMULUI + auditurile existente */}
        <section className="bg-[#F8F6F2] py-20 md:py-28 px-6">
          <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-7">
            <Eyebrow>Personalizarea programului</Eyebrow>
            <h2 className="text-4xl md:text-5xl text-[#4A403A]!" style={{ ...c, fontWeight: 300 }}>Începem prin a te cunoaște.</h2>
            <div className="gold-line" />
            <p className="text-[#7A6F66] text-[15px] leading-relaxed max-w-2xl" style={{ ...m, fontWeight: 300 }}>
              Printr-un audit personalizat, analizăm competențele tale profesionale, businessul, poziționarea, vizibilitatea și oportunitățile de dezvoltare.
            </p>
            <p className="text-2xl md:text-[1.75rem] text-[#4A403A]! leading-snug max-w-2xl" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
              Nu există două afaceri identice. De aceea, nu există nici două programe de mentorat identice.
            </p>

            <div className="grid md:grid-cols-2 gap-5 w-full mt-8 text-left">
              {[
                {
                  eyebrow: 'Pentru cosmeticiene cu experiență',
                  title: 'Audit Profesional 360°',
                  text: 'Servicii, profitabilitate, nivel profesional, prezență online și viziune — un diagnostic real al practicii tale.',
                  href: '/audit-profesional',
                  cta: 'Completează auditul gratuit',
                },
                {
                  eyebrow: 'Pentru cosmeticiene la început de drum',
                  title: 'Audit: Nivelul de pregătire în cosmetică',
                  text: 'Identifici ce stăpânești deja și ce merită aprofundat: biologia pielii, consultație, afecțiuni, ingrediente, peelinguri și microneedling.',
                  href: '/audit-cosmetica',
                  cta: 'Verifică-ți nivelul',
                },
              ].map(a => (
                <Link
                  key={a.href}
                  href={a.href}
                  className="group bg-white border border-[#E8E1D8] hover:border-[#C6A769] p-7 md:p-8 flex flex-col gap-3 transition-colors"
                >
                  <span className="text-[#B8952A] text-[10px] tracking-[0.22em] uppercase" style={{ ...m, fontWeight: 500 }}>{a.eyebrow}</span>
                  <h3 className="text-2xl text-[#4A403A]" style={{ ...c, fontWeight: 400 }}>{a.title}</h3>
                  <p className="text-[#7A6F66] text-sm leading-relaxed flex-1" style={{ ...m, fontWeight: 300 }}>{a.text}</p>
                  <span className="text-[#B8952A] text-[11px] tracking-widest uppercase mt-2 group-hover:translate-x-1 transition-transform" style={{ ...m, fontWeight: 500 }}>
                    {a.cta} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. CELE PATRU DIRECȚII */}
        <section className="bg-[#E8E1D8] py-14 md:py-20 px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center gap-4 mb-8 md:mb-10">
              <Eyebrow>Business în cosmetică · Marketing pentru saloane de cosmetică</Eyebrow>
              <h2 className="text-4xl md:text-5xl text-[#4A403A]!" style={{ ...c, fontWeight: 300 }}>
                Patru direcții. <em style={{ fontWeight: 400 }}>O singură viziune.</em>
              </h2>
              <div className="gold-line" />
            </div>

            {/* Telefon: 2 × 2 căsuțe compacte (încap toate pe ecran); cardul deschis se lărgește pe tot rândul */}
            <div className="grid grid-cols-2 gap-3 md:gap-5 items-start">
              {DIRECTIONS.map((d, i) => (
                <Disclosure
                  key={d.title}
                  className="bg-[#F8F6F2] border border-[#C6A769]/45 border-t-[3px] border-t-[#B8952A] shadow-[0_6px_28px_rgba(74,64,58,0.10)] hover:border-[#C6A769] hover:shadow-[0_10px_36px_rgba(74,64,58,0.14)] data-[open]:border-[#C6A769] max-md:data-[open]:col-span-2 transition-[border-color,box-shadow] duration-300"
                  buttonClassName="p-4 md:px-7 md:py-6 min-h-[150px] md:min-h-[170px] gap-1! md:gap-4!"
                  panelClassName="px-4 md:px-7 pb-6 md:pb-7"
                  header={
                    <span className="flex flex-col md:flex-row items-start gap-2.5 md:gap-5">
                      <Icon name={d.icon} />
                      <span className="flex flex-col gap-1 md:gap-1.5">
                        <span className="text-[#C6A769] text-[10px] tracking-[0.25em]" style={{ ...m, fontWeight: 500 }}>0{i + 1}</span>
                        <span className="block text-[1.1rem] md:text-2xl text-[#4A403A] leading-tight font-medium md:font-normal" style={c}>{d.title}</span>
                        <span className="text-[#7A6F66] text-[0.9rem] md:text-base leading-snug" style={{ ...c, fontStyle: 'italic' }}>{d.subtitle}</span>
                      </span>
                    </span>
                  }
                >
                  <div className="border-t border-[#E8E1D8] pt-5 flex flex-col gap-5">
                    <ul className="flex flex-col gap-2.5">
                      {d.items.map(item => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#4A403A]" style={{ ...m, fontWeight: 300 }}>
                          <span className="text-[#C6A769] mt-[3px] text-[9px]" aria-hidden="true">◆</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[#4A403A]! text-lg leading-snug" style={{ ...c, fontStyle: 'italic', fontWeight: 500 }}>{d.closing}</p>
                  </div>
                </Disclosure>
              ))}
            </div>
          </div>
        </section>

        {/* 5. DIFERENȚIATORUL */}
        <section className="bg-[#4A403A] py-20 md:py-28 px-6">
          <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-7">
            <Eyebrow light>Cum lucrăm</Eyebrow>
            <h2 className="text-4xl md:text-6xl text-[#F8F6F2]! leading-tight" style={{ ...c, fontWeight: 300 }}>
              De la informație <em className="text-[#C6A769]">la implementare.</em>
            </h2>
            <div className="gold-line" />
            <p className="text-[#E8E1D8]/85! text-[15px] leading-relaxed max-w-2xl" style={{ ...m, fontWeight: 300 }}>
              Pe parcursul celor trei luni, beneficiezi de îndrumare individuală, materiale educaționale, exerciții aplicate, studii de caz, practică, teme de dezvoltare și feedback personalizat.
            </p>
            <p className="text-[#E8E1D8]/85! text-[15px] leading-relaxed max-w-2xl" style={{ ...m, fontWeight: 300 }}>
              Lucrăm pe competențele tale, pe serviciile tale, pe imaginea ta și pe businessul tău.
            </p>

            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#C6A769]/25 w-full my-6 border border-[#C6A769]/25">
              {PILLARS.map((p, i) => (
                <li key={p} className="bg-[#4A403A] px-4 py-8 md:px-6 md:py-10 flex flex-col items-center gap-3">
                  <span className="text-[#C6A769] text-3xl md:text-4xl" style={{ ...c, fontWeight: 300 }}>0{i + 1}</span>
                  <span className="text-[#F8F6F2] text-xs md:text-sm leading-snug tracking-wide" style={{ ...m, fontWeight: 400 }}>{p}</span>
                </li>
              ))}
            </ul>

            <p className="text-2xl md:text-3xl text-[#F8F6F2]! leading-snug max-w-3xl" style={{ ...c, fontWeight: 300, fontStyle: 'italic' }}>
              Nu primești doar informații despre ceea ce ar trebui să faci. <span className="text-[#C6A769]">Lucrăm împreună pentru a le pune în aplicare.</span>
            </p>
          </div>
        </section>

        {/* 6. CUI SE ADRESEAZĂ */}
        <section className="bg-[#F8F6F2] py-20 md:py-28 px-6">
          <div className="max-w-5xl mx-auto flex flex-col items-center gap-12">
            <div className="flex flex-col items-center text-center gap-5">
              <Eyebrow>Dezvoltare profesională în cosmetică</Eyebrow>
              <h2 className="text-4xl md:text-5xl text-[#4A403A]!" style={{ ...c, fontWeight: 300 }}>Cui se adresează?</h2>
              <div className="gold-line" />
            </div>
            <div className="grid md:grid-cols-2 gap-5 w-full">
              {[
                ['Ești la început de drum?', 'Construim o bază profesională solidă, încredere în propriile decizii și o strategie pentru dezvoltarea carierei și lansarea businessului tău.'],
                ['Ai deja experiență?', 'Aprofundăm cunoștințele, optimizăm serviciile, analizăm poziționarea și construim o strategie pentru următoarea etapă de dezvoltare a businessului tău.'],
              ].map(([t, d]) => (
                <div key={t} className="bg-white border-t-2 border-[#C6A769] p-8 md:p-10 flex flex-col gap-4" style={{ boxShadow: '0 2px 24px rgba(74,64,58,0.06)' }}>
                  <h3 className="text-3xl text-[#4A403A]" style={{ ...c, fontWeight: 400 }}>{t}</h3>
                  <p className="text-[#7A6F66] text-[15px] leading-relaxed" style={{ ...m, fontWeight: 300 }}>{d}</p>
                </div>
              ))}
            </div>
            <p className="text-2xl md:text-3xl text-[#4A403A]! text-center leading-snug max-w-3xl" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
              Nu contează doar unde te afli astăzi. Contează ceea ce îți dorești să construiești.
            </p>
            <p className="text-[#7A6F66] text-sm text-center tracking-wide" style={{ ...m, fontWeight: 400 }}>
              Mentoratul este deschis cosmeticienelor din Brașov și din toată România.
            </p>
          </div>
        </section>

        {/* 7. EXPERIENȚA DIN SPATELE MENTORATULUI */}
        <section className="bg-[#E8E1D8] py-20 md:py-28 px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-[0.85fr_1.15fr] gap-10 md:gap-16 items-center">
            <div className="relative max-w-sm mx-auto w-full md:max-w-none">
              <div className="absolute -bottom-4 -left-4 w-full h-full border border-[#C6A769]/60" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/roxana.jpg"
                  alt="Portret Roxana Ica, fondatoarea Roxana Ica Aesthetic"
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover object-[center_30%]"
                />
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <Eyebrow>Roxana Ica · Mentorat</Eyebrow>
              <h2 className="text-4xl md:text-5xl text-[#4A403A]! leading-tight" style={{ ...c, fontWeight: 300 }}>Experiența din spatele mentoratului</h2>
              <div className="gold-line" />
              <p className="text-[#7A6F66] text-[15px] leading-relaxed" style={{ ...m, fontWeight: 300 }}>
                Aproape 20 de ani de experiență în business și marketing, dintre care 12 ani într-un mediu internațional, lucrând cu branduri premium și de lux, completează formarea mea în cosmetologie și educație profesională.
              </p>
              <p className="text-[#7A6F66] text-[15px] leading-relaxed" style={{ ...m, fontWeight: 300 }}>
                Principiile pe care le predau sunt principii pe care le aplic în dezvoltarea propriului business.
              </p>
              <p className="text-2xl text-[#4A403A]! leading-snug" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
                Cred în cunoaștere, în respectul pentru profesie și în puterea educației de a transforma o carieră.
              </p>
              <p className="text-3xl text-[#B8952A]! mt-1" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>Roxana Ica</p>
              <Link href="/roxana-ica" className="text-[#B8952A] text-[11px] tracking-[0.22em] uppercase hover:translate-x-1 transition-transform self-start" style={{ ...m, fontWeight: 500 }}>
                Povestea Roxanei Ica →
              </Link>
            </div>
          </div>
        </section>

        {/* 8. ÎNTREBĂRI FRECVENTE */}
        <section className="bg-[#F8F6F2] py-20 md:py-28 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col items-center text-center gap-5 mb-12">
              <Eyebrow>Mentorat cosmetică Brașov</Eyebrow>
              <h2 className="text-4xl md:text-5xl text-[#4A403A]!" style={{ ...c, fontWeight: 300 }}>Întrebări frecvente</h2>
              <div className="gold-line" />
            </div>
            <div className="border-t border-[#E8E1D8]">
              {FAQ.map(f => (
                <Disclosure
                  key={f.q}
                  icon="chevron"
                  className="border-b border-[#E8E1D8]"
                  buttonClassName="py-5 md:py-6"
                  panelClassName="pb-6 pr-10"
                  header={<span className="block text-xl md:text-[1.4rem] text-[#4A403A] leading-snug" style={{ ...c, fontWeight: 500 }}>{f.q}</span>}
                >
                  <p className="text-[#7A6F66] text-[15px] leading-relaxed" style={{ ...m, fontWeight: 300 }}>{f.a}</p>
                </Disclosure>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CALL TO ACTION FINAL */}
        <section className="relative bg-[#E8E1D8] py-24 md:py-32 px-6 overflow-hidden">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-7">
            <h2 className="text-4xl md:text-6xl text-[#4A403A]! leading-tight" style={{ ...c, fontWeight: 300 }}>
              Unde îți dorești să fii profesional <em className="text-[#B8952A]" style={{ fontWeight: 400 }}>peste un an?</em>
            </h2>
            <div className="gold-line" />
            <div className="flex flex-col gap-4 text-[#7A6F66] text-[15px] leading-relaxed max-w-2xl" style={{ ...m, fontWeight: 300 }}>
              <p>Imaginează-ți un business cu o identitate clară, o direcție bine definită și decizii pe care le iei cu încredere.</p>
              <p>Un business construit în jurul competenței, pasiunii și valorilor tale.</p>
            </div>
            <p className="text-2xl md:text-3xl text-[#4A403A]!" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
              Următoarea etapă a carierei tale începe cu o decizie.
            </p>
            <p className="text-[#7A6F66] text-[15px] leading-relaxed max-w-2xl" style={{ ...m, fontWeight: 300 }}>
              Te invit la o conversație individuală în care să discutăm despre obiectivele tale și să descoperim dacă acest mentorat este potrivit pentru tine.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-3 w-full sm:w-auto">
              <OpenFormButton className="btn-gold text-center" style={m}>Programează o discuție individuală</OpenFormButton>
              <WhatsAppLink className="btn-outline text-center inline-flex items-center justify-center gap-2" style={m}>
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.76a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.42-9.42 9.42m8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.7 5.84.7 12.1c0 2 .52 3.95 1.52 5.67L.6 23.25l5.6-1.47a11.3 11.3 0 0 0 5.84 1.6h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.02" /></svg>
                Contactează-mă pe WhatsApp
              </WhatsAppLink>
            </div>
            <div className="flex flex-col items-center gap-1 mt-10">
              <span className="text-[#4A403A] tracking-[0.3em] text-xs uppercase" style={{ ...m, fontWeight: 600 }}>Roxana Ica Aesthetic</span>
              <span className="text-[#B8952A] text-xl" style={{ ...c, fontStyle: 'italic' }}>Diferența se simte.</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
