import Image from 'next/image';
import Link from 'next/link';
import { GOOGLE_PROFILE_URL } from '@/lib/google-review';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#F8F6F2] overflow-hidden">

      {/* MOBIL: poza sus, se estompează în fundalul crem — textul stă dedesubt, pe fundal plin, ca să se citească ușor */}
      <div className="absolute inset-x-0 top-0 h-[58vh] md:hidden">
        <Image
          src="/images/roxana.jpg"
          alt="Roxana Ica, specialist în estetică — cabinet Roxana Ica Aesthetic, Brașov"
          fill
          className="object-cover object-[center_20%]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F8F6F2]/10 to-[#F8F6F2]" />
      </div>

      {/* DESKTOP: fundal decorativ */}
      <div className="absolute inset-0 hidden md:block">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E8E1D8] opacity-40" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#D8B7A6] opacity-10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center pt-[46vh] pb-16 md:pt-32 md:pb-10">

        {/* Text */}
        <div className="flex flex-col items-start gap-8 md:gap-5">
          <div className="flex items-center gap-4">
            <div className="gold-line" />
            <span className="text-[#B8952A] tracking-[0.25em] text-sm uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
              Estetică Premium · Brașov
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-[4.25rem] leading-tight md:leading-[1.08] text-[#1a1a1a] md:text-[#4A403A]" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
            Roxana Ica<br />
            <span className="italic" style={{ background: 'linear-gradient(135deg, #C9A84C, #8B6914)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Aesthetic
            </span>
          </h1>

          <div className="gold-line" />

          <p className="text-[#2a2a2a] md:text-[#4A403A] text-xl md:text-2xl leading-relaxed max-w-md font-medium md:font-normal" style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}>
            „Diferența se simte"
          </p>

          <p className="text-[#2a2a2a] md:text-[#7A6F66] leading-relaxed max-w-md text-base" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
            Tratamente avansate, construite pe expertiză și înțelegerea profundă a pielii, susținute de tehnologii de ultimă generație, pentru rezultate vizibile și o piele care evoluează în timp.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 md:mt-1">
            <a href="#contact" className="btn-gold" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Programează-te
            </a>
            <a href="#servicii" className="btn-outline" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Vezi Serviciile
            </a>
          </div>

          {/* Skin Analyzer gratuit — informație importantă, scoasă în evidență */}
          <Link
            href="/servicii/skin-analyzer"
            className="group w-full max-w-md border border-[#C6A769] bg-white/70 px-5 py-4 md:py-3 flex items-start gap-3 hover:bg-white transition-colors"
          >
            <span className="text-[#C6A769] text-lg leading-none mt-0.5">✦</span>
            <span className="text-[#4A403A] text-sm leading-snug" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
              <strong style={{ fontWeight: 600 }}>Analiza pielii cu Skin Analyzer — gratuită</strong> la orice tratament facial
              <span className="text-[#7A6F66]"> (separat: 200 lei)</span>
              <span className="block text-[#B8952A] text-[11px] tracking-widest uppercase mt-1.5 group-hover:translate-x-1 transition-transform">Află mai mult →</span>
            </span>
          </Link>

          {/* Stats: rating Google, personalizare, adresă */}
          <div className="grid grid-cols-3 gap-4 md:gap-12 mt-2 md:mt-1 pt-8 md:pt-4 border-t border-[#E8E1D8] w-full">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-1 group"
              aria-label="Vezi recenziile Google: rating 5,0"
            >
              <span className="text-2xl" style={{ fontFamily: 'var(--font-cormorant)', background: 'linear-gradient(135deg, #C9A84C, #8B6914)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>5,0 ★</span>
              <span className="text-[#7A6F66] text-sm tracking-wide group-hover:text-[#B8952A] transition-colors" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>Recenzii Google</span>
            </a>
            <div className="flex flex-col gap-1">
              <span className="text-2xl" style={{ fontFamily: 'var(--font-cormorant)', background: 'linear-gradient(135deg, #C9A84C, #8B6914)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>100%</span>
              <span className="text-[#7A6F66] text-sm tracking-wide" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>Personalizat</span>
            </div>
            <a href="#contact" className="flex flex-col gap-1 group">
              <span className="text-2xl" style={{ fontFamily: 'var(--font-cormorant)', background: 'linear-gradient(135deg, #C9A84C, #8B6914)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Brașov</span>
              <span className="text-[#7A6F66] text-sm tracking-wide group-hover:text-[#B8952A] transition-colors" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>Str. Dihamului 16A</span>
            </a>
          </div>
        </div>

        {/* Imagine Roxana — doar pe desktop */}
        <div className="relative justify-center md:justify-end hidden md:flex">
          <div
            className="w-80 h-[520px] md:w-auto md:h-[min(76vh,640px)] md:aspect-[4/5] overflow-hidden relative"
            style={{ boxShadow: '-16px 0 40px rgba(74, 64, 58, 0.2)' }}
          >
            <Image
              src="/images/roxana.jpg"
              alt="Roxana Ica, specialist în estetică — cabinet Roxana Ica Aesthetic, Brașov"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </div>

    </section>
  );
}
