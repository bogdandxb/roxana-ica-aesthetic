import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Documentele din knowledge/ (inclusiv knowledge/general/) sunt citite la rulare de asistentul virtual — trebuie incluse în funcția de pe Vercel
  outputFileTracingIncludes: {
    '/api/chat': ['./knowledge/**/*'],
  },
  // Pagina „Protocoale Faciale” a devenit „Tratamente Faciale” (12 dec 2026).
  // Adresa veche duce permanent (301) la cea nouă, ca linkurile vechi și poziția din Google să nu se piardă.
  async redirects() {
    return [
      {
        source: '/servicii/protocoale-faciale',
        destination: '/servicii/tratamente-faciale',
        permanent: true,
      },
      // Mentoratul are pagină proprie din decembrie 2026 (program nou de 3 luni)
      {
        source: '/servicii/mentorat-cursuri',
        destination: '/mentorat-cosmetica-business-marketing',
        permanent: true,
      },
      // Skin Intelligence stă pe /chestionar (link deja distribuit pe Instagram)
      {
        source: '/skin-intelligence',
        destination: '/chestionar',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
