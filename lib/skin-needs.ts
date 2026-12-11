// Secțiunea „De ce are nevoie pielea ta?” de pe pagina Protocoale Faciale.
// Fiecare tratament trimite la tratamentul existent din lista de prețuri (pagina + ancora lui) — nu se creează pagini noi.
// `item` = denumirea EXACTĂ din lib/services.ts (tratament sau grup de tratamente), ca să găsim prețul și ancora.
// Fără `item` → text simplu, fără link (ex. protocoale de calmare care nu au preț separat).

export interface SkinNeedTreatment {
  label: string;
  page?: string;
  item?: string;
  hint?: string;
}

export interface SkinNeed {
  id: string;
  title: string;
  treatments: SkinNeedTreatment[];
  note?: string;
}

export const SKIN_NEEDS_INTRO =
  'Fiecare piele are particularități și nevoi diferite. Descoperă protocoalele profesionale în funcție de obiectivele tale, iar în urma evaluării cutanate vom stabili împreună abordarea potrivită.';

export const SKIN_NEEDS_DISCLAIMER =
  'Selecția tratamentelor este orientativă. Protocolul final se stabilește în urma evaluării cutanate.';

const PF = 'protocoale-faciale';

export const skinNeeds: SkinNeed[] = [
  {
    id: 'acnee',
    title: 'Acnee și imperfecțiuni',
    treatments: [
      { label: 'Acne Control Protocol', page: PF, item: 'Acne Control Protocol' },
      { label: 'IPL Acne Therapy', page: 'ipl', item: 'IPL Acne Therapy' },
      { label: 'Laser Acne Therapy', page: 'laser-yag', item: 'Laser Acne Therapy' },
      { label: 'Carbon Laser Detox', page: 'laser-yag', item: 'Carbon Laser Detox (Hollywood Peel)' },
      { label: 'Spongilla Fusion', page: PF, item: 'Spongilla Fusion', hint: 'în cazurile eligibile, fără inflamație activă importantă' },
    ],
  },
  {
    id: 'pete',
    title: 'Pete pigmentare și ton neuniform',
    treatments: [
      { label: 'Skin Tone Balance', page: PF, item: 'Skin Tone Balance' },
      { label: 'Peeling Regenerativ Personalizat', page: PF, item: 'Peeling Regenerativ Personalizat' },
      { label: 'BioRePeel Face Therapy', page: PF, item: 'BioRePeel Face Therapy' },
      { label: 'Spongilla Fusion', page: PF, item: 'Spongilla Fusion' },
      { label: 'IPL Pigment Correction', page: 'ipl', item: 'IPL Pigment Correction' },
      { label: 'Pigment Removal Laser', page: 'laser-yag', item: 'Pigment Removal Laser' },
    ],
    note: 'Petele solare și petele rămase după inflamații (de exemplu, după acnee) se abordează diferit de melasmă. Melasma necesită o abordare individualizată, stabilită după evaluare: IPL și laserul nu reprezintă o indicație standard pentru melasmă.',
  },
  {
    id: 'hidratare',
    title: 'Hidratare, nutriție și luminozitate',
    treatments: [
      { label: 'Skin Reset Hydration', page: PF, item: 'Skin Reset Hydration' },
      { label: 'Facial Glow Ritual', page: PF, item: 'Facial Glow Ritual' },
      { label: 'Carboxy Revital Therapy', page: PF, item: 'Carboxy Revital Therapy' },
      { label: 'Bioline VITA+', page: PF, item: 'VITA+ | Nutriție Intensă & Revitalizare' },
      { label: 'Bioline ENERGY', page: PF, item: 'ENERGY | Revitalizare & Luminozitate' },
      { label: 'Dermaplaning Premium', page: PF, item: 'Dermaplaning Premium' },
      { label: 'Biorevitalizare Personalizată', page: PF, item: 'Biorevitalizare Personalizată' },
    ],
  },
  {
    id: 'slow-aging',
    title: 'Slow Aging: riduri, fermitate și elasticitate',
    treatments: [
      { label: 'Advanced Microneedling', page: PF, item: 'Advanced Microneedling' },
      { label: 'Microneedling Față + Gât', page: PF, item: 'Microneedling Față + Gât' },
      { label: 'Biorevitalizare Personalizată', page: PF, item: 'Biorevitalizare Personalizată' },
      { label: 'Biorevitalizare cu Exozomi și Polinucleotide', page: PF, item: 'Biorevitalizare | Exozomi + Polinucleotide' },
      { label: 'IPL Skin Rejuvenation', page: 'ipl', item: 'IPL Skin Rejuvenation' },
      { label: 'Laser Skin Rejuvenation', page: 'laser-yag', item: 'Laser Skin Rejuvenation' },
      { label: 'BioRePeel Face Therapy', page: PF, item: 'BioRePeel Face Therapy' },
      { label: 'Peeling Regenerativ Personalizat', page: PF, item: 'Peeling Regenerativ Personalizat' },
    ],
  },
  {
    id: 'sensibila',
    title: 'Piele sensibilă, roșeață și cuperoză',
    treatments: [
      { label: 'Skin Reset Hydration', page: PF, item: 'Skin Reset Hydration', hint: 'adaptat pielii sensibile' },
      { label: 'Spongilla Fusion Duo', page: PF, item: 'Spongilla Fusion Duo', hint: 'pentru pielea sensibilă stabilă, după evaluare' },
      { label: 'IPL Vascular Therapy', page: 'ipl', item: 'IPL Vascular Therapy' },
      { label: 'IPL Rosacea Control', page: 'ipl', item: 'IPL Rosacea Control' },
      { label: 'Protocoale personalizate de calmare și susținere a barierei cutanate' },
    ],
  },
  {
    id: 'textura',
    title: 'Pori dilatați, textură neuniformă și cicatrici postacneice',
    treatments: [
      { label: 'Advanced Microneedling', page: PF, item: 'Advanced Microneedling' },
      { label: 'Spongilla Fusion', page: PF, item: 'Spongilla Fusion' },
      { label: 'Spongilla Fusion Duo', page: PF, item: 'Spongilla Fusion Duo' },
      { label: 'BioRePeel Face Therapy', page: PF, item: 'BioRePeel Face Therapy' },
      { label: 'Peeling Regenerativ Personalizat', page: PF, item: 'Peeling Regenerativ Personalizat' },
      { label: 'Carbon Laser Detox', page: 'laser-yag', item: 'Carbon Laser Detox (Hollywood Peel)' },
      { label: 'Dermaplaning Premium', page: PF, item: 'Dermaplaning Premium', hint: 'pentru textura superficială' },
      { label: 'IPL Skin Tone & Texture', page: 'ipl', item: 'IPL Skin Tone & Texture' },
    ],
  },
];

// Mesajul precompletat pentru butonul „Începem cu o evaluare”.
export const EVALUARE_WHATSAPP_URL =
  'https://wa.me/40771569093?text=' + encodeURIComponent('Bună, Roxana! Aș dori o evaluare a pielii, ca să aflu ce protocol mi se potrivește.');
