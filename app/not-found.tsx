import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | Roxana Ica Aesthetic',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navigation />
      <section className="pt-40 pb-28 px-6 bg-[#F8F6F2] min-h-[70vh] flex items-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center gap-6">
          <span className="text-[#C6A769] tracking-[0.25em] text-xs uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Eroare 404
          </span>
          <h1 className="text-4xl md:text-5xl text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
            Pagina nu a fost găsită
          </h1>
          <div className="gold-line" />
          <p className="text-[#7A6F66] text-sm leading-relaxed max-w-md" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
            Pagina pe care o cauți nu există sau a fost mutată. Te invităm să descoperi tratamentele noastre sau să revii la pagina principală.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link href="/servicii" className="btn-gold text-center" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Vezi serviciile
            </Link>
            <Link
              href="/"
              className="px-8 py-4 border border-[#C6A769] text-[#4A403A] text-xs tracking-widest uppercase hover:bg-[#C6A769] hover:text-white transition-all text-center"
              style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
            >
              Pagina principală
            </Link>
          </div>
          <a
            href="https://wa.me/40771569093"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C6A769] hover:text-[#4A403A] text-xs tracking-widest uppercase mt-4 transition-colors"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Sau scrie-ne pe WhatsApp →
          </a>
        </div>
      </section>
      <Footer />
    </>
  );
}
