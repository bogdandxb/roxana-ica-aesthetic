// Skin Intelligence — întrebări, punctaj și profiluri.
// Fiecare întrebare permite mai multe răspunsuri. Variantele neutre („nu am observat…”) exclud celelalte variante.
// Rezultatul se calculează în browser (pentru afișare) și din nou pe server (pentru salvarea în admin).

export type Code = 'F' | 'H' | 'U' | 'B' | 'C' | 'R';
export type ProfileCode = Code | 'L';
type Points = Partial<Record<Code, number>>;

export const CODES: Code[] = ['F', 'H', 'U', 'B', 'C', 'R'];

export interface Option {
  key: string;
  label: string;
  points: Points;
  neutral?: boolean;
}

export interface Question {
  id: number;
  text: string;
  hint: string;
  options: Option[];
}

const HINT = 'Selectează toate variantele care descriu pielea ta.';
const N = true; // marcaj pentru variantele neutre

function opts(list: [string, string, Points, boolean?][]): Option[] {
  return list.map(([key, label, points, neutral]) => ({ key, label, points, ...(neutral ? { neutral } : {}) }));
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Atunci când te privești în oglindă, ce observi cel mai des la pielea ta?',
    hint: HINT,
    options: opts([
      ['A', 'Linii fine și riduri', { F: 3 }],
      ['B', 'Pierderea fermității și a conturului facial', { F: 3 }],
      ['C', 'Pete pigmentare și culoare neuniformă', { U: 3 }],
      ['D', 'Roșeață și sensibilitate', { B: 3 }],
      ['E', 'Coșuri, puncte negre sau pori încărcați', { C: 3 }],
      ['F', 'Aspect tern și obosit', { R: 3 }],
      ['G', 'Uscăciune și lipsă de hidratare', { H: 3 }],
      ['I', 'Textură neuniformă și pori vizibili', { R: 3, C: 1 }],
      ['J', 'Piele lipsită de suplețe și prospețime', { F: 2, H: 1 }],
      ['H', 'Nimic în mod deosebit', {}, N],
    ]),
  },
  {
    id: 2,
    text: 'Cum se simte pielea ta la câteva minute după curățare, înainte de aplicarea cremei?',
    hint: HINT,
    options: opts([
      ['A', 'Confortabilă', {}, N],
      ['B', 'Simt că mă strânge', { H: 2 }],
      ['C', 'Este uscată sau prezintă descuamări', { H: 3 }],
      ['D', 'Se înroșește sau simt usturime', { B: 3 }],
      ['E', 'Nu am acordat atenție acestui aspect', {}, N],
    ]),
  },
  {
    id: 3,
    text: 'Cum se schimbă aspectul pielii tale pe parcursul zilei?',
    hint: HINT,
    // Luciul pielii nu este interpretat singur drept acnee sau imperfecțiuni.
    options: opts([
      ['A', 'Își păstrează aspectul echilibrat', {}, N],
      ['B', 'Devine lucioasă în zona frunții, nasului și bărbiei', {}],
      ['C', 'Devine lucioasă pe aproape toată fața', {}],
      ['D', 'Devine lucioasă, dar simt și nevoia de hidratare', { H: 2 }],
      ['E', 'Devine uscată și inconfortabilă', { H: 3 }],
      ['F', 'Unele zone sunt grase, iar altele uscate', { H: 2 }],
      ['G', 'Simt nevoia să reaplic crema hidratantă', { H: 3 }],
    ]),
  },
  {
    id: 4,
    text: 'Cât de des observi imperfecțiuni la nivelul pielii?',
    hint: HINT,
    options: opts([
      ['A', 'Foarte rar', {}, N],
      ['B', 'Ocazional, în anumite perioade', { C: 1 }],
      ['C', 'Am frecvent puncte negre și pori încărcați', { C: 3 }],
      ['D', 'Am frecvent coșuri inflamate', { C: 3 }],
      ['E', 'Apar leziuni profunde sau dureroase', { C: 3 }],
      ['F', 'Îmi rămân urme după dispariția coșurilor', { U: 2, C: 1 }],
      ['G', 'Am mici imperfecțiuni sub piele', { C: 2 }],
      ['H', 'Observ imperfecțiuni recurente în aceleași zone', { C: 3 }],
    ]),
  },
  {
    id: 5,
    text: 'Cum reacționează pielea ta la schimbările de temperatură, căldură sau efort fizic?',
    hint: HINT,
    options: opts([
      ['A', 'Nu observ modificări semnificative', {}, N],
      ['B', 'Se înroșește temporar', {}],
      ['C', 'Se înroșește foarte ușor și simt căldură', { B: 2 }],
      ['D', 'Roșeața este prezentă aproape permanent', { B: 3 }],
      ['E', 'Observ vase de sânge fine și vizibile', { B: 3 }],
      ['F', 'Am roșeață localizată în zona obrajilor sau a nasului', { B: 3 }],
      ['G', 'Pielea se înroșește după aplicarea anumitor produse cosmetice', { B: 3 }],
    ]),
  },
  {
    id: 6,
    text: 'Ai observat modificări ale culorii pielii în ultimii ani?',
    hint: HINT,
    options: opts([
      ['A', 'Nu, culoarea pielii este uniformă', {}, N],
      ['B', 'Am pete maronii, mai vizibile după expunerea la soare', { U: 3 }],
      ['C', 'Am zone pigmentate pe obraji, frunte sau deasupra buzei', { U: 3 }],
      ['D', 'Am urme pigmentare rămase după coșuri', { U: 3 }],
      ['E', 'Tenul meu are o culoare generală neuniformă', { U: 2, R: 1 }],
      ['F', 'Observ pete pigmentare care persistă pe tot parcursul anului', { U: 3 }],
    ]),
  },
  {
    id: 7,
    text: 'Ce schimbări ai observat în ceea ce privește fermitatea pielii?',
    hint: HINT,
    options: opts([
      ['A', 'Nu am observat schimbări', {}, N],
      ['B', 'Am început să observ linii fine', { F: 2 }],
      ['C', 'Ridurile sunt vizibile inclusiv când fața este relaxată', { F: 3 }],
      ['D', 'Pielea pare mai puțin elastică', { F: 3 }],
      ['E', 'Conturul feței nu mai este la fel de bine definit', { F: 3 }],
      ['F', 'Pielea pare mai puțin suplă', { F: 2 }],
      ['G', 'Liniile fine devin mai vizibile atunci când pielea este deshidratată', { H: 2, F: 1 }],
    ]),
  },
  {
    id: 8,
    text: 'Cum ai descrie textura și luminozitatea pielii tale?',
    hint: HINT,
    options: opts([
      ['A', 'Netedă și luminoasă', {}, N],
      ['B', 'Ușor aspră la atingere', { R: 2 }],
      ['C', 'Neuniformă, cu pori vizibili', { R: 2 }],
      ['D', 'Ternă, lipsită de luminozitate', { R: 3 }],
      ['E', 'Obosită, chiar și atunci când sunt odihnită', { R: 2 }],
      ['F', 'Machiajul evidențiază textura neuniformă a pielii', { R: 2 }],
      ['G', 'Observ zone cu aspect uscat sau descuamat', { H: 2, R: 1 }],
    ]),
  },
  {
    id: 9,
    text: 'Cum reacționează pielea ta atunci când introduci un produs cosmetic nou?',
    hint: HINT,
    options: opts([
      ['A', 'Tolerează majoritatea produselor', {}, N],
      ['B', 'Uneori apare o ușoară senzație de disconfort', { B: 1 }],
      ['C', 'Se înroșește sau mă ustură frecvent', { B: 3 }],
      ['D', 'Apar coșuri sau zone iritate', { B: 2, C: 1 }],
      ['E', 'Îmi este dificil să găsesc produse potrivite', { B: 1 }],
      ['G', 'Reacțiile pielii diferă în funcție de produsele folosite', { B: 1 }],
      ['F', 'Nu am observat un tipar', {}, N],
    ]),
  },
  {
    id: 10,
    text: 'Care sunt aspectele pielii tale pe care îți dorești să le îmbunătățești?',
    hint: 'Selectează toate variantele potrivite.',
    options: opts([
      ['A', 'Hidratarea și confortul', { H: 3 }],
      ['B', 'Fermitatea și elasticitatea', { F: 3 }],
      ['C', 'Aspectul liniilor fine și al ridurilor', { F: 3 }],
      ['D', 'Uniformitatea culorii pielii', { U: 3 }],
      ['E', 'Reducerea roșeții și sensibilității', { B: 3 }],
      ['F', 'Reducerea imperfecțiunilor', { C: 3 }],
      ['G', 'Luminozitatea și textura', { R: 3 }],
      ['H', 'Menținerea sănătății și calității pielii pe termen lung', {}],
      ['I', 'Nu știu exact ce să prioritizez și îmi doresc o evaluare profesională', {}, N],
    ]),
  },
];

export interface Profile {
  code: ProfileCode;
  nr: string;
  name: string;
  short: string;
  subtitle: string;
  focus: string; // cum apare direcția într-o propoziție („hidratarea”, „fermitatea”…)
  hook: string;
  text: string;
}

export const PROFILES: Record<ProfileCode, Profile> = {
  F: {
    code: 'F', nr: '01', name: 'Skin Firmness', short: 'Firmness',
    subtitle: 'Fermitate și elasticitate', focus: 'fermitatea',
    hook: 'Frumusețea pielii începe cu structura ei.',
    text: 'Răspunsurile tale sugerează că fermitatea, elasticitatea și modificările structurale ale pielii reprezintă principalele tale preocupări. O strategie profesională poate fi orientată către îmbunătățirea calității pielii și adaptarea îngrijirii la evoluția sa biologică.',
  },
  H: {
    code: 'H', nr: '02', name: 'Skin Hydration', short: 'Hydration',
    subtitle: 'Hidratare și echilibru cutanat', focus: 'hidratarea',
    hook: 'Hidratarea înseamnă mai mult decât aplicarea unei creme.',
    text: 'Răspunsurile tale indică o posibilă nevoie de îmbunătățire a hidratării și a confortului cutanat. Printr-o evaluare profesională putem identifica factorii care contribuie la aceste manifestări și adapta îngrijirea la nevoile pielii.',
  },
  U: {
    code: 'U', nr: '03', name: 'Skin Uniformity', short: 'Uniformity',
    subtitle: 'Pigmentare și uniformitate', focus: 'uniformitatea culorii pielii',
    hook: 'Nu toate petele pigmentare au aceeași poveste.',
    text: 'Modificările de pigmentare pot avea cauze diferite și necesită abordări individualizate. Identificarea caracteristicilor pigmentării este un prim pas important înainte de alegerea unei strategii de îngrijire.',
  },
  B: {
    code: 'B', nr: '04', name: 'Skin Balance', short: 'Balance',
    subtitle: 'Sensibilitate și roșeață', focus: 'echilibrul pielii sensibile',
    hook: 'Echilibrul pielii este fundația oricărui tratament.',
    text: 'Pielea ta pare să manifeste o reactivitate crescută. În acest caz, prioritatea este identificarea factorilor care influențează sensibilitatea și stabilirea unei îngrijiri adaptate nivelului de toleranță al pielii.',
  },
  C: {
    code: 'C', nr: '05', name: 'Skin Clarity', short: 'Clarity',
    subtitle: 'Imperfecțiuni și echilibru sebaceu', focus: 'echilibrul sebaceu',
    hook: 'O piele echilibrată înseamnă mai mult decât pori curați.',
    text: 'Răspunsurile tale sugerează că imperfecțiunile, acumularea de sebum sau porii încărcați sunt printre principalele preocupări. Evaluarea pielii permite construirea unei strategii care să țină cont atât de aceste manifestări, cât și de hidratare și sensibilitate.',
  },
  R: {
    code: 'R', nr: '06', name: 'Skin Radiance', short: 'Radiance',
    subtitle: 'Luminozitate și textură', focus: 'luminozitatea și textura',
    hook: 'Luminozitatea pielii are o explicație biologică.',
    text: 'Aspectul tern și textura neuniformă pot fi influențate de mai mulți factori, printre care hidratarea și acumularea celulelor la suprafața pielii. O îngrijire profesională individualizată poate contribui la îmbunătățirea aspectului general al tenului.',
  },
  L: {
    code: 'L', nr: '07', name: 'Skin Longevity', short: 'Longevity',
    subtitle: 'Prevenție și menținere', focus: 'prevenția și menținerea',
    hook: 'Viitorul pielii tale se construiește astăzi.',
    text: 'Pielea ta pare să prezinte un echilibru general bun. Este un moment excelent pentru a construi o strategie de îngrijire pe termen lung, orientată către menținerea calității pielii și adaptarea la schimbările naturale care apar odată cu trecerea timpului.',
  },
};

// Texte pentru combinația dintre prioritatea principală și cea secundară.
// Cheia folosește ordinea din CODES (F, H, U, B, C, R), deci fiecare pereche are un singur text.
export const COMBOS: Record<string, string> = {
  'F-H': 'Modificările de fermitate și nevoia de hidratare apar adesea împreună. O piele bine hidratată își păstrează mai ușor elasticitatea, de aceea o strategie profesională ar trebui să susțină ambele aspecte, nu doar structura pielii.',
  'F-U': 'Pe lângă schimbările de fermitate, răspunsurile tale indică și modificări de pigmentare. O abordare echilibrată ia în considerare atât calitatea structurală a pielii, cât și uniformitatea tenului.',
  'F-B': 'Îți dorești o piele mai fermă, însă răspunsurile tale arată și o sensibilitate crescută. În acest caz, orice strategie pentru fermitate trebuie construită treptat, în ritmul toleranței pielii tale.',
  'F-C': 'Preocupările legate de fermitate coexistă, în cazul tău, cu imperfecțiunile. Este o combinație care cere o îngrijire atent echilibrată, pentru a susține calitatea pielii fără a dezechilibra zona sebacee.',
  'F-R': 'Pe lângă fermitate, răspunsurile tale indică și o nevoie de luminozitate și textură mai fină. Cele două aspecte sunt strâns legate de calitatea pielii și pot fi abordate în aceeași strategie.',
  'H-U': 'Ai observat modificări de pigmentare, însă răspunsurile tale evidențiază și posibile nevoi de hidratare. O strategie profesională ar trebui să ia în considerare ambele aspecte, nu doar uniformizarea culorii pielii.',
  'H-B': 'Nevoia de hidratare și sensibilitatea pielii se influențează adesea reciproc. Prioritatea este refacerea confortului cutanat, înaintea oricărei alte etape de îngrijire.',
  'H-C': 'Imperfecțiunile și nevoia de hidratare pot coexista, chiar dacă par contradictorii. O piele cu tendință de imperfecțiuni are nevoie, la rândul ei, de hidratare și echilibru, nu doar de curățare.',
  'H-R': 'Aspectul tern și lipsa de hidratare sunt adesea legate. Când pielea își recapătă confortul și echilibrul, și luminozitatea ei se poate îmbunătăți.',
  'U-B': 'Ai observat modificări de pigmentare, dar pielea ta pare să fie și reactivă. În această situație, uniformizarea tenului trebuie abordată cu blândețe, ținând cont de nivelul de toleranță al pielii.',
  'U-C': 'Imperfecțiunile și urmele pigmentare apar frecvent împreună. O strategie personalizată ține cont atât de echilibrul sebaceu, cât și de uniformitatea culorii pielii.',
  'U-R': 'Uniformitatea culorii și luminozitatea tenului sunt strâns legate. Abordate împreună, pot contribui la un aspect general mai luminos și mai omogen al pielii.',
  'B-C': 'Imperfecțiunile asociate unei pieli sensibile cer o abordare atentă. Echilibrul pielii este prioritar, pentru ca îngrijirea imperfecțiunilor să nu accentueze reactivitatea.',
  'B-R': 'Îți dorești mai multă luminozitate, însă pielea ta pare să fie și reactivă. Textura și luminozitatea pot fi îmbunătățite, dar numai printr-o îngrijire adaptată toleranței pielii.',
  'C-R': 'Porii încărcați și textura neuniformă influențează luminozitatea tenului. O strategie care susține echilibrul sebaceu poate contribui și la un aspect mai neted și mai luminos.',
};

export function tripleText(a: Code, b: Code, c: Code): string {
  const [x, y, z] = [a, b, c].map(k => PROFILES[k].focus);
  return `Răspunsurile tale evidențiază trei direcții importante de îngrijire: ${x}, ${y} și ${z}. Aceste aspecte trebuie analizate împreună pentru a construi o strategie adaptată particularităților pielii tale.`;
}

export const SENSITIVITY_NOTE =
  'Pentru că pielea ta pare să fie și reactivă, sensibilitatea va fi luată în considerare la fiecare etapă: orice îngrijire se introduce treptat, în ritmul toleranței pielii.';

export const GUIDANCE_NOTE =
  'Ai spus că nu știi exact ce să prioritizezi. Este firesc: tocmai de aceea, evaluarea profesională te ajută să stabilești ordinea potrivită a pașilor de îngrijire.';

// Prag sub care considerăm că nu există preocupări semnificative → Skin Longevity.
const MIN_SIGNIFICANT = 3;
// O direcție suplimentară (a doua sau a treia) are nevoie de minimum 3 puncte, din care cel puțin 2 din întrebările 1–9,
// adică trebuie susținută și de manifestările pielii, nu doar de obiectivele declarate la întrebarea 10.
const MIN_EXTRA = 3;
const MIN_EXTRA_MANIFEST = 2;

export type Answers = Record<number, string[]>; // id întrebare → cheile variantelor bifate

export interface Result {
  primary: ProfileCode;
  secondary: Code | null;
  third: Code | null;
  combo: string | null;  // text pentru principal + secundar
  triple: string | null; // text pentru trei direcții
  sensitivityNote: boolean;
  guidanceNote: boolean;
  scores: Record<Code, number>; // doar intern, nu se afișează
}

/** Aplică regula variantelor neutre: o variantă neutră exclude toate celelalte. */
export function toggleOption(q: Question, current: string[], key: string): string[] {
  const opt = q.options.find(o => o.key === key);
  if (!opt) return current;
  if (current.includes(key)) return current.filter(k => k !== key);
  if (opt.neutral) return [key];
  const neutralKeys = q.options.filter(o => o.neutral).map(o => o.key);
  return [...current.filter(k => !neutralKeys.includes(k)), key];
}

/** Verifică un set de răspunsuri primit din exterior; întoarce răspunsurile curate sau null. */
export function sanitizeAnswers(raw: unknown): Answers | null {
  if (!raw || typeof raw !== 'object') return null;
  const out: Answers = {};
  for (const q of QUESTIONS) {
    const v = (raw as Record<string, unknown>)[q.id];
    if (!Array.isArray(v)) return null;
    const keys = [...new Set(v.filter((k): k is string => typeof k === 'string'))];
    if (keys.length === 0 || keys.some(k => !q.options.some(o => o.key === k))) return null;
    const hasNeutral = keys.some(k => q.options.find(o => o.key === k)?.neutral);
    if (hasNeutral && keys.length > 1) return null;
    out[q.id] = keys;
  }
  return out;
}

function codesOf(questionId: number, answers: Answers): Set<Code> {
  const q = QUESTIONS.find(x => x.id === questionId)!;
  const set = new Set<Code>();
  for (const k of answers[questionId] ?? []) {
    const o = q.options.find(x => x.key === k);
    // doar variantele care indică un singur profil (ex. „Hidratarea și confortul”)
    const codes = o ? (Object.keys(o.points) as Code[]) : [];
    if (codes.length === 1) set.add(codes[0]);
  }
  return set;
}

export function comboKey(a: Code, b: Code): string {
  return CODES.indexOf(a) < CODES.indexOf(b) ? `${a}-${b}` : `${b}-${a}`;
}

export function computeResult(answers: Answers): Result {
  const total: Record<Code, number> = { F: 0, H: 0, U: 0, B: 0, C: 0, R: 0 };
  const manifest: Record<Code, number> = { F: 0, H: 0, U: 0, B: 0, C: 0, R: 0 };

  for (const q of QUESTIONS) {
    // La aceeași întrebare, fiecare profil primește punctajul maxim dintre variantele bifate (nu suma lor).
    const best: Partial<Record<Code, number>> = {};
    for (const k of answers[q.id] ?? []) {
      const o = q.options.find(x => x.key === k);
      if (!o) continue;
      for (const [code, pts] of Object.entries(o.points) as [Code, number][]) {
        best[code] = Math.max(best[code] ?? 0, pts);
      }
    }
    for (const [code, pts] of Object.entries(best) as [Code, number][]) {
      total[code] += pts;
      if (q.id <= 9) manifest[code] += pts;
    }
  }

  // Ordinea la egalitate: obiectivele de la întrebarea 10, apoi preocupările de la întrebarea 1, apoi ordinea fixă.
  const goals = codesOf(10, answers);
  const concerns = codesOf(1, answers);
  const rank = (c: Code) => (goals.has(c) ? 0 : concerns.has(c) ? 1 : 2) * 10 + CODES.indexOf(c);
  const sorted = [...CODES].sort((a, b) => total[b] - total[a] || rank(a) - rank(b));

  const top = sorted[0];
  const primary: ProfileCode = total[top] >= MIN_SIGNIFICANT ? top : 'L';

  let secondary: Code | null = null;
  let third: Code | null = null;
  if (primary !== 'L') {
    const extra = sorted.slice(1).filter(c => total[c] >= MIN_EXTRA && manifest[c] >= MIN_EXTRA_MANIFEST);
    secondary = extra[0] ?? null;
    third = extra[1] ?? null;
  }

  const combo = primary !== 'L' && secondary && !third ? COMBOS[comboKey(primary, secondary)] : null;
  const triple = primary !== 'L' && secondary && third ? tripleText(primary, secondary, third) : null;

  // Nota despre sensibilitate: când sensibilitatea există, dar nu apare printre direcțiile afișate.
  const shown = [primary, secondary, third];
  const sensitivityNote = primary !== 'L' && !shown.includes('B') && manifest.B >= MIN_EXTRA;

  const guidanceNote = (answers[10] ?? []).includes('I');

  return { primary, secondary, third, combo, triple, sensitivityNote, guidanceNote, scores: total };
}

/** Răspunsurile în formă de text, pentru salvarea în admin. */
export function answersAsText(answers: Answers) {
  return QUESTIONS.map(q => ({
    nr: q.id,
    intrebare: q.text,
    raspunsuri: (answers[q.id] ?? []).map(k => q.options.find(o => o.key === k)?.label ?? k),
  }));
}

export const SOURCES = ['instagram', 'facebook', 'tiktok', 'website'] as const;
export type Source = (typeof SOURCES)[number];

/** Sursa vizitei: ?sursa=… din link, apoi utm_source, apoi site-ul de proveniență; altfel „website”. */
export function detectSource(search: string, referrer: string): Source {
  const params = new URLSearchParams(search);
  const raw = (params.get('sursa') || params.get('utm_source') || referrer || '').toLowerCase();
  if (raw.includes('instagram') || raw === 'ig') return 'instagram';
  if (raw.includes('facebook') || raw === 'fb' || raw.includes('fb.com') || raw.includes('fb.me')) return 'facebook';
  if (raw.includes('tiktok')) return 'tiktok';
  return 'website';
}

export const LEAD_STATUSES = ['Nouă', 'Contactată', 'Programată', 'Finalizată'] as const;

export const WHATSAPP_NUMBER = '40771569093';

export function whatsappLink(result: Result): string {
  const names = [result.primary, result.secondary, result.third]
    .filter((c): c is ProfileCode => Boolean(c))
    .map((c, i) => (i === 0 ? PROFILES[c].name : PROFILES[c].short));
  const msg = `Bună ziua! Am completat chestionarul Skin Intelligence (profil: ${names.join(' & ')}) și aș dori o programare pentru analiza pielii.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
