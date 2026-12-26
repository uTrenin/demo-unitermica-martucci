import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { BUSINESS } from '@/data/business';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${BUSINESS.legalName} | Termoidraulica, Caldaie e Clima a Carovigno`,
  description:
    'Dal 2002 Uni Termica di Franco Martucci a Carovigno (BR): installazione e assistenza caldaie (Radiant e multi-marca), climatizzatori, pompe di calore, riscaldamento a pavimento e solare termico in Alto Salento.',
  keywords: [
    'Uni Termica Carovigno',
    'Franco Martucci Carovigno',
    'termoidraulico Carovigno',
    'assistenza caldaie Carovigno',
    'climatizzatori Carovigno',
    'pompe di calore Alto Salento',
    'solare termico Brindisi',
    'riscaldamento a pavimento Ostuni',
    'assistenza Radiant Brindisi',
  ],
  openGraph: {
    title: `${BUSINESS.legalName} | Termoidraulica e Clima a Carovigno`,
    description:
      'Impianti termoidraulici, caldaie, climatizzazione, pompe di calore e solare termico tra Carovigno, Specchiolla, Torre Santa Sabina, Ostuni e provincia di Brindisi.',
    locale: 'it_IT',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
