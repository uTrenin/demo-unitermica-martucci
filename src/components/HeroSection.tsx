import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="inizio"
      className="relative flex min-h-[100dvh] w-full items-end overflow-hidden bg-[var(--bg-deep)]"
    >
      <Image
        src="/images/hero-clima-puglia.jpg"
        alt="Interno luminoso di abitazione pugliese in pietra chiara affacciata sugli ulivi con climatizzazione integrata"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Focused directional scrim for crisp AA+ contrast while preserving Puglian daylight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(12, 33, 42, 0.5) 0%, rgba(12, 33, 42, 0.24) 36%, rgba(12, 33, 42, 0.68) 68%, rgba(12, 33, 42, 0.9) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-14 pt-32 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="hero-rise max-w-[960px]">
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.98] font-bold tracking-[-0.04em] text-white">
            Clima e calore su misura per la tua casa a Carovigno
          </h1>

          <p className="type-body mt-6 max-w-[54ch] text-white/92">
            Dal 2002 Franco Martucci progetta, installa e assiste caldaie,
            climatizzatori, pompe di calore e impianti termici tra Carovigno e
            l&apos;Alto Salento.
          </p>

          <div className="mt-8">
            <a
              href="#preventivo"
              className="ui-transition type-body inline-flex items-center gap-2.5 bg-[var(--accent)] px-5 py-3.5 font-semibold whitespace-nowrap text-white hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-3 sm:px-7"
            >
              <span>Richiedi intervento o preventivo</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
