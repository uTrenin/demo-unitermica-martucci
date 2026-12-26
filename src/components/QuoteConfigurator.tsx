'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS,
  CONFIGURATOR_OPTIONS,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getContextualNote,
  getOptionLabel,
  type ConfigOption,
  type QuoteState,
} from '@/data/business';

interface QuoteConfiguratorProps {
  value: QuoteState;
  onChange: (next: QuoteState) => void;
}

interface SegmentedFieldProps<T extends string> {
  legend: string;
  name: string;
  options: ConfigOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
  columnsClass?: string;
}

function SegmentedField<T extends string>({
  legend,
  name,
  options,
  selected,
  onSelect,
  columnsClass = 'sm:grid-cols-2 lg:grid-cols-3',
}: SegmentedFieldProps<T>) {
  return (
    <fieldset className="border-t border-[var(--line)] pt-7">
      <legend className="font-[family-name:var(--font-display)] type-body float-left mb-4 w-full font-semibold text-[var(--ink-primary)]">
        {legend}
      </legend>
      <div
        className={`clear-both grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--bg-surface)] ${columnsClass}`}
      >
        {options.map((option) => {
          const isChecked = option.id === selected;
          return (
            <label
              key={option.id}
              className={`ui-transition type-sm relative flex cursor-pointer items-center gap-2.5 px-4 py-3.5 font-medium ring-1 ring-inset ring-[var(--line)] focus-within:z-10 focus-within:outline-2 focus-within:outline-offset-[-2px] focus-within:outline-[var(--accent)] ${
                isChecked
                  ? 'z-[1] bg-[var(--accent)] text-white ring-[var(--accent)]'
                  : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.id}
                checked={isChecked}
                onChange={() => onSelect(option.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                  isChecked
                    ? 'border-white bg-white text-[var(--accent)]'
                    : 'border-[var(--ink-muted)]/50 bg-transparent'
                }`}
              >
                {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
              </span>
              <span>{option.label}</span>
            </label>
          );
        })}
        {options.length === 5 && (
          <div
            aria-hidden="true"
            className="hidden bg-[var(--bg-page)]/65 lg:block"
          />
        )}
      </div>
    </fieldset>
  );
}

export default function QuoteConfigurator({
  value,
  onChange,
}: QuoteConfiguratorProps) {
  const [copied, setCopied] = useState(false);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(value), [value]);
  const summaryMessage = useMemo(() => buildWhatsAppMessage(value), [value]);
  const guidance = useMemo(() => getContextualNote(value), [value]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summaryMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="preventivo"
      className="scroll-mt-20 bg-[var(--bg-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[760px]">
          <h2 className="type-heading text-[var(--ink-primary)]">
            Descrivi il tuo impianto e ricevi una risposta diretta su WhatsApp
          </h2>
          <p className="type-body mt-4 max-w-[60ch] text-[var(--ink-muted)]">
            Quattro scelte rapide bastano per preparare una richiesta chiara e
            ordinata, pronta da inviare direttamente a Franco Martucci senza
            moduli complessi.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-7">
            <SegmentedField
              legend="Di che intervento hai bisogno"
              name="quote-service"
              options={CONFIGURATOR_OPTIONS.services}
              selected={value.service}
              onSelect={(service) => onChange({ ...value, service })}
            />

            <SegmentedField
              legend="Tipologia di immobile"
              name="quote-property"
              options={CONFIGURATOR_OPTIONS.propertyTypes}
              selected={value.propertyType}
              onSelect={(propertyType) => onChange({ ...value, propertyType })}
            />

            <div className="border-t border-[var(--line)] pt-7">
              <label
                htmlFor="quote-zone"
                className="font-[family-name:var(--font-display)] type-body block font-semibold text-[var(--ink-primary)]"
              >
                Comune o località dell&apos;immobile
              </label>
              <select
                id="quote-zone"
                value={value.zone}
                onChange={(event) =>
                  onChange({
                    ...value,
                    zone: event.target.value as QuoteState['zone'],
                  })
                }
                className="ui-transition type-body mt-4 w-full border border-[var(--line)] bg-[var(--bg-surface)] px-4 py-3.5 text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
              >
                {CONFIGURATOR_OPTIONS.zones.map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.label}
                  </option>
                ))}
              </select>
            </div>

            <SegmentedField
              legend="Urgenza desiderata"
              name="quote-urgency"
              options={CONFIGURATOR_OPTIONS.urgencies}
              selected={value.urgency}
              onSelect={(urgency) => onChange({ ...value, urgency })}
              columnsClass="sm:grid-cols-2"
            />

            <div className="grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-7 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="quote-name"
                  className="font-[family-name:var(--font-display)] type-body block font-semibold text-[var(--ink-primary)]"
                >
                  Nome (facoltativo)
                </label>
                <input
                  id="quote-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Es. Marco Bianchi"
                  value={value.name}
                  onChange={(event) =>
                    onChange({ ...value, name: event.target.value })
                  }
                  className="ui-transition type-body mt-3 w-full border border-[var(--line)] bg-[var(--bg-surface)] px-4 py-3 text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="font-[family-name:var(--font-display)] type-body block font-semibold text-[var(--ink-primary)]"
                >
                  Note brevi (facoltative)
                </label>
                <input
                  id="quote-notes"
                  type="text"
                  placeholder="Es. caldaia in blocco, 2 split, m²"
                  value={value.notes}
                  onChange={(event) =>
                    onChange({ ...value, notes: event.target.value })
                  }
                  className="ui-transition type-body mt-3 w-full border border-[var(--line)] bg-[var(--bg-surface)] px-4 py-3 text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Sticky live summary panel */}
          <aside className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="border-t-4 border-[var(--accent)] bg-[var(--bg-surface)] p-7 sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] type-body font-semibold text-[var(--ink-primary)]">
                Riepilogo della richiesta
              </h3>

              <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="type-sm text-[var(--ink-muted)]">Servizio</dt>
                  <dd className="type-body text-right font-medium text-[var(--ink-primary)]">
                    {getOptionLabel(CONFIGURATOR_OPTIONS.services, value.service)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="type-sm text-[var(--ink-muted)]">Immobile</dt>
                  <dd className="type-body text-right font-medium text-[var(--ink-primary)]">
                    {getOptionLabel(
                      CONFIGURATOR_OPTIONS.propertyTypes,
                      value.propertyType
                    )}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="type-sm text-[var(--ink-muted)]">Zona</dt>
                  <dd className="type-body text-right font-medium text-[var(--ink-primary)]">
                    {getOptionLabel(CONFIGURATOR_OPTIONS.zones, value.zone)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="type-sm text-[var(--ink-muted)]">Priorità</dt>
                  <dd className="type-body text-right font-medium text-[var(--ink-primary)]">
                    {getOptionLabel(CONFIGURATOR_OPTIONS.urgencies, value.urgency)}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-l-2 border-[var(--accent)] pl-4">
                <p className="type-sm font-semibold text-[var(--ink-primary)]">
                  {guidance.title}
                </p>
                <p className="type-sm mt-1 text-[var(--ink-muted)]">
                  {guidance.body}
                </p>
              </div>

              <div className="mt-7">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-transition type-body inline-flex w-full items-center justify-center gap-3 bg-[var(--accent)] px-6 py-4 font-semibold text-white hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Invia richiesta su WhatsApp</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={BUSINESS.phoneHref}
                  className="ui-transition type-sm tabular-nums inline-flex items-center gap-2 font-medium text-[var(--ink-primary)] underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Oppure chiama {BUSINESS.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className={`ui-transition type-sm inline-flex items-center gap-1.5 font-medium underline underline-offset-4 ${
                    copied
                      ? 'text-[var(--ok)] decoration-[var(--ok)]'
                      : 'text-[var(--ink-muted)] decoration-[var(--line)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copiato</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copia riepilogo</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
