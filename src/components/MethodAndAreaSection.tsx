import { METHOD_STEPS, type ZoneId } from '@/data/business';
import TerritoryMap from './TerritoryMap';

interface MethodAndAreaSectionProps {
  onSelectZoneForQuote: (zoneId: ZoneId) => void;
}

export default function MethodAndAreaSection({
  onSelectZoneForQuote,
}: MethodAndAreaSectionProps) {
  return (
    <section
      id="territorio"
      className="scroll-mt-20 bg-[var(--bg-page)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[760px]">
          <h2 className="type-heading text-[var(--ink-primary)]">
            Ventiquattro anni sul territorio, con un metodo chiaro
          </h2>
          <p className="type-body mt-4 max-w-[60ch] text-[var(--ink-muted)]">
            Uni Termica è attiva dal 20 maggio 2002 a Carovigno. Ogni lavoro
            segue passaggi ordinati, senza sorprese in cantiere e con
            riferimento diretto del titolare.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-6">
            {METHOD_STEPS.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-[2.25rem_1fr] items-baseline gap-4 py-6"
              >
                <span className="font-[family-name:var(--font-display)] type-body tabular-nums font-bold text-[var(--accent)]">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] type-body font-semibold text-[var(--ink-primary)]">
                    {step.title}
                  </h3>
                  <p className="type-body mt-2 text-[var(--ink-muted)]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-6">
            <TerritoryMap onChooseZone={onSelectZoneForQuote} />
          </div>
        </div>
      </div>
    </section>
  );
}
