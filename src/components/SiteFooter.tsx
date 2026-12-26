import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';

export default function SiteFooter() {
  return (
    <footer className="bg-[var(--bg-deep)] py-16 text-[var(--ink-on-deep)] sm:py-20">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[var(--line-on-deep)] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#inizio"
              className="font-[family-name:var(--font-display)] inline-block text-[1.625rem] font-bold tracking-[-0.035em] text-white hover:text-[#b7c8d0] ui-transition"
            >
              {BUSINESS.brandName}
            </a>
            <p className="type-body mt-4 max-w-[44ch] text-[var(--ink-on-deep-muted)]">
              {BUSINESS.legalName}. Specialisti in impianti termoidraulici,
              caldaie, climatizzazione, pompe di calore e solare termico a
              Carovigno e nell&apos;Alto Salento dal {BUSINESS.foundedYear}.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-[family-name:var(--font-display)] type-body font-semibold text-white">
              Contatti diretti
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="ui-transition type-body tabular-nums inline-flex items-center gap-3 text-[var(--ink-on-deep-muted)] hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay} (cellulare e WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.landlineHref}
                  className="ui-transition type-body tabular-nums inline-flex items-center gap-3 text-[var(--ink-on-deep-muted)] hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.landlineDisplay} (ufficio)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="ui-transition type-body inline-flex items-center gap-3 text-[var(--ink-on-deep-muted)] hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li className="type-body flex items-start gap-3 text-[var(--ink-on-deep-muted)]">
                <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS.fullAddress}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-[family-name:var(--font-display)] type-body font-semibold text-white">
              Dati aziendali
            </p>
            <dl className="type-sm tabular-nums mt-4 space-y-2 text-[var(--ink-on-deep-muted)]">
              <div>
                <dt className="inline text-white/90">P.IVA e C.F.: </dt>
                <dd className="inline">{BUSINESS.vat}</dd>
              </div>
              <div>
                <dt className="inline text-white/90">REA: </dt>
                <dd className="inline">{BUSINESS.rea}</dd>
              </div>
              <div>
                <dt className="inline text-white/90">ATECO: </dt>
                <dd className="inline">{BUSINESS.ateco}</dd>
              </div>
              <div>
                <dt className="inline text-white/90">Inizio attività: </dt>
                <dd className="inline">{BUSINESS.foundedDate}</dd>
              </div>
              <div>
                <dt className="inline text-white/90">PEC: </dt>
                <dd className="inline break-all">{BUSINESS.pec}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 md:flex-row md:items-center">
          <p className="type-sm text-[var(--ink-on-deep-muted)]">
            {BUSINESS.legalName}. Tutti i diritti riservati.
          </p>
          <p className="type-sm max-w-[60ch] text-[var(--ink-on-deep-muted)]">
            Anteprima dimostrativa realizzata su dati camerali e di settore
            pubblici; le fotografie illustrative possono essere sostituite con
            scatti reali dei cantieri al lancio ufficiale.
          </p>
        </div>
      </div>
    </footer>
  );
}
