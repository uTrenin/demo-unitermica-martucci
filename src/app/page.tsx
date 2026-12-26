import HomeClient from '@/components/HomeClient';
import { BUSINESS, FAQ_ITEMS } from '@/data/business';

export default function HomePage() {
  const hvacSchema = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: BUSINESS.legalName,
    alternateName: 'Unitermica di Franco Martucci',
    description:
      'Impresa termoidraulica attiva dal 2002 a Carovigno (BR): installazione e assistenza caldaie, climatizzatori, pompe di calore, riscaldamento a pavimento e solare termico.',
    telephone: BUSINESS.phoneDisplay,
    email: BUSINESS.email,
    foundingDate: '2002-05-20',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address,
      addressLocality: BUSINESS.city,
      addressRegion: 'Puglia',
      postalCode: BUSINESS.postalCode,
      addressCountry: 'IT',
    },
    areaServed: [
      'Carovigno',
      'Specchiolla',
      'Torre Santa Sabina',
      'Ostuni',
      'San Vito dei Normanni',
      'Serranova',
      'Brindisi',
    ],
    taxID: BUSINESS.vat,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hvacSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeClient />
    </>
  );
}
