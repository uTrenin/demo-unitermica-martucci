'use client';

import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS } from '@/data/business';

const NAV_LINKS = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#clienti', label: 'Ville e strutture' },
  { href: '#preventivo', label: 'Preventivo guidato' },
  { href: '#territorio', label: 'Territorio' },
  { href: '#domande', label: 'Domande' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isLightBar = scrolled || menuOpen;

  return (
    <header
      className={`ui-transition fixed inset-x-0 top-0 z-50 border-b ${
        isLightBar
          ? 'border-[var(--line)] bg-[#f6f8f9]/95 text-[var(--ink-primary)] backdrop-blur-md'
          : 'border-transparent bg-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a
          href="#inizio"
          onClick={() => setMenuOpen(false)}
          className="font-[family-name:var(--font-display)] shrink-0 text-[1.45rem] font-bold tracking-[-0.035em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {BUSINESS.brandName}
        </a>

        <nav
          aria-label="Navigazione principale"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`ui-transition type-sm shrink-0 font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                isLightBar
                  ? 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className={`ui-transition type-sm tabular-nums inline-flex shrink-0 items-center gap-2 border-b pb-0.5 font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
              isLightBar
                ? 'border-[var(--accent)] text-[var(--accent)] hover:text-[var(--accent-hover)]'
                : 'border-white/70 text-white hover:border-white'
            }`}
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>338 914 1775</span>
          </a>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
          onClick={() => setMenuOpen((open) => !open)}
          className={`ui-transition inline-flex h-11 w-11 items-center justify-center rounded-sm border lg:hidden ${
            isLightBar
              ? 'border-[var(--line)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
              : 'border-white/35 text-white hover:bg-white/10'
          }`}
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="menu-mobile"
          className="border-t border-[var(--line)] bg-[#f6f8f9] px-5 pb-6 pt-3 text-[var(--ink-primary)] lg:hidden"
        >
          <nav aria-label="Navigazione mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="ui-transition type-body border-b border-[var(--line)] py-3.5 font-medium text-[var(--ink-primary)] hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="ui-transition type-body tabular-nums mt-4 inline-flex items-center justify-center gap-2 bg-[var(--accent)] px-5 py-3 font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
