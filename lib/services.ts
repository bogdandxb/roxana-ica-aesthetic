export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  slug: string;
  image: string;
  imagePosition?: string;
  // Video vertical afișat în partea de sus a paginii serviciului (în dreapta titlului)
  heroVideo?: string;
  heroVideoPoster?: string;
}

// Gruparea serviciilor în meniu + o explicație scurtă (pentru cine nu cunoaște denumirile tehnice).
// Un serviciu nou care nu apare aici e afișat automat în grupul „Altele”.
export const serviceGroups: { label: string; slugs: string[] }[] = [
  { label: 'Față', slugs: ['tratamente-faciale', 'skin-analyzer'] },
  { label: 'Tehnologii', slugs: ['epilare-definitiva', 'ipl', 'laser-yag', 'plasma-fusion'] },
  { label: 'Corp', slugs: ['remodelare-corporala', 'electrostimulare', 'recuperare-terapie'] },
  { label: 'Mentorat', slugs: ['mentorat-cursuri'] },
];

export const serviceHints: Record<string, string> = {
  'tratamente-faciale': 'tratamente personalizate pentru ten',
  'skin-analyzer': 'analiza pielii cu aparat dedicat',
  'epilare-definitiva': 'epilare cu laser diodă',
  'ipl': 'lumină pulsată: pete, roșeață, acnee',
  'laser-yag': 'laser: pete, acnee, tatuaje',
  'plasma-fusion': 'lifting și corecții fără bisturiu',
  'remodelare-corporala': 'celulită și grăsime localizată',
  'electrostimulare': 'tonifierea mușchilor',
  'recuperare-terapie': 'Tecar și masaj G5',
  'mentorat-cursuri': 'formare pentru cosmeticiene',
};

export function groupedServices() {
  const used = new Set(serviceGroups.flatMap(g => g.slugs));
  const groups = serviceGroups.map(g => ({
    label: g.label,
    items: g.slugs.map(slug => services.find(s => s.slug === slug)).filter((s): s is Service => Boolean(s)),
  }));
  const rest = services.filter(s => !used.has(s.slug));
  if (rest.length) groups.push({ label: 'Altele', items: rest });
  return groups.filter(g => g.items.length > 0);
}

export interface PriceItem {
  name: string;
  // Explicație scurtă în română sub denumirea comercială (ex. „Peeling bifazic revitalizant”)
  subtitle?: string;
  price: string;
  duration?: string;
  description?: string;
  // Mențiune discretă sub descriere (ex. de ce variază prețul, eligibilitate)
  note?: string;
}

// Caută un tratament (sau un grup de tratamente) după denumire, ca să afișăm prețul lui în altă secțiune.
// Pentru un grup (ex. „Biorevitalizare Personalizată”) prețul e intervalul dintre cel mai mic și cel mai mare preț.
export function findTreatment(page: string, name: string): { price?: string; subtitle?: string } | null {
  const data = pricesData[page];
  if (!data) return null;
  const all = [...(data.single ?? []), ...(data.packages ?? []).flatMap(p => p.items)];
  const item = all.find(i => i.name === name);
  if (item) return { price: item.price, subtitle: item.subtitle };
  const pkg = data.packages?.find(p => p.name === name);
  if (pkg) {
    const nums = pkg.items.map(i => Number(i.price.replace(/\./g, '').match(/\d+/)?.[0])).filter(n => !Number.isNaN(n));
    if (nums.length === 0) return {};
    const min = Math.min(...nums), max = Math.max(...nums);
    return { price: min === max ? `${min} lei` : `${min}–${max} lei` };
  }
  return null;
}

// Ancora unui tratament în pagină (ex. „IPL Acne Therapy” → „ipl-acne-therapy”), folosită de linkurile din categorii.
export function treatmentAnchor(name: string) {
  return name
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export interface PricePackage {
  name: string;
  description?: string;
  duration?: string;
  discount?: string;
  items: PriceItem[];
}

export const services: Service[] = [
  {
    id: 'tratamente-faciale',
    title: 'Tratamente Faciale',
    subtitle: 'Tratamente avansate pentru tenul tău',
    description: 'Tratamente personalizate care combină tehnologii de ultimă generație cu ingrediente premium, pentru o piele mai sănătoasă și rezultate care se construiesc în timp.',
    benefits: ['Hidratare profundă', 'Reducerea imperfecțiunilor', 'Stimularea colagenului', 'Efect de luminozitate'],
    slug: 'tratamente-faciale',
    image: '/images/servicii/protocoale-faciale.jpg',
    heroVideo: '/videos/protocoale-faciale.mp4',
    heroVideoPoster: '/images/servicii/protocoale-faciale-poster.jpg',
  },
  {
    id: 'epilare-definitiva',
    title: 'Epilare Definitivă',
    subtitle: 'Diodă Laser cu 4 lungimi de undă',
    description: 'Tehnologie Diodă Laser cu 4 lungimi de undă, cu parametri adaptați tipului de piele și firului de păr. Reducere progresivă a pilozității, cu disconfort minim.',
    benefits: ['Diodă Laser cu 4 lungimi de undă', 'Parametri adaptați tipului de piele', 'Reducere progresivă a pilozității', 'Tratament personalizat'],
    slug: 'epilare-definitiva',
    image: '/images/servicii/epilare-definitiva.jpg',
    heroVideo: '/videos/epilare-definitiva.mp4',
    heroVideoPoster: '/images/servicii/epilare-definitiva-poster.jpg',
  },
  {
    id: 'remodelare-corporala',
    title: 'Remodelare Corporală',
    subtitle: 'LipoShape Pro – remodelare personalizată',
    description: 'Sistem avansat prin ultrasunet, cavitație, vacuum și radiofrecvență care acționează asupra țesutului adipos și calității pielii.',
    benefits: ['Reducerea grăsimii localizate', 'Diminuarea celulitei', 'Piele mai fermă', 'Îmbunătățirea conturului corporal'],
    slug: 'remodelare-corporala',
    image: '/images/servicii/remodelare-corporala.webp',
    heroVideo: '/videos/remodelare-corporala.mp4',
    heroVideoPoster: '/images/servicii/remodelare-corporala-poster.jpg',
  },
  {
    id: 'electrostimulare',
    title: 'Electrostimulare Musculară',
    subtitle: 'Tonifiere și definire profundă',
    description: 'Tehnologie avansată care activează musculatura prin contracții profunde, ca o completare a antrenamentului și a unui stil de viață activ.',
    benefits: ['Tonifiere și definire musculară', 'Reducerea flacidității', 'Recuperare post-partum', 'Îmbunătățirea circulației'],
    slug: 'electrostimulare',
    image: '/images/servicii/electrostimulare2.jpg',
    heroVideo: '/videos/electrostimulare.mp4',
    heroVideoPoster: '/images/servicii/electrostimulare-poster.jpg',
  },
  {
    id: 'plasma-fusion',
    title: 'Plasma Fusion',
    subtitle: 'Lifting fără bisturiu',
    description: 'Tehnologie non-invazivă cu plasmă pentru lifting, îndepărtarea imperfecțiunilor și regenerarea pielii, cu rezultate care se mențin în timp, în funcție de îngrijire.',
    benefits: ['Lifting pleoape și față', 'Ameliorarea aspectului vergeturilor', 'Ameliorarea aspectului cicatricilor', 'Rezultate care se mențin în timp'],
    slug: 'plasma-fusion',
    image: '/images/servicii/plasma-fusion2.jpg',
    heroVideo: '/videos/plasma-fusion.mp4',
    heroVideoPoster: '/images/servicii/plasma-fusion-poster.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'ipl',
    title: 'IPL',
    subtitle: 'Lumină pulsată pentru un ten uniform',
    description: 'Tehnologie avansată pentru uniformizarea pielii, reducerea petelor, roșeții și acneei, cu efect de rejuvenare și stimulare a colagenului.',
    benefits: ['Reducerea petelor pigmentare', 'Diminuarea roșeții și a cuperozei', 'Stimularea colagenului', 'Aplicabil pe față, gât, decolteu, mâini'],
    slug: 'ipl',
    image: '/images/servicii/ipl3.jpg',
    heroVideo: '/videos/ipl.mp4',
    heroVideoPoster: '/images/servicii/ipl-poster.jpg',
  },
  {
    id: 'laser-yag',
    title: 'Laser Nd:YAG',
    subtitle: 'Precizie și abordare țintită',
    description: 'Tratamente laser avansate pentru rejuvenare, acnee, pigmentare și ștergere tatuaje. Abordare țintită, cu timp de recuperare redus.',
    benefits: ['Carbon Laser Hollywood Peel', 'Tratament complementar pentru acnee', 'Estompare pete pigmentare', 'Ștergere tatuaje progresivă'],
    slug: 'laser-yag',
    image: '/images/servicii/laser-yag2.jpg',
    heroVideo: '/videos/laser-yag.mp4',
    heroVideoPoster: '/images/servicii/laser-yag-poster.jpg',
  },
  {
    id: 'recuperare-terapie',
    title: 'Recuperare & Terapie Corporală',
    subtitle: 'Recuperare profundă prin tehnologii avansate',
    description: 'Combinație unică între Terapia Tecar cu frecvență de 448 kHz și Masajul Terapeutic cu Vibrații G5 — un tratament complet pentru recuperare, relaxare musculară și remodelare corporală.',
    benefits: ['Recuperare musculară profundă', 'Ameliorarea disconfortului muscular', 'Stimularea circulației și limfei', 'Tonifiere și remodelare corporală'],
    slug: 'recuperare-terapie',
    image: '/images/servicii/tecar.jpg',
    heroVideo: '/videos/recuperare-terapie.mp4',
    heroVideoPoster: '/images/servicii/recuperare-terapie-poster.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'skin-analyzer',
    title: 'Skin Analyzer',
    subtitle: 'Pielea ta spune mai mult decât vezi în oglindă',
    description: 'Tehnologie avansată pentru evaluarea pielii — analiză facială precisă care identifică nevoile reale ale pielii tale și stă la baza unui plan personalizat de îngrijire și tratamente.',
    benefits: ['Evaluare facială precisă și obiectivă', 'Identificarea nevoilor reale ale pielii', 'Plan personalizat de tratamente', 'Mai puține presupuneri, mai multă precizie'],
    slug: 'skin-analyzer',
    image: '/images/Skin Analyzer.jpeg',
    heroVideo: '/videos/skin-analyzer.mp4',
    heroVideoPoster: '/images/servicii/skin-analyzer-poster.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'mentorat-cursuri',
    title: 'Mentorat & Cursuri',
    subtitle: 'Formare profesională pentru cosmeticieni',
    description: 'Program intensiv de 6 săptămâni dedicat cosmeticienilor cu diplomă care vor să lucreze corect, sigur și argumentat în cabinet. Înveți să înțelegi pielea în profunzime și să construiești protocoale personalizate pe modele reale.',
    benefits: ['Analiză și anamneză reală a pielii', 'Protocoale personalizate per client', 'Lucru pe modele reale cu afecțiuni diferite', 'Aparatură de ultimă generație'],
    slug: 'mentorat-cursuri',
    image: '/images/servicii/mentorat.jpg',
    imagePosition: 'object-[center_20%]',
  },
];

export const pricesData: Record<string, { singleTitle?: string; durationNote?: string; single?: PriceItem[]; packages?: PricePackage[] }> = {
  'tratamente-faciale': {
    singleTitle: 'Tratamente pentru față',
    durationNote: 'Durata tratamentului poate varia în funcție de tratamentul personalizat și de nevoile pielii.',
    single: [
      { name: 'Skin Reset Hydration', subtitle: 'Hidratare și echilibrare cutanată', price: '420 lei', duration: '50–70 min', description: 'O hidratare profundă care resetează echilibrul natural al pielii. Tratamentul restabilește nivelul optim de umiditate, lăsând tenul luminos, catifelat și revitalizat.' },
      { name: 'Acne Control Treatment', subtitle: 'Tratament personalizat pentru ten acneic', price: '390–480 lei', duration: '50–70 min', description: 'Tratament profesional dedicat tenului acneic, adaptat factorilor care favorizează apariția imperfecțiunilor. Contribuie la reducerea inflamației, purifică porii și ajută la echilibrarea secreției de sebum, pentru un ten mai curat și mai echilibrat.', note: 'Prețul variază în funcție de severitatea manifestărilor acneice, complexitatea și intensitatea tratamentului și produsele profesionale necesare. Prețul final se stabilește în urma evaluării pielii, înainte de începerea tratamentului.' },
      { name: 'Skin Tone Balance', subtitle: 'Uniformizarea tonului cutanat', price: '420 lei', duration: '50–70 min', description: 'Tratament specializat pentru uniformizarea tonului pielii. Estompează petele pigmentare, hiperpigmentația și discromatozele, redând feței un aspect uniform și natural strălucitor.' },
      { name: 'Peeling Regenerativ Personalizat', price: '480 lei', duration: '50–70 min', description: 'Tratament cu peelinguri profesionale, selectate în funcție de particularitățile și nevoile pielii, pentru regenerare cutanată, uniformizarea texturii, ameliorarea petelor pigmentare și îmbunătățirea luminozității.' },
      { name: 'Carboxy Revital Therapy', subtitle: 'Revitalizare cutanată', price: '480 lei', duration: '50–70 min', description: 'Tratament neinvaziv cu CO₂, dedicat tenului tern, obosit sau deshidratat. Pielea capătă un aspect revitalizat, luminos și elastic, într-o procedură confortabilă, fără ace.' },
      { name: 'Facial Glow Ritual', subtitle: 'Hidratare și luminozitate', price: '350 lei', duration: '50–70 min', description: 'Un ritual de înfrumusețare complet care iluminează și revitalizează tenul obosit. Pielea capătă un aspect luminos, catifelat și plin de viață — o alegere potrivită înainte de un eveniment special.' },
      { name: 'Advanced Microneedling', subtitle: 'Stimularea regenerării cutanate', price: '660 lei', duration: '50–70 min', description: 'Tehnica micro-needling de ultimă generație stimulează producția naturală de colagen și elastină. Contribuie la ameliorarea aspectului liniilor fine, al cicatricilor acneice și al laxității cutanate, pentru o piele mai fermă și mai netedă.' },
      { name: 'Microneedling Față + Gât', price: '750 lei', duration: '50–70 min', description: 'Microneedling profesional cu substanțe active selectate în funcție de necesitățile tenului. Pentru revitalizare, îmbunătățirea texturii, fermității și calității generale a pielii.' },
      { name: 'BioRePeel Face Therapy', subtitle: 'Peeling bifazic revitalizant', price: '480 lei', duration: '50–70 min', description: 'Tratament profesional cu peelingul bifazic BioRePeelCl3, care combină exfolierea cu revitalizarea pielii, pentru îmbunătățirea texturii, luminozității și aspectului general al tenului.' },
      { name: 'Dermaplaning Premium', subtitle: 'Exfoliere și rafinarea texturii', price: '660 lei', duration: '50–70 min', description: 'Ritual complet pentru o piele fină, luminoasă și vizibil mai uniformă. Combină curățarea și pregătirea pielii, HydraFacial, dermaplaning pentru îndepărtarea delicată a celulelor cornoase și a pufului facial, urmat de BioRePeel pentru revitalizare și îmbunătățirea texturii. Rezultat: piele netedă, luminoasă, cu textură rafinată și efect de „glass skin".' },
      { name: 'Spongilla Fusion', subtitle: 'Bio-microneedling regenerativ', price: '460 lei', duration: '50–70 min', description: 'Tratament cu spicule naturale, recomandat pentru ten normal, ten cu tendință acneică, pori dilatați, textură neuniformă și hiperpigmentări postinflamatorii, în funcție de starea pielii.' },
      { name: 'Spongilla Fusion Duo', subtitle: 'Bio-microneedling pentru piele sensibilă', price: '460 lei', duration: '50–70 min', description: 'Tratament cu spicule naturale, într-o formulă mai delicată, adaptată pielii cu sensibilitate crescută, pentru regenerare, revitalizare și îmbunătățirea texturii cutanate.', note: 'Eligibilitatea se stabilește în urma evaluării pielii.' },
    ],
    packages: [
      {
        name: 'Bioline Jatò',
        items: [
          { name: 'SUPREME C3 | Regenerare & Longevitate Cutanată', subtitle: 'Tratament antioxidant premium', price: '650 lei', duration: '50–70 min', description: 'Tratament profesional cu vitamina C și antioxidanți avansați, pentru protecție împotriva stresului oxidativ, îmbunătățirea fermității, uniformizarea și revitalizarea pielii.' },
          { name: 'LIFTING CODE | Fermitate & Redefinirea Conturului Facial', subtitle: 'Tratament premium cu efect de lifting', price: '650 lei', duration: '50–70 min', description: 'Tratament profesional cu acțiune de lifting și redensificare, destinat îmbunătățirii fermității și elasticității pielii, diminuării aspectului ridurilor și redefinirii vizuale a conturului facial.' },
          { name: 'VITA+ & ENERGY | Nutriție & Revitalizare', subtitle: 'Tratament vitaminizant și energizant', price: '560 lei', duration: '50–70 min', description: 'Tratament profesional personalizat pentru pielea uscată, ternă sau devitalizată, cu acțiune nutritivă, revitalizantă și antioxidantă, pentru redarea confortului, elasticității și luminozității pielii.' },
          { name: 'DERMO COSMETICS | Calmarea & Echilibrarea Pielii', subtitle: 'Tratament dermocosmetic personalizat', price: '560 lei', duration: '50–70 min', description: 'Tratament profesional adaptat pielii sensibile, reactive sau cu imperfecțiuni, pentru calmare, echilibrare, purificare și susținerea barierei cutanate.' },
          { name: 'DERMO COSMETICS | Wrinkle Correction', subtitle: 'Tratament dermocosmetic anti-aging', price: '560 lei', duration: '50–70 min', description: 'Tratament profesional destinat diminuării aspectului ridurilor, îmbunătățirii texturii și susținerii procesului de reînnoire cutanată.' },
        ],
      },
      {
        name: 'Biorevitalizare Personalizată',
        duration: '50–70 min',
        description: 'Cocktail biorevitalizant ales în funcție de nevoile pielii. Fiole profesionale cu ingrediente active selectate pentru hidratare, revitalizare, elasticitate, luminozitate și îmbunătățirea calității pielii.',
        items: [
          { name: 'Ochi', price: '390 lei' },
          { name: 'Gât', price: '460 lei' },
          { name: 'Full Face + Gât', price: '1250 lei' },
        ],
      },
      {
        name: 'Biorevitalizare | Exozomi + Polinucleotide',
        duration: '50–70 min',
        description: 'Tratament cu exozomi și polinucleotide, orientat spre regenerare, hidratare, elasticitate și îmbunătățirea texturii și calității pielii.',
        items: [
          { name: 'Ochi', price: '460 lei' },
          { name: 'Gât', price: '550 lei' },
          { name: 'Full Face + Gât', price: '1500 lei' },
        ],
      },
      {
        name: 'Tratamente pentru mâini, corp și scalp',
        items: [
          { name: 'Biorevitalizare Mâini', price: '650 lei', duration: '50–70 min', description: 'Peeling profesional + MicronJet cu substanțe active personalizate în funcție de necesitățile pielii. Pentru revitalizare, hidratare, luminozitate și îmbunătățirea texturii și calității pielii mâinilor.' },
          { name: 'Luxury Hands Ritual', subtitle: 'Tratament intensiv pentru pielea mâinilor', price: '450 lei', duration: '50–70 min', description: 'Tratament intensiv dedicat pielii delicate a mâinilor, ce combină peelingul profesional cu hidratarea și revitalizarea cutanată. Îmbunătățește textura pielii, contribuie la uniformizarea pigmentării și redă mâinilor un aspect luminos, catifelat și îngrijit.' },
          { name: 'Back Deep Clean Treatment', subtitle: 'Curățare profundă a pielii spatelui', price: '600–840 lei', duration: '50–70 min', description: 'Curățare profundă specializată pentru zona spatelui, predispusă la pori dilatați, puncte negre și erupții. Tratamentul purifică în profunzime, reglează sebumul și lasă pielea curată, netedă și oxigenată.', note: 'Prețul variază în funcție de suprafața tratată, gradul de încărcare a pielii, extinderea imperfecțiunilor acneice, complexitatea tratamentului și produsele profesionale utilizate. Prețul final se stabilește în urma evaluării pielii, înainte de începerea tratamentului.' },
          { name: 'Body Microneedling + BioRePeel', subtitle: 'Microneedling și peeling pentru piele corporală', price: '800 lei', duration: '50–70 min', description: 'Combinație între micro-needling și peeling bio-activ pentru corp. Stimulează regenerarea celulară și contribuie la ameliorarea aspectului vergeturilor, cicatricilor și texturii neuniforme, pentru o piele mai fermă și mai netedă.' },
          { name: 'Hair Density Treatment', subtitle: 'Tratament pentru scalp și densitatea părului', price: '420 lei', duration: '50–70 min', description: 'Tratament avansat pentru stimularea scalpului și susținerea creșterii firului de păr. Activează foliculii piloși, îmbunătățește microcirculația scalpului și redă densitate și vitalitate părului.' },
        ],
      },
    ],
  },
  'epilare-definitiva': {
    packages: [
      {
        name: 'Femei',
        items: [
          { name: 'Față', price: '150 lei' },
          { name: 'Mustață', price: '45 lei' },
          { name: 'Bărbie', price: '65 lei' },
          { name: 'Axilă', price: '130 lei' },
          { name: 'Inghinal parțial', price: '130 lei' },
          { name: 'Inghinal complet', price: '170 lei' },
          { name: 'Fese', price: '80 lei' },
          { name: 'Picioare scurt', price: '250 lei' },
          { name: 'Picioare lung', price: '350 lei' },
          { name: 'Spate / Piept', price: '160 lei' },
          { name: 'Abdomen / Lombar', price: '125 lei' },
          { name: 'Brațe', price: '170 lei' },
          { name: 'Full Body', price: '650 lei' },
        ],
      },
      {
        name: 'Bărbați',
        items: [
          { name: 'Axilă', price: '150 lei' },
          { name: 'Picioare scurt', price: '300 lei' },
          { name: 'Picioare lung', price: '450 lei' },
          { name: 'Spate / Piept', price: '200 lei' },
          { name: 'Abdomen / Lombar', price: '200 lei' },
          { name: 'Brațe', price: '250 lei' },
          { name: 'Full Body', price: '800 lei' },
        ],
      },
    ],
  },
  'remodelare-corporala': {
    single: [
      { name: 'Față / Flancuri', price: '150 lei', duration: '20 min' },
      { name: 'Fese / Spate', price: '200 lei', duration: '20 min' },
      { name: 'Abdomen', price: '250 lei', duration: '30 min' },
      { name: 'Picioare', price: '400 lei', duration: '60 min' },
      { name: 'Full Body', price: '1150 lei', duration: '90 min' },
    ],
    packages: [
      {
        name: '6 ședințe',
        discount: '25% discount',
        items: [
          { name: 'Față / Flancuri', price: '675 lei' },
          { name: 'Fese / Spate', price: '900 lei' },
          { name: 'Abdomen', price: '1125 lei' },
          { name: 'Picioare', price: '1800 lei' },
          { name: 'Full Body', price: '5175 lei' },
        ],
      },
      {
        name: '12 ședințe',
        discount: '50% discount',
        items: [
          { name: 'Față / Flancuri', price: '900 lei' },
          { name: 'Fese / Spate', price: '1200 lei' },
          { name: 'Abdomen', price: '1500 lei' },
          { name: 'Picioare', price: '2400 lei' },
          { name: 'Full Body', price: '6900 lei' },
        ],
      },
    ],
  },
  'electrostimulare': {
    single: [
      { name: '1 ședință', price: '250 lei' },
    ],
    packages: [
      {
        name: 'Pachet 6 ședințe',
        items: [{ name: 'Total', price: '1200 lei' }, { name: 'Per ședință', price: '200 lei' }],
      },
      {
        name: 'Pachet 12 ședințe',
        items: [{ name: 'Total', price: '2040 lei' }, { name: 'Per ședință', price: '170 lei' }],
      },
      {
        name: 'Pachet 15 ședințe',
        items: [{ name: 'Total', price: '2250 lei' }, { name: 'Per ședință', price: '150 lei' }],
      },
    ],
  },
  'plasma-fusion': {
    single: [
      { name: 'Ridicare pleoape', price: '500–700 lei' },
      { name: 'Riduri zona ochilor', price: '500–700 lei' },
      { name: 'Pungi sub ochi', price: '500–700 lei' },
      { name: 'Full Face', price: '800–1000 lei' },
      { name: 'Riduri frunte', price: '500 lei' },
      { name: 'Gât și decolteu', price: '600 lei' },
      { name: 'Piele flască abdomen', price: '600 lei' },
      { name: 'Vergeturi abdomen', price: '600–800 lei' },
      { name: 'Vergeturi coapse', price: '500–800 lei' },
      { name: 'Vergeturi picioare', price: '500–800 lei' },
      { name: 'Celulită', price: '400 lei' },
      { name: 'Cicatrici acnee', price: '400–600 lei' },
      { name: 'Pete pigmentare', price: '300–500 lei' },
      { name: 'Lifting coate / genunchi / mâini', price: '200–400 lei' },
      { name: 'Alopecie', price: '300–500 lei' },
      { name: 'Acnee', price: '400–600 lei' },
    ],
  },
  'ipl': {
    single: [
      { name: 'IPL Skin Rejuvenation', subtitle: 'Fotorejuvenare cu lumină pulsată', price: '480 lei' },
      { name: 'IPL Pigment Correction', subtitle: 'Estomparea petelor solare superficiale', price: '480–520 lei' },
      { name: 'IPL Vascular Therapy', subtitle: 'Diminuarea roșeții și a cuperozei', price: '480–550 lei' },
      { name: 'IPL Rosacea Control', subtitle: 'Ameliorarea roșeții asociate rozaceei', price: '480–550 lei' },
      { name: 'IPL Acne Therapy', subtitle: 'Tratament complementar pentru ten acneic', price: '420–480 lei' },
      { name: 'IPL Skin Tone & Texture', subtitle: 'Uniformizarea tonului și a texturii', price: '480 lei' },
    ],
  },
  'laser-yag': {
    single: [
      { name: 'Carbon Laser Detox (Hollywood Peel)', subtitle: 'Tratament facial cu laser și carbon', price: '420 lei' },
      { name: 'Laser Acne Therapy', subtitle: 'Tratament complementar pentru ten acneic', price: '420–480 lei' },
      { name: 'Laser Skin Rejuvenation', subtitle: 'Rejuvenare și rafinarea texturii', price: '480 lei' },
      { name: 'Pigment Removal Laser', subtitle: 'Corectarea anumitor tipuri de pigmentare', price: '480–550 lei' },
      { name: 'Tattoo Removal', subtitle: 'Îndepărtarea progresivă a tatuajelor', price: 'de la 200 lei / zonă' },
    ],
  },
  'skin-analyzer': {
    single: [
      {
        name: 'Analiză Facială Profesională | Skin Analyzer',
        price: '200 lei',
        description: 'O evaluare detaliată a pielii, realizată cu Skin Analyzer, pentru a înțelege mai bine nevoile tenului și pentru a putea construi un plan de îngrijire și tratament personalizat.',
      },
      {
        name: 'Inclus gratuit la orice tratament facial',
        price: '—',
        description: 'În cazul în care alegi să continui cu un tratament facial, analiza și consultația sunt incluse în acesta, fără cost suplimentar.',
      },
    ],
  },
  'mentorat-cursuri': {
    single: [
      { name: 'Mentorat Profesional – 6 săptămâni', price: 'La cerere', description: 'Program intensiv complet: anatomia pielii, anamneză reală, protocoale personalizate, lucru pe modele reale, aparatură avansată și construirea imaginii profesionale online.' },
    ],
  },
  'recuperare-terapie': {
    single: [
      { name: 'Terapie Tecar – Ședință unică', price: '250 lei', duration: '45 min' },
      { name: 'Masaj G5 – Ședință unică', price: '150 lei', duration: '30 min' },
      { name: 'Tratament combinat Tecar + G5', price: '350 lei', duration: '60 min' },
    ],
    packages: [
      {
        name: 'Pachet Tecar 6 ședințe',
        discount: '15% reducere',
        items: [
          { name: 'Total pachet', price: '1275 lei' },
          { name: 'Per ședință', price: '212 lei' },
        ],
      },
      {
        name: 'Pachet G5 6 ședințe',
        discount: '15% reducere',
        items: [
          { name: 'Total pachet', price: '765 lei' },
          { name: 'Per ședință', price: '127 lei' },
        ],
      },
    ],
  },
};
