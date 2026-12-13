import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { MENTORAT_PATH } from '@/lib/mentorat';

const BASE = 'https://www.roxanaicaaesthetic.com';
const PAGE_URL = `${BASE}/roxana-ica`;
const PHOTO = '/images/roxana-ica-brasov.webp';
const PHOTO_ALT = 'Roxana Ica, cosmetolog, antreprenor, formator și mentor, fondatoarea Roxana Ica Aesthetic din Brașov';

const TITLE = 'Roxana Ica Brașov | Cosmetolog, Antreprenor și Formator';
const DESCRIPTION =
  'Descoperă povestea Roxanei Ica, cosmetolog, antreprenor, formator și mentor în Brașov. Experiență internațională în business, marketing și educație în estetică.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Roxana Ica', 'Roxana Ica Brașov', 'Roxana Ica Aesthetic', 'Roxana Ica Academy', 'Roxana Ica cosmetolog',
    'Roxana Ica formator', 'Roxana Ica mentor', 'Roxana Ica cursuri cosmetică', 'Roxana Ica mentorat',
    'Roxana Ica business și marketing',
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'profile',
    locale: 'ro_RO',
    siteName: 'Roxana Ica Aesthetic',
    images: [{ url: PHOTO, width: 1400, height: 2100, alt: PHOTO_ALT }],
  },
};

const m = { fontFamily: 'var(--font-montserrat)' };
const c = { fontFamily: 'var(--font-cormorant)' };

const SAME_AS = [
  'https://www.instagram.com/roxana_ica_aesthetic/',
  'https://www.facebook.com/profile.php?id=100081138745404',
  'https://www.tiktok.com/@rox22ro',
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: PAGE_URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'ro-RO',
    mainEntity: {
      '@type': 'Person',
      '@id': `${PAGE_URL}#roxana-ica`,
      name: 'Roxana Ica',
      url: PAGE_URL,
      image: `${BASE}${PHOTO}`,
      description:
        'Cosmetolog, antreprenor, formator și mentor din Brașov, fondatoarea Roxana Ica Aesthetic. Aproape 20 de ani de experiență în business și marketing, dintre care 12 ani în Dubai, în mediul internațional al brandurilor premium și de lux.',
      jobTitle: ['Cosmetolog', 'Antreprenor', 'Formator', 'Mentor'],
      workLocation: { '@type': 'Place', name: 'Brașov, România' },
      worksFor: {
        '@type': 'BeautySalon',
        name: 'Roxana Ica Aesthetic',
        url: BASE,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Strada Dihamului 16A',
          addressLocality: 'Brașov',
          addressCountry: 'RO',
        },
      },
      founder: [
        { '@type': 'Organization', name: 'Roxana Ica Aesthetic', url: BASE },
        { '@type': 'Organization', name: 'Roxana Ica Academy' },
      ],
      knowsAbout: [
        'Cosmetologie', 'Știința pielii', 'Tehnologii estetice', 'Educație profesională în cosmetică',
        'Mentorat pentru cosmeticiene', 'Business', 'Marketing',
      ],
      sameAs: SAME_AS,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Acasă', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Roxana Ica', item: PAGE_URL },
    ],
  },
];

function Eyebrow({ children, as: Tag = 'span' }: { children: React.ReactNode; as?: 'span' | 'h2' }) {
  return (
    <Tag className="text-[#B8952A]! tracking-[0.28em] text-[11px] uppercase m-0" style={{ ...m, fontWeight: 500 }}>
      {children}
    </Tag>
  );
}

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[#7A6F66] text-[15px] md:text-base leading-[1.9]" style={{ ...m, fontWeight: 300 }}>
      {children}
    </p>
  );
}

function Quote({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[1.65rem] md:text-[2.1rem] leading-snug text-[#4A403A]! border-l-2 border-[#C6A769] pl-5 md:pl-7" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
      {children}
    </p>
  );
}

// Un capitol al poveștii: etichetă în stânga (pe calculator), text în dreapta
function Chapter({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid md:grid-cols-[220px_1fr] gap-4 md:gap-12 py-10 md:py-14 border-t border-[#E8E1D8] first:border-t-0">
      <div className="md:pt-1.5">
        <Eyebrow as="h2">{label}</Eyebrow>
      </div>
      <div className="flex flex-col gap-6 max-w-2xl">{children}</div>
    </div>
  );
}

const CARDS = [
  {
    title: 'Roxana Ica Aesthetic',
    text: 'Știința pielii și estetica personalizată.',
    href: '/servicii',
    cta: 'Descoperă tratamentele',
  },
  {
    title: 'Roxana Ica Academy',
    text: 'Educație și dezvoltare profesională.',
    href: null,
    cta: 'Lansare în curând',
  },
  {
    title: 'Mentorat personalizat',
    text: 'Business, marketing și strategie antreprenorială.',
    href: MENTORAT_PATH,
    cta: 'Descoperă mentoratul',
  },
] as const;

export default function RoxanaIcaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />

      <main>
        {/* 1. HERO */}
        <section className="relative bg-[#F8F6F2] overflow-hidden md:pt-32 md:pb-14">
          {/* Telefon: poza sus, estompată spre crem */}
          <div className="md:hidden relative h-[64vh] min-h-[440px]">
            <Image src={PHOTO} alt={PHOTO_ALT} fill priority sizes="100vw" className="object-cover object-[center_20%]" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#F8F6F2]" />
          </div>

          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <div className="flex flex-col gap-6 -mt-16 md:mt-0 relative z-10 text-center md:text-left items-center md:items-start">
              <Eyebrow>Roxana Ica · Brașov</Eyebrow>
              <h1 className="text-[3.2rem] leading-none md:text-7xl lg:text-[5.5rem] text-[#4A403A]" style={{ ...c, fontWeight: 300 }}>
                Roxana Ica
              </h1>
              <p className="text-[#B8952A]! text-[1.45rem] md:text-[2rem] leading-snug" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
                Cosmetolog. Antreprenor. Formator. Mentor.
              </p>
              <div className="gold-line" />
              <p className="text-[#4A403A]! text-lg md:text-xl leading-relaxed max-w-md" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>
                Cred în puterea cunoașterii de a transforma oameni, cariere și businessuri.
              </p>
            </div>

            {/* Calculator: poza mare, în chenar auriu */}
            <div className="hidden md:flex justify-end">
              <div className="relative h-[min(74vh,640px)] aspect-[2/3]">
                <div className="absolute -top-4 -right-4 w-full h-full border border-[#C6A769]/60" aria-hidden="true" />
                <div className="relative h-full w-full overflow-hidden">
                  <Image src={PHOTO} alt={PHOTO_ALT} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
                </div>
              </div>
            </div>
          </div>
          <div className="h-14 md:hidden" />
        </section>

        {/* 2. CIFRELE */}
        <section className="bg-[#4A403A] px-6 py-14 md:py-20" aria-labelledby="experienta">
          <div className="max-w-5xl mx-auto">
            <h2 id="experienta" className="text-center text-[#C6A769]! tracking-[0.28em] text-[11px] uppercase mb-10 md:mb-14" style={{ ...m, fontWeight: 500 }}>
              Roxana Ica · business și marketing
            </h2>
            <div className="grid md:grid-cols-2 gap-10 md:gap-0 md:divide-x md:divide-[#C6A769]/30">
              <div className="flex flex-col items-center text-center md:px-10">
                <span className="text-[#C6A769] text-[10px] tracking-[0.3em] uppercase" style={{ ...m, fontWeight: 500 }}>Aproape</span>
                <span className="text-[#C6A769] text-7xl md:text-8xl leading-none mt-1" style={{ ...c, fontWeight: 300 }}>20</span>
                <span className="text-[#E8E1D8]! text-sm md:text-[15px] mt-4 max-w-xs leading-relaxed" style={{ ...m, fontWeight: 300 }}>
                  de ani de experiență în business și marketing
                </span>
              </div>
              <div className="flex flex-col items-center text-center md:px-10">
                <span className="text-[#C6A769] text-[10px] tracking-[0.3em] uppercase" style={{ ...m, fontWeight: 500 }}>Dubai</span>
                <span className="text-[#C6A769] text-7xl md:text-8xl leading-none mt-1" style={{ ...c, fontWeight: 300 }}>12</span>
                <span className="text-[#E8E1D8]! text-sm md:text-[15px] mt-4 max-w-xs leading-relaxed" style={{ ...m, fontWeight: 300 }}>
                  ani într-un mediu internațional, al brandurilor premium și de lux
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. POVESTEA */}
        <section className="bg-[#F8F6F2] px-6 py-10 md:py-16">
          <div className="max-w-5xl mx-auto">
            <Chapter label="Experiență internațională">
              <Para>
                Aproape 20 de ani de experiență în business și marketing, dintre care 12 ani în Dubai, lucrând într-un mediu internațional al brandurilor premium și de lux, mi-au format o perspectivă aparte asupra calității, profesionalismului și experienței oferite clientului.
              </Para>
              <Quote>Am învățat că excelența nu este un detaliu. Este un standard.</Quote>
            </Chapter>

            <Chapter label="Roxana Ica cosmetolog · Știința pielii">
              <Para>
                Am ales apoi să construiesc o nouă carieră, pornind de la zero, într-un domeniu care mă fascina: știința pielii.
              </Para>
              <Para>
                Curiozitatea de a înțelege mecanismele biologice, ingredientele și tehnologiile estetice m-a determinat să investesc constant în educație, să aprofundez cosmetologia, să urmez studii medicale și să devin formator acreditat.
              </Para>
            </Chapter>

            <Chapter label="Roxana Ica Aesthetic · Brașov">
              <Para>
                Așa a luat naștere Roxana Ica Aesthetic, în Brașov. Un concept în care știința, tehnologia, atenția pentru detalii și grija autentică pentru oameni se întâlnesc.
              </Para>
              <Quote>
                Cred că îngrijirea pielii trebuie să devină o normalitate, un mod de a trăi și o investiție conștientă în propria persoană.
              </Quote>
            </Chapter>

            <Chapter label="Roxana Ica Academy · Formator & mentor">
              <Para>
                Din aceeași pasiune pentru cunoaștere s-a născut și Roxana Ica Academy – un proiect educațional dedicat dezvoltării profesionale și antreprenoriale a cosmeticienelor.
              </Para>
              <Para>
                Prin programe de mentorat individual, cursuri de perfecționare și materiale educaționale proprii, îmi propun să contribui la dezvoltarea unei generații de specialiști care înțeleg atât știința din spatele cosmeticii, cât și valoarea profesiei lor.
              </Para>
            </Chapter>

            <Chapter label="Viziune">
              <Para>
                Astăzi, reunesc experiența mea în business, marketing, cosmetologie și educație într-o singură viziune: să contribui la ridicarea standardelor profesionale și la schimbarea modului în care privim industria esteticii.
              </Para>
            </Chapter>
          </div>
        </section>

        {/* 4. ÎNCHEIERE */}
        <section className="bg-[#E8E1D8] px-6 py-20 md:py-28 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-7">
            <p className="text-[#4A403A]! text-3xl md:text-[2.6rem] leading-tight" style={{ ...c, fontWeight: 300 }}>
              Cred în evoluție. În educație continuă. În curajul de a te reinventa.
            </p>
            <div className="gold-line" />
            <p className="text-[#7A6F66] text-base md:text-lg leading-relaxed max-w-xl" style={{ ...m, fontWeight: 300 }}>
              Pentru că adevărata valoare nu stă doar în ceea ce știi, ci și în ceea ce alegi să construiești cu ceea ce știi.
            </p>
            <div className="flex flex-col items-center gap-1 mt-2">
              <p className="text-[#B8952A]! text-4xl" style={{ ...c, fontWeight: 400, fontStyle: 'italic' }}>Roxana Ica</p>
              <p className="text-[#7A6F66] text-[11px] tracking-[0.3em] uppercase" style={{ ...m, fontWeight: 500 }}>Diferența se simte.</p>
            </div>
          </div>
        </section>

        {/* 5. CELE TREI DIRECȚII */}
        <section className="bg-[#F8F6F2] px-6 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center flex flex-col items-center gap-4 mb-10 md:mb-14">
              <Eyebrow>Roxana Ica mentor · cursuri cosmetică · tratamente</Eyebrow>
              <h2 className="text-3xl md:text-5xl text-[#4A403A]! leading-tight" style={{ ...c, fontWeight: 300 }}>
                Unde mă găsești
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              {CARDS.map(card => {
                const inner = (
                  <>
                    <span className="text-2xl md:text-[1.75rem] text-[#4A403A] leading-tight" style={{ ...c, fontWeight: 400 }}>{card.title}</span>
                    <span className="text-[#7A6F66] text-sm leading-relaxed" style={{ ...m, fontWeight: 300 }}>{card.text}</span>
                    <span
                      className={`mt-auto pt-4 text-[11px] tracking-[0.22em] uppercase ${card.href ? 'text-[#B8952A] group-hover:translate-x-1 transition-transform' : 'text-[#7A6F66]/80'}`}
                      style={{ ...m, fontWeight: 500 }}
                    >
                      {card.cta}{card.href ? ' →' : ''}
                    </span>
                  </>
                );
                const cls =
                  'group flex flex-col gap-3 md:min-h-[200px] p-7 md:p-8 bg-white/60 border border-[#C6A769]/45 border-t-[3px] border-t-[#B8952A] shadow-[0_6px_28px_rgba(74,64,58,0.08)]';
                return card.href ? (
                  <Link key={card.title} href={card.href} className={`${cls} hover:border-[#C6A769] hover:shadow-[0_10px_36px_rgba(74,64,58,0.14)] transition-[border-color,box-shadow]`}>
                    {inner}
                  </Link>
                ) : (
                  <div key={card.title} className={`${cls} opacity-90`}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
