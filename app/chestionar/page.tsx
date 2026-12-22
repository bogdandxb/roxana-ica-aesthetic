import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SkinIntelligenceClient from './skin-intelligence-client';

// Din 22 dec 2026, /chestionar găzduiește Skin Intelligence (înlocuiește „Cât de bine ai grijă de tine?”).
// Adresa a rămas aceeași pentru că linkul e deja distribuit pe Instagram; /skin-intelligence duce tot aici.
const PAGE_URL = 'https://www.roxanaicaaesthetic.com/chestionar';
const TITLE = 'Skin Intelligence – Descoperă nevoile pielii tale | Roxana Ica Aesthetic Brașov';
const SHARE_TITLE = 'Skin Intelligence – Descoperă ce îi trebuie pielii tale';
const DESCRIPTION =
  'Completează chestionarul Skin Intelligence și descoperă în doar două minute profilul de îngrijire al pielii tale.';
const OG_IMAGE = {
  url: 'https://www.roxanaicaaesthetic.com/images/skin-intelligence/og-skin-intelligence.jpg',
  width: 1200,
  height: 630,
  alt: SHARE_TITLE,
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    url: PAGE_URL,
    siteName: 'Roxana Ica Aesthetic',
    title: SHARE_TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SHARE_TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function ChestionarPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-28 pb-20" style={{ background: '#F8F6F2' }}>
        <SkinIntelligenceClient />
      </main>
      <Footer />
    </>
  );
}
