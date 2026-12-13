import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Politică de Confidențialitate | Roxana Ica Aesthetic',
  description: 'Politica de confidențialitate și protecția datelor personale — Roxana Ica Aesthetic, Brașov.',
};

export default function PoliticaConfidentialitate() {
  return (
    <>
      <Navigation />

      <section className="pt-40 pb-24 px-6 bg-[#F8F6F2] min-h-screen">
        <div className="max-w-3xl mx-auto">

          <div className="flex flex-col gap-4 mb-12">
            <span className="text-[#C6A769] tracking-[0.25em] text-xs uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Legal
            </span>
            <h1 className="text-4xl md:text-5xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
              Politică de Confidențialitate
            </h1>
            <div className="gold-line" style={{ marginLeft: 0 }} />
            <p className="text-[#7A6F66] text-xs" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>
              Ultima actualizare: decembrie 2026
            </p>
          </div>

          <div className="flex flex-col gap-10 text-[#7A6F66] text-sm leading-relaxed" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>1. Cine suntem</h2>
              <p>
                Roxana Ica Aesthetic este un cabinet de estetică situat în Brașov, str. Dihamului 16A, operat de Ica Loredana Roxana Întreprindere Individuală (CUI 45620487, F8/149/10.02.2022). Operatorul datelor cu caracter personal este Roxana Ica, contact: <a href="tel:0771569093" className="text-[#C6A769] hover:underline">0771 569 093</a>, <a href="mailto:Office.roxanaicaaesthetic@gmail.com" className="text-[#C6A769] hover:underline break-all">Office.roxanaicaaesthetic@gmail.com</a>.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>2. Ce date colectăm</h2>
              <p>Colectăm date doar în situațiile de mai jos:</p>
              <ul className="flex flex-col gap-2 pl-4">
                {[
                  'Când ne scrieți pe WhatsApp, ne sunați sau ne trimiteți un e-mail: numele, numărul de telefon sau adresa de e-mail și conținutul mesajului.',
                  'Când completați un chestionar de pe site (chestionarul despre piele, evaluarea pielii, auditul pentru cosmeticiene): numele, numărul de telefon, e-mailul (dacă îl completați), vârsta și răspunsurile date. Răspunsurile despre piele, rutina de îngrijire și stilul de viață pot include informații legate de sănătatea pielii.',
                  'Când trimiteți formularul de interes pentru programul de mentorat: numele și prenumele, numărul de telefon, e-mailul, localitatea, profilul de Instagram (dacă îl completați), etapa profesională, direcțiile de dezvoltare alese, obiectivul descris și pagina de pe care ați ajuns pe site (dacă este disponibilă).',
                  'Când folosiți asistentul virtual (chat) de pe site: mesajele scrise sunt transmise furnizorului serviciului de inteligență artificială doar pentru a genera răspunsul. Conversațiile nu sunt salvate de noi.',
                  'Statistici anonime despre chestionare și despre pagina de mentorat (de exemplu, câte persoane au vizitat pagina, au deschis formularul sau au apăsat butonul WhatsApp), fără cookie-uri și fără date care să vă identifice.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#C6A769] flex-shrink-0 mt-0.5">◇</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>3. De ce colectăm aceste date</h2>
              <p>
                Folosim datele pentru a vă răspunde, pentru a stabili programări, pentru a vă recomanda tratamentul potrivit pe baza răspunsurilor din chestionare pentru a vă contacta în legătură cu analiza solicitată și, dacă ați trimis formularul de mentorat, pentru a vă contacta în vederea discuției individuale solicitate. Nu folosim datele în scopuri de marketing fără consimțământul dumneavoastră explicit.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>4. Temeiul legal</h2>
              <p>
                Prelucrarea se bazează pe consimțământul dumneavoastră (art. 6 alin. 1 lit. a din Regulamentul GDPR 679/2016), exprimat prin bifarea acordului la trimiterea chestionarului sau a formularului de mentorat, iar pentru informațiile legate de sănătatea pielii, pe consimțământul explicit (art. 9 alin. 2 lit. a). Pentru programări, temeiul este și efectuarea demersurilor solicitate de dumneavoastră înainte de un tratament (art. 6 alin. 1 lit. b). Vă puteți retrage consimțământul oricând.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>5. Cât timp păstrăm datele</h2>
              <p>
                Datele sunt păstrate pe durata necesară scopului pentru care au fost transmise, dar nu mai mult de 12 luni de la ultima interacțiune, cu excepția cazului în care legea impune altfel. Datele pot fi șterse la cerere oricând.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>6. Cine mai are acces la date</h2>
              <p>
                Nu vindem datele și nu le transmitem în scopuri comerciale. Pentru funcționarea site-ului folosim furnizori care prelucrează datele doar în numele nostru: Vercel (găzduirea site-ului), Supabase (baza de date în care se salvează chestionarele) și Anthropic (asistentul virtual). Mesajele trimise pe WhatsApp sunt prelucrate și de Meta, conform politicii WhatsApp.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>7. Drepturile dumneavoastră</h2>
              <p>Conform GDPR, aveți dreptul la:</p>
              <ul className="flex flex-col gap-2 pl-4">
                {[
                  'Acces la datele personale deținute despre dumneavoastră',
                  'Rectificarea datelor inexacte',
                  'Ștergerea datelor („dreptul de a fi uitat")',
                  'Restricționarea prelucrării',
                  'Portabilitatea datelor',
                  'Depunerea unei plângeri la ANSPDCP (www.dataprotection.ro)',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#C6A769] flex-shrink-0 mt-0.5">◇</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                Pentru exercitarea acestor drepturi, ne puteți contacta la <a href="tel:0771569093" className="text-[#C6A769] hover:underline">0771 569 093</a> sau la <a href="mailto:Office.roxanaicaaesthetic@gmail.com" className="text-[#C6A769] hover:underline break-all">Office.roxanaicaaesthetic@gmail.com</a>.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>8. Cookie-uri</h2>
              <p>
                Acest site nu utilizează cookie-uri de tracking sau de publicitate. Pot fi utilizate cookie-uri tehnice esențiale pentru funcționarea corectă a site-ului.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[#4A403A] text-xl" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}>9. Modificări</h2>
              <p>
                Ne rezervăm dreptul de a actualiza această politică de confidențialitate. Orice modificare va fi publicată pe această pagină cu data actualizării.
              </p>
            </div>

          </div>

          <div className="mt-16 pt-8 border-t border-[#E8E1D8]">
            <Link href="/" className="text-[#C6A769] text-xs tracking-widest uppercase flex items-center gap-2 hover:gap-4 transition-all" style={{ fontFamily: 'var(--font-montserrat)' }}>
              ← Înapoi la pagina principală
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}
