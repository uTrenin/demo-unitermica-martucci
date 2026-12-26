'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/business';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="domande"
      className="scroll-mt-20 border-t border-[var(--line)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="type-heading text-[var(--ink-primary)]">
              Domande frequenti prima di prenotare un intervento
            </h2>
            <p className="type-body mt-4 text-[var(--ink-muted)]">
              Informazioni essenziali su zone servite, marchi seguiti,
              documentazione DM 37/08 e gestione delle urgenze.
            </p>
          </div>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="ui-transition flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                  >
                    <span className="font-[family-name:var(--font-display)] type-body font-semibold text-[var(--ink-primary)]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`ui-transition h-5 w-5 shrink-0 text-[var(--accent)] ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={`${item.id}-panel`} className="pb-6 pr-8">
                      <p className="type-body max-w-[65ch] text-[var(--ink-muted)]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
