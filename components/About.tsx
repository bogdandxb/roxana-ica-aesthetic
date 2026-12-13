import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  return (
    <section id="despre" className="bg-[#E8E1D8]">

      {/* MOBIL: poza background cu text overlay */}
      <div className="relative md:hidden min-h-screen flex items-end">
        <Image
          src="/images/roxana-about2.jpg"
          alt="Roxana Ica, cosmetolog și fondatoarea Roxana Ica Aesthetic din Brașov"
          fill
          className="object-cover object-center"
          style={{ filter: 'brightness(1.15) contrast(1.05)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
        <div className="relative z-10 px-6 pb-12 flex flex-col gap-5">
          <span className="text-[#C6A769] tracking-[0.25em] text-sm uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
            Despre Mine
          </span>
          <h2 className="text-5xl text-white! leading-tight" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
            Roxana Ica
          </h2>
          <p className="text-[#C6A769]! text-xl italic -mt-2" style={{ fontFamily: 'var(--font-cormorant)' }}>
            Cosmetolog. Antreprenor. Formator. Mentor.
          </p>
          <div className="gold-line" />
          <p className="text-[#E8E1D8]! leading-relaxed text-base" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
            Aproape 20 de ani de experiență în business și marketing, dintre care 12 ani în Dubai, într-un mediu internațional al brandurilor premium și de lux. Am ales apoi să construiesc o nouă carieră, pornind de la zero, într-un domeniu care mă fascina: știința pielii.
          </p>
          <p className="text-[#E8E1D8]! leading-relaxed text-base" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
            Așa a luat naștere Roxana Ica Aesthetic, în Brașov.
          </p>
          <Link href="/roxana-ica" className="btn-gold text-center text-[10px] self-start" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Citește povestea mea
          </Link>
          <blockquote className="border-l border-[#C6A769] pl-4 py-1">
            <p className="text-white! text-xl italic" style={{ fontFamily: 'var(--font-cormorant)' }}>
              „Diferența se simte"
            </p>
          </blockquote>
        </div>
      </div>

      {/* DESKTOP: layout original */}
      <div className="hidden md:block py-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-20 items-center">

          {/* Imagine */}
          <div className="relative flex justify-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border border-[#C6A769] opacity-30" />
              <div className="w-96 h-[650px] overflow-hidden relative">
                <Image
                  src="/images/roxana-about2.jpg"
                  alt="Roxana Ica, cosmetolog și fondatoarea Roxana Ica Aesthetic din Brașov"
                  fill
                  className="object-cover object-center"
                  style={{ filter: 'brightness(1.15) contrast(1.05)' }}
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-[#C6A769] opacity-5 -z-10" />
            </div>
          </div>

          {/* Text */}
          <div className="flex flex-col gap-7">
            <span className="text-[#C6A769] tracking-[0.25em] text-sm uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}>
              Despre Mine
            </span>
            <h2 className="text-5xl md:text-6xl text-[#4A403A] leading-tight" style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}>
              Roxana Ica
            </h2>
            <p className="text-[#B8952A]! text-2xl italic -mt-4" style={{ fontFamily: 'var(--font-cormorant)' }}>
              Cosmetolog. Antreprenor. Formator. Mentor.
            </p>
            <div className="gold-line" />
            <p className="text-[#7A6F66] leading-relaxed text-base" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
              Aproape 20 de ani de experiență în business și marketing, dintre care 12 ani în Dubai, lucrând într-un mediu internațional al brandurilor premium și de lux, mi-au format o perspectivă aparte asupra calității, profesionalismului și experienței oferite clientului.
            </p>
            <p className="text-[#7A6F66] leading-relaxed text-base" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
              Am ales apoi să construiesc o nouă carieră, pornind de la zero, într-un domeniu care mă fascina: știința pielii.
            </p>
            <p className="text-[#7A6F66] leading-relaxed text-base" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
              Așa a luat naștere Roxana Ica Aesthetic, în Brașov. Un concept în care știința, tehnologia, atenția pentru detalii și grija autentică pentru oameni se întâlnesc.
            </p>
            <blockquote className="border-l border-[#C6A769] pl-6 py-1">
              <p className="text-[#4A403A] text-xl italic" style={{ fontFamily: 'var(--font-cormorant)' }}>
                „Diferența se simte"
              </p>
            </blockquote>
            <Link href="/roxana-ica" className="btn-outline self-start" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Citește povestea mea
            </Link>
            <div className="flex flex-wrap gap-6 mt-2">
              {['Tratamente Faciale', 'Epilare Definitivă', 'Remodelare Corporală', 'Laser & IPL', 'Plasma Fusion', 'Electrostimulare', 'Recuperare & Terapie'].map(spec => (
                <span key={spec} className="text-[#7A6F66] text-sm tracking-wide border-b border-[#C6A769] pb-0.5" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
