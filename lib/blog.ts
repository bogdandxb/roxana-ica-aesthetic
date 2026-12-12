export type Category =
  | 'Problemele pielii'
  | 'Tratamente & Tehnologii'
  | 'Skin Science'
  | 'Slow Aging'
  | 'Epilare Definitivă'
  | 'Body & Wellness';

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: Category;
  date: string; // YYYY-MM-DD
  image: string; // path din /public/blog/
  imageAlt: string;
  excerpt: string; // scurtă introducere, ~2 propoziții
  readingTime: number; // minute
  relatedSlugs?: string[]; // slug-uri articole înrudite
  relatedServices?: string[]; // slug-uri servicii (din lib/services.ts)
  content: string; // HTML sau text simplu cu paragrafe
}

export const CATEGORIES: Category[] = [
  'Problemele pielii',
  'Tratamente & Tehnologii',
  'Skin Science',
  'Slow Aging',
  'Epilare Definitivă',
  'Body & Wellness',
];

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  'Problemele pielii': 'Acnee, rozacee, melasmă, hiperpigmentare și alte dezechilibre — explicate simplu.',
  'Tratamente & Tehnologii': 'Microneedling, peelinguri, IPL, laser și toate procedurile estetice moderne.',
  'Skin Science': 'Cum funcționează pielea ta — biologie, ingrediente active și mecanisme cutanate.',
  'Slow Aging': 'Prevenție, stimulare de colagen, SPF și strategii pentru o piele sănătoasă pe termen lung.',
  'Epilare Definitivă': 'Tot ce trebuie să știi despre laserul diodă, cicluri, rezultate și mituri.',
  'Body & Wellness': 'Remodelare corporală, celulită, drenaj limfatic și îngrijirea pielii corpului.',
};

export const CATEGORY_SLUGS: Record<Category, string> = {
  'Problemele pielii': 'problemele-pielii',
  'Tratamente & Tehnologii': 'tratamente-tehnologii',
  'Skin Science': 'skin-science',
  'Slow Aging': 'slow-aging',
  'Epilare Definitivă': 'epilare-definitiva',
  'Body & Wellness': 'body-wellness',
};

export const CATEGORY_FROM_SLUG: Record<string, Category> = Object.fromEntries(
  Object.entries(CATEGORY_SLUGS).map(([cat, slug]) => [slug, cat as Category])
);

// ─── ARTICOLE ────────────────────────────────────────────────────────────────
// Pentru a adăuga un articol nou: copiază un obiect de mai jos, schimbă câmpurile și adaugă-l în array.
// Articolul va apărea automat în blog și în categoria corespunzătoare.

export const articles: Article[] = [
  {
    slug: 'ce-este-bariera-cutanata',
    title: 'Ce este bariera cutanată și de ce contează mai mult decât crezi',
    seoTitle: 'Bariera cutanată — ce este și cum o protejezi | Roxana Ica Aesthetic',
    metaDescription: 'Bariera cutanată este prima linie de apărare a pielii tale. Află cum funcționează, ce o afectează și cum o refaci pentru o piele sănătoasă.',
    category: 'Skin Science',
    date: '2026-09-08',
    image: '/blog/bariera-cutanata.png',
    imageAlt: 'Bariera cutanată văzută la microscop — structura pielii și agresorii externi',
    excerpt: 'Bariera cutanată este mai mult decât un strat superficial — este sistemul de protecție al întregii tale piele. Când e afectată, apar sensibilitate, roșeață, deshidratare și reacții neașteptate.',
    readingTime: 5,
    relatedServices: ['tratamente-faciale', 'skin-analyzer'],
    content: `
<p>Dacă pielea ta reacționează la aproape orice — la schimbări de temperatură, la produse noi, la stres — cel mai probabil bariera cutanată este compromisă.</p>

<h2>Ce este bariera cutanată?</h2>
<p>Bariera cutanată (sau bariera epidermică) este stratul exterior al pielii — stratum corneum — format din celule moarte (corneocite) legate între ele prin lipide: ceramide, acizi grași și colesterol. Funcția ei principală este dublă: menține hidratarea în interior și ține agresorii externi în afară.</p>

<h2>Ce o afectează?</h2>
<p>Supraexfolierea este una dintre cele mai frecvente cauze. Folosirea excesivă a acizilor, a scrub-urilor sau a retinolului în doze prea mari poate eroda stratul lipidic. Alți factori: detergeni agresivi, apă prea caldă, vânt, poluare, stres cronic și somn insuficient.</p>

<h2>Cum știi că bariera ta e afectată?</h2>
<p>Semne clare: senzație de înțepătură după aplicarea oricărui produs, roșeață persistentă, piele care se simte strânsă imediat după curățare, descuamare fără că pielea să fie uscată în mod obișnuit.</p>

<h2>Cum o refaci?</h2>
<p>Primul pas: simplificați rutina. Renunță temporar la activi agresivi. Concentrează-te pe curățare blândă, hidratare cu ceramide și protecție solară zilnică. În cabinet, tratamentele de refacere a barierei — cu factori de creștere, exozomi sau seruri cu ceramide — pot accelera procesul semnificativ.</p>

<p>Bariera cutanată nu se reface peste noapte, dar cu răbdare și alegeri corecte, pielea revine la echilibru.</p>
    `.trim(),
  },
  {
    slug: 'acnee-cauze-si-tratament',
    title: 'Acneea la adulți — de ce apare și cum o abordezi corect',
    seoTitle: 'Acnee la adulți — cauze și tratamente eficiente | Roxana Ica Aesthetic Brașov',
    metaDescription: 'Acneea la adulți are cauze diferite față de cea din adolescență. Află ce o declanșează și ce tratamente profesionale funcționează cu adevărat.',
    category: 'Problemele pielii',
    date: '2026-09-08',
    image: '/blog/acnee-adulti.jpg',
    imageAlt: 'Piele înainte și după tratament pentru acnee la adulți',
    excerpt: 'Acneea la adulți nu este același lucru cu acneea din adolescență. Cauzele sunt diferite, abordarea este diferită și, cel mai important, există soluții reale.',
    readingTime: 6,
    relatedServices: ['tratamente-faciale', 'skin-analyzer'],
    content: `
<p>Multe femei ajung în cabinet cu acnee la 30, 35 sau chiar 40 de ani, surprinse că o problemă „a adolescenței" le urmărește în continuare. Realitatea este că acneea adultă are mecanisme proprii și necesită o abordare diferită.</p>

<h2>De ce apare acneea la adulți?</h2>
<p>Principalii factori: fluctuații hormonale (ciclu menstrual, contraceptive, perimenopauză), stres cronic (care crește cortizolul și stimulează sebumul), produse cosmetice comedogenice și o barieră cutanată compromisă.</p>

<h2>Diferența față de acneea din adolescență</h2>
<p>Acneea adultă apare de obicei pe zona inferioară a feței — bărbie, mandibulă, gât — și este mai degrabă nodulară (profundă) decât superficială. Tinde să fie mai persistentă și mai rezistentă la tratamentele standard pentru tineri.</p>

<h2>Ce tratamente funcționează?</h2>
<p>În cabinet, peelingurile chimice cu acid salicilic sau manodelic sunt extrem de eficiente pentru acneea adultă. Microneedling-ul ajută la reducerea cicatricilor post-acnee. Terapia LED în spectru albastru reduce bacteriile fără să irite pielea.</p>

<h2>Ce poți face acasă?</h2>
<p>Rutina corectă face diferența. Curățare blândă de două ori pe zi, niciodată mai mult. Niacinamidă pentru reglarea sebumului. Evită să atingi sau să storci leziunile — riscul de cicatrici este real. Și protecție solară în fiecare dimineață, indiferent de anotimp.</p>

<p>Acneea adultă se poate controla. Cheia este să înțelegi cauza specifică a ta — și să tratezi acea cauză, nu simptomul.</p>
    `.trim(),
  },
  {
    slug: 'microneedling-ghid-complet',
    title: 'Microneedling — ghid complet: cum funcționează, rezultate și ce să știi înainte',
    seoTitle: 'Microneedling Brașov — ghid complet | Roxana Ica Aesthetic',
    metaDescription: 'Tot ce trebuie să știi despre microneedling: cum funcționează, ce rezultate oferă, câte ședințe sunt necesare și cum te pregătești. Roxana Ica Aesthetic Brașov.',
    category: 'Tratamente & Tehnologii',
    date: '2026-09-08',
    image: '/blog/microneedling.jpg',
    imageAlt: 'Tratament de microneedling cu dermapen pe fruntea unei cliente',
    excerpt: 'Microneedling-ul este unul dintre cele mai eficiente tratamente de reînnoire a pielii disponibile azi. Rezultatele sunt reale, dar există lucruri esențiale pe care trebuie să le știi înainte.',
    readingTime: 7,
    relatedServices: ['tratamente-faciale'],
    content: `
<p>Microneedling-ul a câștigat popularitate pentru un motiv simplu: funcționează. Dar ca orice tratament profesional, rezultatele depind de cum este realizat și adaptat fiecărei pieli.</p>

<h2>Cum funcționează microneedling-ul?</h2>
<p>Dispozitivul creează micro-canale în piele prin ace fine, la adâncimi controlate între 0.5 și 2.5mm, în funcție de zona tratată și obiectiv. Aceste micro-leziuni declanșează procesul natural de vindecare al pielii — producția de colagen și elastină crește semnificativ.</p>

<h2>Ce tratează microneedling-ul?</h2>
<p>Cicatrici post-acnee, riduri fine, pori dilatați, pierderea fermității, textura inegală a pielii și hiperpigmentare. Combinat cu ser de vitamina C, factori de creștere sau exozomi (aplicați în micro-canale), eficiența crește considerabil.</p>

<h2>Câte ședințe sunt necesare?</h2>
<p>Pentru rezultate vizibile, de regulă se recomandă 3-6 ședințe la interval de 4 săptămâni. Ședința de întreținere se poate face o dată sau de două ori pe an.</p>

<h2>La ce să te aștepți după ședință?</h2>
<p>Roșeață și o senzație ușoară de căldură în primele 24-48 de ore — aceasta este o reacție normală. Pielea poate fi ușor sensibilă 2-3 zile. Evită machiajul în prima zi și protecția solară este obligatorie în perioada post-tratament.</p>

<h2>Cine nu este candidat potrivit?</h2>
<p>Contraindicații: acnee activă în faza acută, infecții cutanate active, sarcină, anticoagulante, keloide în antecedente.</p>

<p>Microneedling-ul realizat profesional, adaptat tipului tău de piele, este o investiție pe termen lung în calitatea pielii tale.</p>
    `.trim(),
  },
  {
    slug: 'cate-sedinte-epilare-definitiva',
    title: 'Câte ședințe sunt necesare pentru epilarea definitivă?',
    seoTitle: 'Câte ședințe de epilare definitivă sunt necesare? | Roxana Ica Aesthetic Brașov',
    metaDescription: 'Află de ce numărul de ședințe de epilare definitivă diferă de la o persoană la alta și ce factori influențează rezultatul. Roxana Ica Aesthetic, Brașov.',
    category: 'Epilare Definitivă',
    date: '2026-10-02',
    image: '/images/servicii/epilare-definitiva.jpg',
    imageAlt: 'Ședință de epilare definitivă cu laser diodă',
    excerpt: 'Este una dintre cele mai frecvente întrebări la prima consultație. Răspunsul corect nu este un număr fix, ci depinde de câțiva factori clari pe care îi explicăm aici.',
    readingTime: 4,
    relatedServices: ['epilare-definitiva'],
    content: `
<p>„Câte ședințe am nevoie?" este, de departe, cea mai des întâlnită întrebare la o primă consultație de epilare definitivă. Răspunsul corect și onest este: depinde — dar depinde de factori clari, pe care îi poți înțelege ușor.</p>

<h2>De ce nu există un număr fix de ședințe</h2>
<p>Firul de păr trece prin cicluri naturale de creștere, iar la un moment dat doar o parte din foliculii dintr-o zonă sunt activi și vizibili la suprafață. Tehnologia laser acționează eficient doar pe firul aflat în faza activă de creștere, de aceea tratamentul se face în etape, la interval de câteva săptămâni, pentru a acoperi progresiv toți foliculii.</p>

<h2>Ce factori influențează numărul de ședințe</h2>
<p>Zona tratată, culoarea și grosimea firului de păr, densitatea pilozității și tipul de piele sunt principalii factori care diferențiază planul de tratament de la o persoană la alta. Tehnologia Diodă Laser cu 4 lungimi de undă, folosită la Roxana Ica Aesthetic, este adaptată acestor variabile, dar numărul exact de ședințe rămâne individual.</p>

<h2>Cum se stabilește tratamentul potrivit</h2>
<p>La consultația inițială se evaluează tenul și tipul de pilozitate, iar pe baza acestei evaluări se construiește un plan de tratament personalizat, cu o estimare realistă a numărului de ședințe și a intervalului dintre ele. Progresul se urmărește de la o ședință la alta, iar planul poate fi ajustat pe parcurs.</p>

<h2>Ce poți observa pe parcurs</h2>
<p>Reducerea pilozității este progresivă — rezultatele devin tot mai vizibile de la o ședință la alta, pe măsură ce tot mai mulți foliculi sunt tratați în faza lor activă. Consecvența la intervalele recomandate contează la fel de mult ca tehnologia folosită.</p>

<p>Dacă vrei să afli tratamentul potrivit pentru tine, cel mai sigur pas este o consultație — acolo primești o estimare adaptată real zonei și tipului tău de piele, nu un număr general valabil pentru oricine.</p>
    `.trim(),
  },
  {
    slug: 'celulita-tratamente-eficiente',
    title: 'Celulita — ce tratamente chiar funcționează',
    seoTitle: 'Tratament celulită Brașov — ce funcționează cu adevărat | Roxana Ica Aesthetic',
    metaDescription: 'Celulita are cauze multiple și nu se tratează printr-o singură metodă. Află ce combinații de tratamente profesionale dau rezultate reale. Roxana Ica Aesthetic, Brașov.',
    category: 'Body & Wellness',
    date: '2026-10-02',
    image: '/images/servicii/remodelare-corporala.webp',
    imageAlt: 'Tratament profesional de remodelare corporală pentru celulită',
    excerpt: 'Celulita afectează majoritatea femeilor, indiferent de greutate sau nivel de activitate fizică. Vestea bună: cu tratamentul potrivit, textura pielii se poate îmbunătăți vizibil.',
    readingTime: 6,
    relatedServices: ['remodelare-corporala', 'electrostimulare', 'recuperare-terapie'],
    content: `
<p>Celulita nu este o problemă de greutate — este o problemă de structură a țesutului conjunctiv și circulație. De aceea apare și la femei slabe, active, și de aceea cremele singure nu o pot rezolva.</p>

<h2>De ce apare celulita?</h2>
<p>Sub piele, celulele adipoase sunt separate prin benzi de țesut conjunctiv. Când aceste benzi se întăresc sau circulația locală scade, pielea capătă acel aspect neuniform, de „coajă de portocală". Factori hormonali, genetici, sedentarismul și retenția de lichide pot accentua fenomenul.</p>

<h2>De ce o singură metodă nu e suficientă</h2>
<p>Pentru că celulita are mai multe cauze simultane — țesut adipos, circulație, fermitate a pielii — un tratament care acționează doar pe unul din aceste aspecte are efect limitat. Rezultatele vizibile vin, de regulă, din combinarea mai multor tehnologii.</p>

<h2>Ce combinații funcționează</h2>
<p>Remodelarea corporală cu cavitație, vacuum și radiofrecvență acționează direct asupra țesutului adipos și calității pielii. Electrostimularea musculară completează procesul prin tonifiere și îmbunătățirea circulației locale. Terapia Tecar și masajul G5 ajută la stimularea circulației și a drenajului limfatic, reducând retenția de lichide care accentuează aspectul de celulită.</p>

<h2>Cât durează până vezi rezultate</h2>
<p>Ca la orice tratament corporal, rezultatele sunt progresive, nu instante. Consecvența la ședințe și intervalul recomandat dintre ele contează la fel de mult ca tehnologia folosită. La consultație se stabilește un plan de tratament adaptat zonei și gradului de celulită.</p>

<p>Dacă ai încercat creme și masaje fără rezultat vizibil, probabil nu lipsa de efort e problema — ci faptul că nu a fost abordată cauza reală. Un tratament profesional, personalizat, face diferența.</p>
    `.trim(),
  },
  {
    slug: 'slow-aging-de-unde-incepi',
    title: 'Slow aging: ce înseamnă și de unde începi',
    seoTitle: 'Slow Aging — ce înseamnă și cum începi | Roxana Ica Aesthetic Brașov',
    metaDescription: 'Slow aging nu este despre a opri timpul, ci despre a îmbătrâni sănătos și cu încredere. Află de unde începi, pas cu pas. Roxana Ica Aesthetic, Brașov.',
    category: 'Slow Aging',
    date: '2026-10-02',
    image: '/blog/slow-aging.png',
    imageAlt: 'Comparație piele tânără și piele matură — prevenție și slow aging',
    excerpt: 'Slow aging nu înseamnă să lupți cu timpul, ci să-l întâmpini pregătită. Este o filozofie de prevenție, nu o reacție la primele semne vizibile.',
    readingTime: 5,
    relatedServices: ['tratamente-faciale', 'skin-analyzer'],
    content: `
<p>„Slow aging" a devenit un termen folosit des, dar sensul lui real e simplu: în loc să aștepți să apară semnele vizibile ale îmbătrânirii și apoi să reacționezi, alegi să susții pielea constant, din timp, astfel încât procesul natural să fie cât mai lin.</p>

<h2>Slow aging nu înseamnă anti-aging</h2>
<p>Diferența e de abordare. Anti-aging reacționează — tratează ce a apărut deja. Slow aging previne — susține colagenul, elastina și barieră cutanată înainte ca pierderile să devină vizibile. Nu oprești timpul, dar îmbătrânești în ritmul tău natural, nu accelerat de factori pe care îi poți controla.</p>

<h2>De unde începe, de fapt, procesul de îmbătrânire a pielii</h2>
<p>Producția naturală de colagen scade treptat începând din a doua jumătate a vieții adulte. La asta se adaugă factori externi — expunerea la soare, poluarea, stresul cronic și somnul insuficient — care accelerează procesul mult mai mult decât trecerea timpului în sine.</p>

<h2>Pașii de bază, cu care chiar poți începe</h2>
<p>Protecția solară zilnică este, de departe, cel mai important pas — mai important decât orice tratament sau produs. Alături de ea: o rutină de curățare blândă, hidratare constantă și evitarea supraexfolierii, care slăbește bariera cutanată în loc s-o protejeze.</p>

<h2>Ce poate aduce în plus un tratament profesional</h2>
<p>Tratamentele faciale personalizate pot stimula producția de colagen și susține fermitatea pielii, cu rezultate mai vizibile și mai rapide decât îngrijirea de acasă singură. O analiză corectă a pielii — printr-o consultație sau cu Skin Analyzer — arată exact unde se află pielea ta acum și ce merită prioritizat.</p>

<p>Slow aging nu este o cursă contra timp. Este o decizie de a avea grijă de pielea ta constant, nu doar atunci când observi o schimbare care te deranjează.</p>
    `.trim(),
  },
];

export function getArticlesByCategory(category: Category): Article[] {
  return articles.filter(a => a.category === category).sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug);
}

export function getRelatedArticles(article: Article, max = 3): Article[] {
  return articles
    .filter(a => a.slug !== article.slug && (
      a.category === article.category ||
      article.relatedSlugs?.includes(a.slug)
    ))
    .slice(0, max);
}
