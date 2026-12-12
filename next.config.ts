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
    ];
  },
};

export default nextConfig;
