// Pagina „Mentorat Personalizat 1:1” (decembrie 2026) — sursa unică pentru texte, formular și admin.
// Textele sunt cele trimise de Roxana; nu se adaugă testimoniale, rezultate sau promisiuni.

export const MENTORAT_PATH = '/mentorat-cosmetica-business-marketing';
export const MENTORAT_URL = `https://www.roxanaicaaesthetic.com${MENTORAT_PATH}`;

export const MENTORAT_WHATSAPP_URL =
  'https://wa.me/40771569093?text=' +
  encodeURIComponent('Bună, Roxana! Aș dori mai multe detalii despre Mentoratul Personalizat 1:1.');

export type DirectionIcon = 'educatie' | 'business' | 'marketing' | 'dezvoltare';

export const DIRECTIONS: { icon: DirectionIcon; title: string; subtitle: string; items: string[]; closing: string }[] = [
  {
    icon: 'educatie',
    title: 'Educație & Expertiză Profesională',
    subtitle: 'Gândește ca un cosmetolog.',
    items: [
      'Biologia și fiziologia pielii',
      'Chimia ingredientelor active și a peelingurilor',
      'Acnee, rozacee, melasmă și hiperpigmentare',
      'Mecanismele îmbătrânirii cutanate',
      'Evaluarea pielii și construirea protocoalelor personalizate',
      'Tehnologii estetice și practică pe modele',
      'Monitorizarea evoluției și comunicarea cu clienta',
    ],
    closing: 'Dezvoltăm gândirea cosmetologică, autonomia profesională și încrederea în propriile decizii.',
  },
  {
    icon: 'business',
    title: 'Business & Strategie',
    subtitle: 'Construiește ca un antreprenor.',
    items: [
      'Audit și strategie de business',
      'Identificarea clientei ideale',
      'Nișă și micronișă',
      'Poziționare și diferențiere',
      'Structurarea serviciilor',
      'Strategie de preț',
      'Costuri și profitabilitate',
      'Indicatori de performanță',
      'Fidelizarea clientelor',
      'Organizarea și eficientizarea activității',
    ],
    closing: 'Învață să îți conduci businessul, nu doar să lucrezi în el.',
  },
  {
    icon: 'marketing',
    title: 'Marketing & Vizibilitate',
    subtitle: 'Transformă cunoașterea în autoritate profesională.',
    items: [
      'Identitate și brand personal',
      'Audit și optimizare Instagram',
      'Strategie de comunicare și conținut',
      'Reels, Stories și postări educaționale',
      'Sprijin practic în dezvoltarea website-ului',
      'Vizibilitate și prezență digitală',
      'Atragerea clientelor potrivite',
      'Comunicarea valorii serviciilor tale',
    ],
    closing: 'Nu discutăm doar despre marketing. Lucrăm concret la imaginea, comunicarea și expunerea businessului tău.',
  },
  {
    icon: 'dezvoltare',
    title: 'Dezvoltare Antreprenorială',
    subtitle: 'Evoluează odată cu businessul tău.',
    items: [
      'Mentalitate antreprenorială',
      'Încredere în propria valoare',
      'Asumarea deciziilor profesionale',
      'Stabilirea obiectivelor',
      'Disciplină și consecvență',
      'Gestionarea timpului',
      'Viziune și dezvoltare pe termen lung',
    ],
    closing: 'Businessul tău evoluează odată cu tine.',
  },
];

export const PILLARS = [
  'Mentorat individual 1:1',
  'Materiale educaționale și practică',
  'Strategie personalizată de business',
  'Sprijin în marketing și dezvoltare digitală',
];

export const FAQ: { q: string; a: string }[] = [
  { q: 'Pot participa dacă sunt la început de drum în cosmetică?', a: 'Da. Mentoratul este adaptat nivelului tău de pregătire. Construim o bază profesională solidă și o direcție de business potrivită etapei în care te afli.' },
  { q: 'Am deja experiență în cosmetică. Ce îmi poate aduce acest mentorat?', a: 'Aprofundarea cunoștințelor, optimizarea protocoalelor, repoziționarea serviciilor, dezvoltarea strategiei de business și creșterea vizibilității profesionale.' },
  { q: 'Trebuie să am deja propriul salon?', a: 'Nu. Putem lucra atât la dezvoltarea unui business existent, cât și la strategia de lansare a unei activități noi.' },
  { q: 'Ce diferențiază mentoratul de un curs obișnuit?', a: 'Lucrăm individual, timp de trei luni, atât la dezvoltarea ta profesională, cât și la businessul tău. Accentul este pus pe aplicarea informațiilor, nu doar pe acumularea lor.' },
  { q: 'Mă vei ajuta concret cu Instagram și website-ul?', a: 'Da. Analizăm prezența ta digitală și lucrăm la poziționare, structură, comunicare, conținut și direcția website-ului, în funcție de nevoile businessului tău.' },
  { q: 'Nu mă pricep la marketing sau social media. Este o problemă?', a: 'Nu. Construim strategia pornind de la nivelul tău actual, astfel încât să înțelegi și să poți aplica independent principiile de marketing.' },
  { q: 'Vom discuta despre prețurile serviciilor mele?', a: 'Da. Analizăm costurile, valoarea serviciilor, poziționarea și profitabilitatea, pentru a construi o strategie de preț argumentată.' },
  { q: 'Mentoratul include și practică?', a: 'Da. Componenta practică este adaptată nivelului de pregătire, obiectivelor profesionale și competențelor cursantei.' },
  { q: 'Voi primi materiale de studiu?', a: 'Da. Programul include materiale educaționale, fișe de lucru, studii de caz și exerciții aplicate.' },
  { q: 'Toate cursantele urmează aceeași programă?', a: 'Nu. Începem cu o evaluare individuală și stabilim prioritățile în funcție de experiență, obiective și nevoile de dezvoltare.' },
  { q: 'Care este investiția în programul de mentorat?', a: 'Detaliile privind investiția, organizarea și componentele programului sunt prezentate în cadrul unei discuții individuale.' },
  { q: 'Cum mă pot înscrie?', a: 'Primul pas este o conversație personală în care discutăm despre parcursul tău, obiectivele tale și compatibilitatea cu programul.' },
];

// ─── Formular de interes ────────────────────────────────────────────────────
export const ETAPE = [
  'Sunt la început de drum.',
  'Am terminat un curs de cosmetică, dar nu am început să practic.',
  'Lucrez deja în domeniul cosmeticii.',
  'Am propriul salon sau cabinet.',
  'Îmi doresc să lansez propriul business.',
];

export const DIRECTII_FORMULAR = [
  'Cunoștințe profesionale',
  'Practică și protocoale',
  'Business și strategie',
  'Marketing și social media',
  'Website și vizibilitate',
  'Poziționare și strategie de preț',
  'Toate cele de mai sus',
];

// ─── Admin ──────────────────────────────────────────────────────────────────
export const LEAD_STATUSES = [
  'Nou',
  'Contactat',
  'Discuție programată',
  'Discuție finalizată',
  'Interesată',
  'Înscrisă',
  'Follow-up',
  'Închis',
];

// Evenimente anonime (fără cookie-uri, fără date personale) pentru statisticile din admin
export const TRACK_EVENTS = ['page_view', 'form_open', 'whatsapp_click'] as const;
export type TrackEvent = (typeof TRACK_EVENTS)[number];
