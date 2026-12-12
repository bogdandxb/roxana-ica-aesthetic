import { services, pricesData, treatmentAnchor, type PriceItem } from '@/lib/services';
import SkinNeeds from '@/components/SkinNeeds';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BeforeAfterCarousel from '@/components/BeforeAfterCarousel';
import SkinAssessment from '@/components/SkinAssessment';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}

const faqData: Record<string, { question: string; answer: string }[]> = {
  'epilare-definitiva': [
    {
      question: 'Câte ședințe de epilare definitivă sunt necesare?',
      answer: 'Numărul de ședințe diferă de la o persoană la alta, în funcție de zona tratată, culoarea și grosimea firului de păr, precum și de ciclul natural de creștere a pilozității. La consultația inițială, stabilim împreună un plan personalizat și o estimare realistă a numărului de ședințe.',
    },
    {
      question: 'Este epilarea definitivă potrivită pentru toate tipurile de piele?',
      answer: 'Tehnologia Diodă Laser cu 4 lungimi de undă permite adaptarea parametrilor la tipuri diferite de piele și fir de păr. La consultație evaluăm tenul și tipul de pilozitate pentru a stabili parametrii potriviți fiecărei ședințe.',
    },
    {
      question: 'Cât durează o ședință de epilare definitivă?',
      answer: 'Durata variază în funcție de zona tratată — de la câteva minute pentru zone mici (axilă, buză superioară) până la 30-45 de minute pentru zone extinse (picioare, spate).',
    },
    {
      question: 'Ce trebuie să fac înainte și după o ședință de epilare?',
      answer: 'Recomandările de pregătire și îngrijire post-ședință sunt explicate în detaliu la consultație, adaptate zonei tratate și tipului tău de piele.',
    },
  ],
  'tratamente-faciale': [
    {
      question: 'Cum aleg tratamentul facial potrivit pentru tenul meu?',
      answer: 'Fiecare tratament facial este personalizat în funcție de nevoile reale ale pielii tale. Recomandăm o analiză prealabilă — fie prin consultație directă, fie cu Skin Analyzer — pentru a identifica exact ce are nevoie tenul tău înainte de a alege tratamentul.',
    },
    {
      question: 'Este necesară o analiză a pielii înainte de tratament?',
      answer: 'Da, o evaluare corectă a pielii este esențială pentru a alege tratamentul potrivit. Poți opta pentru o consultație clasică sau pentru o analiză detaliată cu Skin Analyzer, tehnologie disponibilă în cabinet.',
    },
    {
      question: 'Pentru ce probleme ale pielii sunt potrivite tratamentele faciale?',
      answer: 'Tratamentele noastre sunt construite pentru hidratare profundă, reducerea imperfecțiunilor, stimularea colagenului și un efect vizibil de luminozitate a tenului, adaptate fiecărui tip de piele.',
    },
    {
      question: 'Cât de des este recomandat un tratament facial?',
      answer: 'Frecvența depinde de tipul de tratament ales și de obiectivul urmărit. La consultație primești un plan personalizat, cu recomandări clare privind intervalul dintre ședințe.',
    },
  ],
};

function FAQSection({ slug }: { slug: string }) {
  const items = faqData[slug];
  if (!items) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="py-20 px-6 bg-[#F8F6F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl text-[#4A403A] mb-12 text-center" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
          Întrebări frecvente
        </h2>
        <div className="flex flex-col gap-8">
          {items.map((item, i) => (
            <div key={i} className="border-b border-[#E8E1D8] pb-8 last:border-0">
              <h3 className="text-[#4A403A] text-lg mb-3" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 500 }}>
                {item.question}
              </h3>
              <p className="text-[#7A6F66] text-sm leading-relaxed" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const metaDescriptions: Record<string, string> = {
  'tratamente-faciale': 'Tratamente faciale personalizate în Brașov — hidratare profundă, tratament acnee, microneedling, peeling și rejuvenare. Roxana Ica Aesthetic, Str. Dihamului 16A.',
  'epilare-definitiva': 'Epilare definitivă cu Diodă Laser 4 lungimi de undă în Brașov. Reducere progresivă a pilozității, cu parametri adaptați tipului de piele. Roxana Ica Aesthetic.',
  'remodelare-corporala': 'Remodelare corporală cu LipoShape Pro în Brașov — cavitație, vacuum și radiofrecvență pentru reducerea celulitei și a grăsimii localizate. Roxana Ica Aesthetic.',
  'electrostimulare': 'Electrostimulare musculară în Brașov — tonifiere și definire profundă, recuperare post-partum, reducerea flacidității. Roxana Ica Aesthetic, Dihamului 16A.',
  'plasma-fusion': 'Plasma Fusion în Brașov — lifting pleoape, ameliorarea aspectului vergeturilor, cicatricilor și petelor pigmentare, fără bisturiu. Roxana Ica Aesthetic.',
  'ipl': 'Tratamente IPL în Brașov — uniformizarea pielii, reducerea petelor pigmentare, roșeții și acneei. Rejuvenare cu lumină pulsată. Roxana Ica Aesthetic.',
  'laser-yag': 'Laser Nd:YAG în Brașov — Carbon Laser Hollywood Peel, tratament acnee, estompare pete, ștergere tatuaje. Roxana Ica Aesthetic, Str. Dihamului 16A.',
  'recuperare-terapie': 'Terapie Tecar 448 kHz și Masaj G5 în Brașov — recuperare musculară profundă, reducerea durerilor cronice și remodelare corporală. Roxana Ica Aesthetic.',
  'mentorat-cursuri': 'Mentorat profesional și cursuri pentru cosmeticieni în Brașov — program intensiv de 6 săptămâni, lucru pe modele reale, protocoale personalizate. Roxana Ica Aesthetic.',
  'skin-analyzer': 'Skin Analyzer în Brașov — analiză facială avansată cu tehnologie de ultimă generație. Descoperă nevoile reale ale pielii tale și primești un plan personalizat de îngrijire. Roxana Ica Aesthetic.',
};

// Servicii înrudite per pagină — internal linking contextual, grupate logic
// (tratamente faciale între ele, tratamente corporale între ele).
const relatedServicesMap: Record<string, { slug: string; text: string }[]> = {
  'tratamente-faciale': [
    { slug: 'skin-analyzer', text: 'Nu știi exact ce are nevoie tenul tău? Descoperă Skin Analyzer — analiză facială avansată înainte de a alege tratamentul.' },
    { slug: 'ipl', text: 'Pentru pete pigmentare sau roșeață persistentă, vezi și tratamentele IPL.' },
  ],
  'skin-analyzer': [
    { slug: 'tratamente-faciale', text: 'Ai rezultatele analizei? Vezi pagina Tratamente Faciale, cu opțiunile potrivite pentru tenul tău.' },
  ],
  'ipl': [
    { slug: 'tratamente-faciale', text: 'Pentru îngrijire completă a tenului, descoperă și pagina Tratamente Faciale.' },
    { slug: 'laser-yag', text: 'Pentru acnee activă sau pete mai persistente, vezi și Laser Nd:YAG.' },
  ],
  'laser-yag': [
    { slug: 'tratamente-faciale', text: 'Pentru un plan complet de îngrijire a tenului, vezi și pagina Tratamente Faciale.' },
    { slug: 'ipl', text: 'Pentru uniformizarea generală a tenului, descoperă și tratamentele IPL.' },
  ],
  'plasma-fusion': [
    { slug: 'tratamente-faciale', text: 'Pentru regenerarea și hidratarea tenului, vezi și pagina Tratamente Faciale.' },
  ],
  'remodelare-corporala': [
    { slug: 'electrostimulare', text: 'Pentru tonifiere musculară în completare, descoperă și Electrostimularea.' },
    { slug: 'recuperare-terapie', text: 'Pentru recuperare și relaxare musculară, vezi și Recuperare & Terapie Corporală.' },
  ],
  'electrostimulare': [
    { slug: 'remodelare-corporala', text: 'Pentru reducerea grăsimii localizate, vezi și Remodelarea Corporală.' },
  ],
  'recuperare-terapie': [
    { slug: 'remodelare-corporala', text: 'Pentru remodelare corporală vizibilă, descoperă și tratamentele LipoShape Pro.' },
  ],
};

function RelatedServices({ slug }: { slug: string }) {
  const items = relatedServicesMap[slug];
  if (!items || items.length === 0) return null;

  return (
    <div className="py-10 px-6 bg-[#F8F6F2] text-center border-t border-[#E8E1D8]">
      <div className="max-w-2xl mx-auto flex flex-col gap-3">
        {items.map(item => {
          const relatedService = services.find(s => s.slug === item.slug);
          if (!relatedService) return null;
          const parts = item.text.split(relatedService.title);
          return (
            <p key={item.slug} className="text-[#7A6F66] text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
              {parts[0]}
              <Link href={`/servicii/${item.slug}`} className="text-[#C6A769] hover:text-[#4A403A] transition-colors underline underline-offset-4">
                {relatedService.title}
              </Link>
              {parts[1]}
            </p>
          );
        })}
      </div>
    </div>
  );
}

// Paginile pe care fiecare tratament are ancoră proprie (linkurile din „De ce are nevoie pielea ta?” duc la ele).
const ANCHOR_PAGES = new Set(['tratamente-faciale', 'ipl', 'laser-yag']);

// Un rând din lista de prețuri: denumire + explicație în română + durată, preț, descriere, mențiune.
function PriceRow({ item, anchor }: { item: PriceItem; anchor: boolean }) {
  return (
    <div
      id={anchor ? treatmentAnchor(item.name) : undefined}
      className="flex flex-col py-5 border-b border-[#D8B7A6] last:border-0 gap-2 scroll-mt-28"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <span className="text-[#C6A769] text-xs mt-1.5">◇</span>
          <div className="flex flex-col min-w-0">
            <span className="text-[#4A403A] text-base" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
              {item.name}
              {item.duration && (
                <span className="text-[#7A6F66] text-sm whitespace-nowrap" style={{ fontWeight: 400 }}>
                  {' '}· {item.duration}
                </span>
              )}
            </span>
            {item.subtitle && (
              <span className="text-[#B8952A] text-xs mt-0.5 italic" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
                {item.subtitle}
              </span>
            )}
          </div>
        </div>
        <span className="text-[#C6A769] flex-shrink-0 text-right" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '22px', fontWeight: 600 }}>
          {item.price}
        </span>
      </div>
      {item.description && (
        // Descrierea se deschide la apăsare, ca lista să fie scurtă pe telefon. Textul rămâne în pagină (și pentru Google).
        <details className="group pl-5">
          <summary
            className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none inline-flex items-center gap-1.5 text-[#B8952A] hover:text-[#4A403A] text-xs tracking-widest uppercase transition-colors py-1"
            style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
          >
            <span className="group-open:hidden">Vezi descrierea</span>
            <span className="hidden group-open:inline">Ascunde descrierea</span>
            <span className="transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
          </summary>
          <p className="text-[#7A6F66] text-sm leading-relaxed mt-2" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
            {item.description}
          </p>
        </details>
      )}
      {item.note && (
        <p className="text-[#7A6F66] text-xs leading-relaxed pl-5 italic" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
          {item.note}
        </p>
      )}
    </div>
  );
}

// Card care duce la ghidul comparativ IPL vs Laser Nd:YAG (pe paginile IPL și Laser Nd:YAG).
function IplLaserGuideCard() {
  return (
    <section className="py-14 px-6 bg-[#F8F6F2]">
      <Link
        href="/ipl-sau-laser-nd-yag"
        className="group max-w-3xl mx-auto border border-[#C6A769] bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 hover:shadow-[0_4px_20px_rgba(74,64,58,0.08)] transition-shadow"
      >
        <div className="flex flex-col gap-2 flex-1">
          <span className="text-[#C6A769] tracking-[0.2em] text-[10px] uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 600 }}>
            Ghid comparativ
          </span>
          <span className="text-2xl md:text-3xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>
            IPL sau Laser Nd:YAG – care este potrivit pentru pielea ta?
          </span>
          <span className="text-[#7A6F66] text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
            Diferențele dintre cele două tehnologii, explicate simplu.
          </span>
        </div>
        <span className="text-[#B8952A] text-xs tracking-widest uppercase whitespace-nowrap group-hover:translate-x-1 transition-transform" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
          Citește ghidul →
        </span>
      </Link>
    </section>
  );
}

// Buton din partea de sus a paginii care duce direct la lista de prețuri (aflată mai jos, după galerie).
function PricesAnchor() {
  return (
    <a
      href="#preturi"
      className="btn-gold text-center"
      style={{ fontFamily: 'var(--font-montserrat)' }}
    >
      Vezi tratamentele și prețurile ↓
    </a>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) return {};
  const pageUrl = `https://www.roxanaicaaesthetic.com/servicii/${slug}`;
  return {
    title: `${service.title} Brașov | Roxana Ica Aesthetic`,
    description: metaDescriptions[slug] ?? service.description,
    alternates: {
      canonical: pageUrl,
    },
    keywords: [
      `${service.title} Brașov`,
      'estetică Brașov',
      'Roxana Ica Aesthetic',
      'Dihamului 16A Brașov',
      ...( slug === 'tratamente-faciale' ? [
        'tratament facial Brașov', 'microneedling Brașov', 'peeling chimic Brașov',
        'hidratare ten Brașov', 'tratament acnee Brașov', 'rejuvenare ten Brașov',
        'BioRePeel Brașov', 'carboxy terapie Brașov', 'curățare ten Brașov',
      ] : slug === 'epilare-definitiva' ? [
        'epilare laser Brașov', 'epilare definitivă laser Brașov', 'diodă laser Brașov',
        'epilare picioare Brașov', 'epilare axilă Brașov', 'epilare inghinală Brașov',
        'epilare față Brașov', 'epilare definitivă spate Brașov', 'laser epilare Brașov',
      ] : slug === 'remodelare-corporala' ? [
        'remodelare corporală Brașov', 'cavitație Brașov', 'radiofrecvență Brașov',
        'reducere celulită Brașov', 'slăbit Brașov', 'LipoShape Brașov',
        'reducere grăsime localizată Brașov', 'vacuum masaj Brașov', 'modelare corp Brașov',
      ] : slug === 'electrostimulare' ? [
        'electrostimulare musculară Brașov', 'EMS Brașov', 'tonifiere musculară Brașov',
        'recuperare post-partum Brașov', 'definire musculară Brașov', 'flaciditate Brașov',
        'electrostimulare corp Brașov', 'tonifiere abdomen Brașov',
      ] : slug === 'plasma-fusion' ? [
        'plasma fusion Brașov', 'lifting pleoape Brașov', 'lifting fără bisturiu Brașov',
        'eliminare vergeturi Brașov', 'tratament cicatrici Brașov', 'pete pigmentare Brașov',
        'lifting față Brașov', 'tratament alopecie Brașov', 'plasma pen Brașov',
      ] : slug === 'ipl' ? [
        'IPL Brașov', 'lumină pulsată Brașov', 'tratament pete pigmentare Brașov',
        'tratament roșeață față Brașov', 'cuperoză Brașov', 'rejuvenare IPL Brașov',
        'tratament acnee IPL Brașov', 'IPL față Brașov', 'uniformizare ten Brașov',
      ] : slug === 'laser-yag' ? [
        'laser Nd YAG Brașov', 'carbon laser Brașov', 'Hollywood Peel Brașov',
        'ștergere tatuaje Brașov', 'tratament acnee laser Brașov', 'laser rejuvenare Brașov',
        'carbon laser detox Brașov', 'pigment removal Brașov',
      ] : slug === 'recuperare-terapie' ? [
        'terapie tecar Brașov', 'masaj G5 Brașov', 'recuperare musculară Brașov',
        'dureri cronice tratament Brașov', 'masaj terapeutic Brașov', 'tecar 448 khz Brașov',
        'recuperare lombară Brașov', 'drenaj limfatic Brașov', 'masaj anticelulitic Brașov',
      ] : slug === 'mentorat-cursuri' ? [
        'mentorat cosmetică Brașov', 'cursuri cosmetică Brașov', 'formare cosmeticiană Brașov',
        'mentorat profesional estetică', 'curs microneedling Brașov', 'curs peeling Brașov',
        'formare cabinet cosmetică', 'mentorat piele Brașov', 'curs tratamente faciale Brașov',
      ] : slug === 'skin-analyzer' ? [
        'skin analyzer Brașov', 'analiză facială Brașov', 'analiză piele Brașov',
        'evaluare ten Brașov', 'diagnostic piele Brașov', 'plan ingrijire piele Brașov',
        'tehnologie analiză ten Brașov', 'cosmetică avansată Brașov',
      ] : []),
    ],
    openGraph: {
      title: `${service.title} | Roxana Ica Aesthetic Brașov`,
      description: metaDescriptions[slug] ?? service.description,
      url: pageUrl,
      locale: 'ro_RO',
      type: 'website',
      images: [
        {
          url: service.image.endsWith('.mp4') ? '/images/roxana.jpg' : service.image,
          alt: service.title,
        },
      ],
    },
  };
}

function ServiceSchema({ service, slug }: { service: (typeof services)[number]; slug: string }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    name: `${service.title} — Roxana Ica Aesthetic`,
    description: metaDescriptions[slug] ?? service.description,
    url: `https://www.roxanaicaaesthetic.com/servicii/${slug}`,
    areaServed: {
      '@type': 'City',
      name: 'Brașov',
    },
    provider: {
      '@type': 'BeautySalon',
      name: 'Roxana Ica Aesthetic',
      telephone: '+40771569093',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Strada Dihamului 16A',
        addressLocality: 'Brașov',
        addressCountry: 'RO',
      },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) notFound();

  const prices = pricesData[slug];

  return (
    <>
      <ServiceSchema service={service} slug={slug} />
      <Navigation />

      {/* Hero serviciu */}
      <section className="pt-32 pb-20 px-6 bg-[#E8E1D8]">
        {service.heroVideo ? (
          /* Hero cu video vertical: text în stânga, video în dreapta (pe telefon: video sus, text dedesubt) */
          <div className="max-w-6xl mx-auto mt-4 md:mt-10 mb-12 grid gap-10 md:gap-16 md:grid-cols-2 items-center">
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
              <Link
                href="/#servicii"
                className="text-[#C6A769] text-xs tracking-widest uppercase flex items-center gap-2 hover:gap-4 transition-all"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                ← Înapoi la servicii
              </Link>
              <span className="text-[#C6A769] tracking-[0.25em] text-xs uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                {service.subtitle}
              </span>
              <h1 className="text-5xl md:text-6xl text-[#4A403A] leading-tight" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
                {service.title} în Brașov
              </h1>
              <div className="gold-line" />
              <p className="text-[#7A6F66] max-w-md leading-relaxed text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                {service.description}
              </p>
              {prices && <PricesAnchor />}
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="relative w-full md:max-w-[520px]">
                <div className="absolute -inset-2 md:-inset-3 border border-[#C6A769]/50" aria-hidden="true" />
                <video
                  src={service.heroVideo}
                  poster={service.heroVideoPoster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={`Video: ${service.title} la Roxana Ica Aesthetic`}
                  className="relative block w-full aspect-[9/16] md:aspect-[4/5] object-cover shadow-[0_20px_50px_rgba(74,64,58,0.25)]"
                />
              </div>
            </div>
          </div>
        ) : (
        /* Poza / Video hero */
        <div className="relative h-72 md:h-96 w-full mb-12 overflow-hidden">
          {service.image.endsWith('.mp4') ? (
            <video
              src={service.image}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <Image
              src={service.image}
              alt={service.title}
              fill
              className={`object-cover ${service.imagePosition ?? 'object-center'}`}
              priority
            />
          )}
          <div className="absolute inset-0 bg-[#4A403A] opacity-40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-5xl md:text-6xl text-[#F8F6F2] text-center" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }} aria-hidden="true">
              {service.title} în Brașov
            </p>
          </div>
        </div>
        )}

        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6">
          {!service.heroVideo && (
            <>
              <Link
                href="/#servicii"
                className="text-[#C6A769] text-xs tracking-widest uppercase flex items-center gap-2 hover:gap-4 transition-all"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                ← Înapoi la servicii
              </Link>

              <span className="text-[#C6A769] tracking-[0.25em] text-xs uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                {service.subtitle}
              </span>

              <h1 className="text-5xl md:text-6xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
                {service.title} în Brașov
              </h1>

              <div className="gold-line" />

              <p className="text-[#7A6F66] max-w-2xl leading-relaxed text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                {service.description}
              </p>
              {prices && <PricesAnchor />}
            </>
          )}

          {slug === 'skin-analyzer' && (
            <div className="max-w-2xl flex flex-col gap-6 text-left mt-4">
              <p className="text-[#4A403A] leading-relaxed text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300, fontStyle: 'italic' }}>
                Pielea ta spune mai mult decât vezi în oglindă.
              </p>
              <p className="text-[#7A6F66] leading-relaxed text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                Descoperă noua experiență de analiză facială cu Skin Analyzer – tehnologie avansată pentru evaluarea pielii.
              </p>
              <p className="text-[#7A6F66] leading-relaxed text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                În câteva minute, putem privi pielea mult mai atent decât printr-o simplă examinare vizuală și putem identifica aspecte care nu sunt întotdeauna evidente la suprafață.
              </p>
              <div className="border-l-2 border-[#C6A769] pl-5 py-1">
                <p className="text-[#4A403A] text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
                  Ce înseamnă asta pentru tine?
                </p>
                <p className="text-[#C6A769] text-sm mt-1" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.15rem', fontWeight: 400 }}>
                  Mai puține presupuneri. Mai multă precizie.
                </p>
              </div>
              <p className="text-[#7A6F66] leading-relaxed text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                Pe baza analizei, putem înțelege mai bine nevoile reale ale pielii tale și putem construi un <strong style={{ fontWeight: 600, color: '#4A403A' }}>plan personalizat de îngrijire și tratamente</strong>, adaptat punctului din care pornești și obiectivelor tale.
              </p>
              <div className="flex flex-col gap-2">
                <p className="text-[#7A6F66] text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                  Nu alegem un tratament pentru că „sună bine".
                </p>
                <p className="text-[#4A403A] text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 600 }}>
                  Îl alegem pentru că pielea ta ne arată de ce are nevoie.
                </p>
              </div>
              <p className="text-[#C6A769] text-xs tracking-widest uppercase mt-2" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
                Roxana Ica Aesthetic — Diferența se simte
              </p>
            </div>
          )}

          {slug === 'mentorat-cursuri' && (
            <div className="max-w-2xl flex flex-col gap-5 text-left mt-4">
              <p className="text-[#4A403A] leading-relaxed text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300, fontStyle: 'italic' }}>
                Ai terminat școala de cosmetică, dar nu te simți pregătită pentru cliente reale? <strong style={{ fontWeight: 600, fontStyle: 'normal' }}>Aici începe diferența.</strong>
              </p>
              <p className="text-[#7A6F66] leading-relaxed text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                Acest mentorat este un <strong style={{ fontWeight: 600 }}>program intensiv</strong>, în care construiești o <strong style={{ fontWeight: 600 }}>înțelegere profundă a pielii</strong> și înveți să lucrezi <strong style={{ fontWeight: 600 }}>corect, sigur și argumentat</strong> în cabinet.
              </p>
              <p className="text-[#4A403A] text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 600 }}>
                În 6 săptămâni vei învăța să:
              </p>
              <ul className="flex flex-col gap-2">
                {[
                  ['înțelegi pielea în profunzime', ': structură, reacții, microbiom'],
                  ['realizezi corect o anamneză', ' și o analiză reală a pielii'],
                  ['recunoști și abordezi corect', ': acnee, rozacee, cuperoză, melasmă, deshidratare'],
                  ['alegi și aplici corect tratamentele', ': peeling-uri, microneedling, terapii de hidratare și glow'],
                  ['stabilești indicații și contraindicații reale', ', nu generale'],
                  ['construiești protocoale personalizate', ', în funcție de fiecare tip de ten'],
                  ['lucrezi pe modele reale', ', cu afecțiuni diferite, sub ghidare directă'],
                  ['lucrezi cu aparatură de ultimă generație', ', integrată corect în tratamente'],
                  ['înțelegi cum alegi și folosești aparatura potrivită', ' pentru cabinetul tău'],
                  ['explici clientelor profesionist', ' fiecare etapă și creezi încredere'],
                  ['îți construiești prezența în online', ' și bazele unei imagini profesionale'],
                  ['înțelegi direcția unui website', ' și cum să îți poziționezi serviciile corect'],
                ].map(([bold, rest], i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#7A6F66]" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                    <span className="text-[#C6A769] mt-0.5 flex-shrink-0">–</span>
                    <span><strong style={{ fontWeight: 600, color: '#4A403A' }}>{bold}</strong>{rest}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[#7A6F66] leading-relaxed text-sm mt-2" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                Este un mentorat <strong style={{ fontWeight: 600 }}>profund</strong>, unde nu acumulezi informație —<br />
                înveți să o <strong style={{ fontWeight: 600 }}>înțelegi</strong>, să o <strong style={{ fontWeight: 600 }}>aplici</strong> și să o <strong style={{ fontWeight: 600 }}>transformi în rezultate</strong>.
              </p>
              <p className="text-[#C6A769] text-sm tracking-widest uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
                Roxana Ica Aesthetic – Diferența se simte.
              </p>

              {/* Audit Profesional 360° */}
              <div className="w-full mt-8 border border-[#C6A769] bg-[#F8F6F2] p-8 flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <span className="text-[#C6A769] text-xs tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
                    Înainte de mentorat
                  </span>
                  <h3 className="text-3xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
                    Audit Profesional 360°
                  </h3>
                  <p className="text-[#7A6F66] text-sm leading-relaxed mt-1" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                    Analiza completă a practicii tale de cosmetică — servicii, profitabilitate, nivel profesional, prezență online și viziune. Un diagnostic real al businessului tău, înainte de a construi împreună un plan de dezvoltare.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {['Situația ta actuală — venit, tip activitate, clientele', 'Servicii și profitabilitate reală', 'Oportunități pe care le pierzi acum', 'Nivelul tău profesional pe 12 domenii', 'Prezența ta în social media', 'Viziunea și obiectivele tale'].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-[#7A6F66]" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                      <span className="text-[#C6A769] mt-0.5 flex-shrink-0">◇</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/audit-profesional"
                  className="self-start flex items-center gap-3 px-8 py-4 bg-[#4A403A] text-white text-xs tracking-widest uppercase hover:bg-[#C6A769] transition-all duration-300"
                  style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
                >
                  Completează auditul gratuit →
                </Link>
              </div>

              {/* Audit: Nivelul de pregătire în cosmetică */}
              <div className="w-full mt-2 border border-[#C6A769] bg-[#F8F6F2] p-8 flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <span className="text-[#C6A769] text-xs tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
                    Pentru cosmeticiene la început de drum
                  </span>
                  <h3 className="text-3xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
                    Audit: Nivelul de pregătire în cosmetică
                  </h3>
                  <p className="text-[#7A6F66] text-sm leading-relaxed mt-1" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                    Ai terminat un curs de cosmetică și vrei să știi exact unde te afli? Acest audit nu este un examen — este un instrument prin care identifici ce stăpânești deja, ce trebuie aprofundat și ce ai nevoie să dezvolți pentru a lucra cu siguranță: biologia pielii, consultație, afecțiuni, ingrediente, peelinguri și microneedling.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {[
                    '8 secțiuni · autoevaluare pe competențe · caz practic',
                    'Rezultat cu nivelul tău pe fiecare arie și prioritățile de dezvoltare',
                    'Se completează de pe telefon în ~15 minute',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-[#4A403A]" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                      <span className="text-[#C6A769] mt-0.5 flex-shrink-0">◇</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/audit-cosmetica"
                  className="self-start flex items-center gap-3 px-8 py-4 bg-[#4A403A] text-white text-xs tracking-widest uppercase hover:bg-[#C6A769] transition-all duration-300"
                  style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
                >
                  Verifică-ți nivelul →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Beneficii — nu și pe Tratamente Faciale, unde pagina e deja lungă (cerut 12 dec 2026) */}
      {slug !== 'tratamente-faciale' && (
      <section className="py-20 px-6 bg-[#F8F6F2]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl text-[#4A403A] mb-10 text-center" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
            Beneficii
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.benefits.map((benefit, i) => (
              <div key={i} className="flex items-start gap-4 p-6 bg-[#E8E1D8]">
                <span className="text-[#C6A769] mt-0.5">✦</span>
                <span className="text-[#7A6F66] text-sm" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Servicii înrudite — internal linking contextual */}
      <RelatedServices slug={slug} />

      {/* Before & After */}
      {(slug === 'tratamente-faciale' || slug === 'remodelare-corporala') && <BeforeAfterCarousel slug={slug} />}

      {/* Ghid IPL vs Laser Nd:YAG — accesibil din ambele pagini */}
      {(slug === 'ipl' || slug === 'laser-yag') && <IplLaserGuideCard />}

      {/* Navigare după nevoile pielii, înaintea listei complete de tratamente */}
      {slug === 'tratamente-faciale' && <SkinNeeds currentPage={slug} />}

      {/* Prețuri */}
      {prices && (
        <section id="preturi" className="py-20 px-6 bg-[#E8E1D8] scroll-mt-24">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center gap-5 mb-12">
              <h2 className="text-4xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
                Lista de Prețuri
              </h2>
              <div className="gold-line" />
              {prices.durationNote && (
                <p className="text-[#7A6F66] text-xs italic max-w-xl" style={{ fontFamily: 'var(--font-montserrat)' }}>
                  {prices.durationNote}
                </p>
              )}
            </div>

            {/* Ședință unică */}
            {prices.single && (
              <div className="mb-12">
                {prices.singleTitle ? (
                  <>
                    <h3 className="text-2xl text-[#4A403A] mb-2 text-center" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
                      {prices.singleTitle}
                    </h3>
                    <div className="gold-line mb-6" />
                  </>
                ) : prices.packages && (
                  <h3 className="text-xl text-[#4A403A] mb-6" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    Ședință Unică
                  </h3>
                )}
                <div className="flex flex-col">
                  {prices.single.map((item, i) => (
                    <PriceRow key={i} item={item} anchor={ANCHOR_PAGES.has(slug)} />
                  ))}
                </div>
              </div>
            )}

            {/* Nota speciala Skin Analyzer */}
            {slug === 'skin-analyzer' && (
              <p className="text-center mt-2 mb-8" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.25rem', fontWeight: 400, color: '#C6A769', fontStyle: 'italic' }}>
                Întâi înțelegem pielea. Apoi alegem tratamentul.
              </p>
            )}

            {/* Pachete */}
            {prices.packages && (
              <div className="flex flex-col gap-10">
                {prices.packages.map((pkg, i) => {
                  // Pachete cu descriere (pe pachet sau pe item) → afișate ca secțiune separată, pe toată lățimea
                  const hasDescriptions = Boolean(pkg.description) || pkg.items.some(item => item.description);
                  if (hasDescriptions) {
                    return (
                      <div
                        key={i}
                        id={ANCHOR_PAGES.has(slug) ? treatmentAnchor(pkg.name) : undefined}
                        className="scroll-mt-28"
                      >
                        <h3 className="text-2xl text-[#4A403A] mb-2 text-center" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
                          {pkg.name}
                        </h3>
                        <div className="gold-line mb-6" />
                        {pkg.duration && (
                          <p className="text-[#7A6F66] text-sm text-center -mt-3 mb-4" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
                            Durată: {pkg.duration}
                          </p>
                        )}
                        {pkg.description && (
                          <p className="text-[#7A6F66] text-sm leading-relaxed text-center max-w-2xl mx-auto mb-8" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
                            {pkg.description}
                          </p>
                        )}
                        <div className="flex flex-col">
                          {pkg.items.map((item, j) => (
                            <PriceRow key={j} item={item} anchor={ANCHOR_PAGES.has(slug) && Boolean(item.description)} />
                          ))}
                        </div>
                      </div>
                    );
                  }
                  // Pachete clasice (prețuri simple, fără descriere) → carduri în grid
                  return (
                    <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-[#F8F6F2] p-8 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)' }}>
                            {pkg.name}
                          </h3>
                          {pkg.discount && (
                            <span className="text-[#C6A769] text-xs tracking-wide border border-[#C6A769] px-2 py-0.5" style={{ fontFamily: 'var(--font-montserrat)' }}>
                              {pkg.discount}
                            </span>
                          )}
                        </div>
                        <div className="gold-line" style={{ marginLeft: '0' }} />
                        <div className="flex flex-col gap-3 mt-2">
                          {pkg.items.map((item, j) => (
                            <div key={j} className="flex justify-between items-center">
                              <span className="text-[#7A6F66] text-xs" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
                                {item.name}
                              </span>
                              <span className="text-[#C6A769]" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '17px' }}>
                                {item.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {slug === 'skin-analyzer' && <SkinAssessment />}

      <FAQSection slug={slug} />

      <Footer />
    </>
  );
}
