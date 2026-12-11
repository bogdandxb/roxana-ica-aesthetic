import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Servicii și prețuri Brașov | Roxana Ica Aesthetic',
  description:
    'Toate serviciile Roxana Ica Aesthetic din Brașov: protocoale faciale, epilare definitivă laser, remodelare corporală, IPL, Laser Nd:YAG, Plasma Fusion, Skin Analyzer și mentorat. Str. Dihamului 16A.',
  alternates: { canonical: 'https://www.roxanaicaaesthetic.com/servicii' },
};

export default function ServiciiPage() {
  return (
    <>
      <Navigation />
      <div className="pt-16">
        <Services />
      </div>
      <Footer />
    </>
  );
}
