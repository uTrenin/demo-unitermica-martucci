'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import {
  SERVICES,
  type ConfiguratorServiceId,
  type ServiceId,
} from '@/data/business';
import ClimaElevationSvg from './ClimaElevationSvg';

interface ServicesShowcaseProps {
  onSelectServiceForQuote: (serviceId: ConfiguratorServiceId) => void;
}

export default function ServicesShowcase({
  onSelectServiceForQuote,
}: ServicesShowcaseProps) {
  const [activeId, setActiveId] = useState<ServiceId>('caldaie');
  const activeService =
    SERVICES.find((item) => item.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="servizi"
      className="scroll-mt-20 bg-[var(--bg-page)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[760px]">
          <h2 className="type-heading text-[var(--ink-primary)]">
            Impianti progettati per durare e consumare meno
          </h2>
          <p className="type-body mt-4 max-w-[60ch] text-[var(--ink-muted)]">
            Interveniamo su nuove installazioni, sostituzioni e manutenzioni
            periodiche con un unico referente tecnico dal sopralluogo alla
            consegna della documentazione.
          </p>
        </div>

        {/* Connected tablist selector (no button wall) */}
        <div
          role="tablist"
          aria-label="Aree di intervento termoidraulico"
          className="mt-10 grid grid-cols-1 border-y border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service, index) => {
            const isSelected = service.id === activeId;
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                id={`tab-${service.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${service.id}`}
                onClick={() => setActiveId(service.id)}
                className={`ui-transition type-body relative px-4 py-4 text-left font-medium focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] sm:px-5 ${
                  index > 0 ? 'border-t border-[var(--line)] sm:border-t-0' : ''
                } ${
                  index % 2 === 1 ? 'sm:border-l sm:border-[var(--line)]' : ''
                } ${
                  index >= 2 ? 'sm:border-t lg:border-t-0' : ''
                } ${
                  index > 0 ? 'lg:border-l lg:border-[var(--line)]' : ''
                } ${
                  isSelected
                    ? 'bg-[var(--bg-surface)] font-semibold text-[var(--accent)]'
                    : 'bg-transparent text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {service.tabLabel}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric editorial stage */}
        <div
          role="tabpanel"
          id={`panel-${activeService.id}`}
          aria-labelledby={`tab-${activeService.id}`}
          className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--bg-subtle)]">
              {activeService.visualType === 'clima-elevation' ? (
                <ClimaElevationSvg />
              ) : activeService.image ? (
                <Image
                  key={activeService.image}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              ) : null}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <h3 className="font-[family-name:var(--font-display)] type-body font-semibold text-[var(--ink-primary)]">
              {activeService.title}
            </h3>
            <p className="type-body mt-4 text-[var(--ink-muted)]">
              {activeService.summary}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[var(--line)] pt-6">
              {activeService.deliverables.map((item) => (
                <li
                  key={item}
                  className="type-body flex items-start gap-3 text-[var(--ink-primary)]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={() =>
                  onSelectServiceForQuote(activeService.configuratorServiceId)
                }
                className="ui-transition type-body inline-flex items-center gap-3 bg-[var(--accent)] px-6 py-3 font-semibold text-white hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <span>{activeService.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean typographic index of all 4 core disciplines (SEO + scannability) */}
        <div className="mt-16 grid grid-cols-1 border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const isCurrent = service.id === activeId;
            return (
              <div
                key={`index-${service.id}`}
                onClick={() => setActiveId(service.id)}
                className={`ui-transition cursor-pointer border-b border-[var(--line)] py-6 sm:pr-6 lg:border-b-0 lg:px-5 lg:first:pl-0 lg:last:pr-0 ${
                  isCurrent
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <h3
                  className={`font-[family-name:var(--font-display)] type-body font-semibold ${
                    isCurrent ? 'text-[var(--accent)]' : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {service.shortTitle}
                </h3>
                <p className="type-sm mt-2 text-[var(--ink-muted)]">
                  {service.deliverables[0]}.
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
