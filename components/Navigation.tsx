'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { groupedServices, serviceHints, serviceHref } from '@/lib/services';
import { MENTORAT_PATH } from '@/lib/mentorat';

const groups = groupedServices();

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#F8F6F2]/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between pb-5">

        {/* Logo */}
        <Link href="/" className="flex flex-col items-start leading-none gap-0.5">
          <span className="text-[#4A403A] tracking-[0.2em] text-base uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 600 }}>
            Roxana Ica
          </span>
          <span className="text-[#C6A769] tracking-[0.3em] text-sm uppercase" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 600 }}>
            Aesthetic
          </span>
          <span className="text-[#7A6F66] tracking-[0.08em] text-xs hidden 2xl:block mt-0.5" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 400 }}>
            Trainer autorizat · Expert în tratamente avansate de estetică
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-5 xl:gap-7 2xl:gap-10">

          {/* Servicii dropdown */}
          <div className="relative">
            <button
              className="text-[#4A403A] tracking-[0.12em] text-xs xl:text-sm uppercase whitespace-nowrap hover:text-[#C6A769] transition-colors flex items-center gap-1"
              style={{ fontFamily: 'var(--font-montserrat)' }}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              Servicii
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {servicesOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[560px]"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <div className="bg-[#F8F6F2] border border-[#E8E1D8] shadow-lg p-5 grid grid-cols-2 gap-x-6 gap-y-5">
                  {groups.map(g => (
                    <div key={g.label} className="flex flex-col">
                      <span className="text-[#B8952A] text-[10px] tracking-[0.25em] uppercase px-3 mb-1" style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 600 }}>
                        {g.label}
                      </span>
                      {g.items.map(s => (
                        <Link
                          key={s.id}
                          href={serviceHref(s.slug)}
                          className="block px-3 py-2 hover:bg-[#E8E1D8] transition-colors group"
                          style={{ fontFamily: 'var(--font-montserrat)' }}
                        >
                          <span className="block text-[#4A403A] group-hover:text-[#C6A769] text-xs tracking-wide">{s.title}</span>
                          {serviceHints[s.slug] && (
                            <span className="block text-[#7A6F66] text-[11px] mt-0.5">{serviceHints[s.slug]}</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  ))}
                  <Link
                    href="/servicii"
                    className="col-span-2 border-t border-[#E8E1D8] pt-3 px-3 text-[#B8952A] hover:text-[#4A403A] text-[11px] tracking-widest uppercase transition-colors"
                    style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
                  >
                    Toate serviciile →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Blog dropdown */}
          <div className="relative">
            <button
              className="text-[#4A403A] tracking-[0.12em] text-xs xl:text-sm uppercase whitespace-nowrap hover:text-[#C6A769] transition-colors flex items-center gap-1"
              style={{ fontFamily: 'var(--font-montserrat)' }}
              onMouseEnter={() => setBlogOpen(true)}
              onMouseLeave={() => setBlogOpen(false)}
            >
              Blog
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {blogOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-64"
                onMouseEnter={() => setBlogOpen(true)}
                onMouseLeave={() => setBlogOpen(false)}
              >
              <div className="bg-[#F8F6F2] border border-[#E8E1D8] shadow-lg py-4 px-6">
                <Link href="/blog" className="flex flex-col gap-0.5 hover:opacity-80 transition-opacity">
                  <span
                    className="text-[#4A403A] text-sm tracking-[0.15em] uppercase"
                    style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400, fontSize: '1.1rem' }}
                  >
                    The Skin Edit
                  </span>
                  <span
                    className="text-[#7A6F66] text-[10px] tracking-[0.1em]"
                    style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300 }}
                  >
                    Piele. Estetică. Tehnologie. Explicate simplu.
                  </span>
                </Link>
                <div className="h-px bg-[#E8E1D8] my-3" />
                <Link
                  href="/blog"
                  className="block text-[#7A6F66] hover:text-[#C6A769] transition-colors text-xs tracking-wide py-1"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  Toate articolele
                </Link>
              </div>
              </div>
            )}
          </div>

          <Link
            href="/video"
            className="text-[#4A403A] tracking-[0.12em] text-xs xl:text-sm uppercase whitespace-nowrap hover:text-[#C6A769] transition-colors"
            style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
          >
            Video
          </Link>

          <Link
            href={MENTORAT_PATH}
            className="text-[#4A403A] tracking-[0.12em] text-xs xl:text-sm uppercase whitespace-nowrap hover:text-[#C6A769] transition-colors"
            style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
          >
            Mentorat
          </Link>

          <Link
            href="/chestionar"
            className="text-[#4A403A] tracking-[0.12em] text-xs xl:text-sm uppercase whitespace-nowrap hover:text-[#C6A769] transition-colors"
            style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
          >
            Chestionar
          </Link>

          <Link
            href="/roxana-ica"
            className="text-[#4A403A] tracking-[0.12em] text-xs xl:text-sm uppercase whitespace-nowrap hover:text-[#C6A769] transition-colors"
            style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
          >
            Despre mine
          </Link>

          {['Recenzii', 'Contact'].map(item => (
            <a
              key={item}
              href={`/#${item.toLowerCase()}`}
              className="text-[#4A403A] tracking-[0.12em] text-xs xl:text-sm uppercase whitespace-nowrap hover:text-[#C6A769] transition-colors"
              style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
            >
              {item}
            </a>
          ))}

          <a
            href="/#contact"
            className="btn-gold text-[10px] whitespace-nowrap"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Programează-te
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#4A403A]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Separator fin gold */}
      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #C6A769 30%, #C6A769 70%, transparent)', opacity: 0.4 }} />

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F8F6F2] border-t border-[#E8E1D8] px-6 py-6 flex flex-col gap-4 max-h-[calc(100vh-90px)] overflow-y-auto">
          {/* Servicii grupate: fiecare grup se deschide la apăsare */}
          {groups.map(g => {
            const open = openGroup === g.label;
            return (
              <div key={g.label} className="flex flex-col">
                <button
                  onClick={() => setOpenGroup(open ? null : g.label)}
                  aria-expanded={open}
                  className="flex items-center justify-between text-[#4A403A] text-xs uppercase tracking-widest py-1"
                  style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 600 }}
                >
                  <span>{g.label} <span className="text-[#7A6F66] font-normal normal-case tracking-normal">({g.items.length})</span></span>
                  <span className={`text-[#C6A769] transition-transform ${open ? 'rotate-180' : ''}`}>⌄</span>
                </button>
                {open && (
                  <div className="flex flex-col gap-3 mt-3 pl-3 border-l border-[#C6A769]/40">
                    {g.items.map(s => (
                      <Link
                        key={s.id}
                        href={serviceHref(s.slug)}
                        className="flex flex-col hover:text-[#C6A769] transition-colors"
                        style={{ fontFamily: 'var(--font-montserrat)' }}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="text-[#4A403A] text-xs uppercase tracking-widest">{s.title}</span>
                        {serviceHints[s.slug] && (
                          <span className="text-[#7A6F66] text-[11px] mt-0.5">{serviceHints[s.slug]}</span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            href="/servicii"
            className="text-[#B8952A] text-xs uppercase tracking-widest"
            style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 500 }}
            onClick={() => setMenuOpen(false)}
          >
            Toate serviciile →
          </Link>
          <div className="h-px bg-[#E8E1D8] my-1" />
          <Link
            href="/blog"
            className="text-[#7A6F66] text-xs uppercase tracking-widest hover:text-[#C6A769] transition-colors"
            style={{ fontFamily: 'var(--font-montserrat)' }}
            onClick={() => setMenuOpen(false)}
          >
            Blog — The Skin Edit
          </Link>
          <Link href="/video" className="text-[#7A6F66] text-xs uppercase tracking-widest hover:text-[#C6A769] transition-colors" style={{ fontFamily: 'var(--font-montserrat)' }} onClick={() => setMenuOpen(false)}>Video</Link>
          <Link href={MENTORAT_PATH} className="text-[#7A6F66] text-xs uppercase tracking-widest hover:text-[#C6A769] transition-colors" style={{ fontFamily: 'var(--font-montserrat)' }} onClick={() => setMenuOpen(false)}>Mentorat</Link>
          <Link href="/chestionar" className="text-[#7A6F66] text-xs uppercase tracking-widest hover:text-[#C6A769] transition-colors" style={{ fontFamily: 'var(--font-montserrat)' }} onClick={() => setMenuOpen(false)}>Chestionar</Link>
          <Link href="/roxana-ica" className="text-[#7A6F66] text-xs uppercase tracking-widest hover:text-[#C6A769] transition-colors" style={{ fontFamily: 'var(--font-montserrat)' }} onClick={() => setMenuOpen(false)}>Despre mine</Link>
          <a href="/#recenzii" className="text-[#7A6F66] text-xs uppercase tracking-widest hover:text-[#C6A769] transition-colors" style={{ fontFamily: 'var(--font-montserrat)' }} onClick={() => setMenuOpen(false)}>Recenzii</a>
          <a href="/#contact" className="text-[#7A6F66] text-xs uppercase tracking-widest hover:text-[#C6A769] transition-colors" style={{ fontFamily: 'var(--font-montserrat)' }} onClick={() => setMenuOpen(false)}>Contact</a>
          <a href="/#contact" className="btn-gold text-center mt-2 text-[10px]" style={{ fontFamily: 'var(--font-montserrat)' }} onClick={() => setMenuOpen(false)}>Programare</a>
        </div>
      )}
    </nav>
  );
}
