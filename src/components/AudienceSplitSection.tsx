'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { AUDIENCES, type PropertyTypeId } from '@/data/business';

interface AudienceSplitSectionProps {
  onSelectPropertyForQuote: (propertyType: PropertyTypeId) => void;
}

export default function AudienceSplitSection({
  onSelectPropertyForQuote,
}: AudienceSplitSectionProps) {
  return (
    <section
      id="clienti"
      className="scroll-mt-20 bg-[var(--bg-deep)] py-20 text-[var(--ink-on-deep)] sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#15313d]">
              <Image
                src="/images/villa-alto-salento.jpg"
                alt="Corte luminosa di una villa ristrutturata in pietra bianca dell'Alto Salento vicino a Carovigno e Ostuni"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="type-heading max-w-[20ch] text-white">
              Un solo tecnico di fiducia, dalla casa in centro alla villa sul mare
            </h2>
            <p className="type-body mt-5 max-w-[58ch] text-[var(--ink-on-deep-muted)]">
              Le esigenze di un appartamento abitato tutto l&apos;anno sono
              diverse da quelle di una masseria estiva o di una casa vacanza in
              affitto. Dimensioniamo impianti e assistenza in base all&apos;uso
              reale dell&apos;immobile.
            </p>

            <div className="mt-10 divide-y divide-[var(--line-on-deep)] border-y border-[var(--line-on-deep)]">
              {AUDIENCES.map((track) => (
                <div key={track.id} className="py-8">
                  <h3 className="font-[family-name:var(--font-display)] type-body font-semibold text-white">
                    {track.title}
                  </h3>
                  <p className="type-body mt-2 max-w-[58ch] text-[var(--ink-on-deep-muted)]">
                    {track.subtitle}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {track.points.map((point) => (
                      <li
                        key={point}
                        className="type-body flex items-start gap-3 text-white/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 bg-[#6ab3c7]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onSelectPropertyForQuote('villa-indipendente')}
                className="ui-transition type-body inline-flex items-center gap-3 bg-white px-7 py-3.5 font-semibold text-[var(--bg-deep)] hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Parla del tuo immobile</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
