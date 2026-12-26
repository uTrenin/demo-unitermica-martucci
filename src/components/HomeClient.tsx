'use client';

import { useState } from 'react';
import type {
  ConfiguratorServiceId,
  PropertyTypeId,
  QuoteState,
  ZoneId,
} from '@/data/business';
import SiteHeader from './SiteHeader';
import HeroSection from './HeroSection';
import ServicesShowcase from './ServicesShowcase';
import AudienceSplitSection from './AudienceSplitSection';
import QuoteConfigurator from './QuoteConfigurator';
import MethodAndAreaSection from './MethodAndAreaSection';
import FaqSection from './FaqSection';
import SiteFooter from './SiteFooter';

function scrollToQuote() {
  const target = document.getElementById('preventivo');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function HomeClient() {
  const [quoteState, setQuoteState] = useState<QuoteState>({
    service: 'caldaia-assistenza',
    propertyType: 'appartamento-casa',
    zone: 'carovigno',
    urgency: 'preventivo-lavori',
    name: '',
    notes: '',
  });

  const handleSelectServiceForQuote = (service: ConfiguratorServiceId) => {
    setQuoteState((prev) => ({ ...prev, service }));
    scrollToQuote();
  };

  const handleSelectPropertyForQuote = (propertyType: PropertyTypeId) => {
    setQuoteState((prev) => ({ ...prev, propertyType }));
    scrollToQuote();
  };

  const handleSelectZoneForQuote = (zone: ZoneId) => {
    setQuoteState((prev) => ({ ...prev, zone }));
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)]">
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesShowcase
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />
        <AudienceSplitSection
          onSelectPropertyForQuote={handleSelectPropertyForQuote}
        />
        <QuoteConfigurator value={quoteState} onChange={setQuoteState} />
        <MethodAndAreaSection onSelectZoneForQuote={handleSelectZoneForQuote} />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
