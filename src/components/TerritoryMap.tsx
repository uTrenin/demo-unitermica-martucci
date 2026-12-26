'use client';

import { useState } from 'react';
import { TERRITORY_ZONES, type ZoneId } from '@/data/business';

interface TerritoryMapProps {
  onChooseZone?: (zoneId: ZoneId) => void;
}

export default function TerritoryMap({ onChooseZone }: TerritoryMapProps) {
  const [selectedId, setSelectedId] = useState<ZoneId>('carovigno');
  const activeZone =
    TERRITORY_ZONES.find((zone) => zone.id === selectedId) ?? TERRITORY_ZONES[0];

  return (
    <div className="bg-[var(--bg-subtle)] p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[var(--line)]">
        <h3 className="font-[family-name:var(--font-display)] type-body font-semibold text-[var(--ink-primary)]">
          Copertura nell&apos;Alto Salento
        </h3>
        <span className="type-sm text-[var(--ink-muted)]">
          Seleziona una località
        </span>
      </div>

      <div className="mt-5 overflow-hidden bg-[#dce8ec]">
        <svg
          viewBox="0 0 500 320"
          role="img"
          aria-label="Mappa interattiva dell'area operativa di Uni Termica tra Carovigno, la costa adriatica, Ostuni, San Vito dei Normanni e Brindisi"
          className="h-auto w-full block"
        >
          {/* Adriatic sea background */}
          <rect width="500" height="320" fill="#d3e3e9" />

          {/* Stylized coastline & Alto Salento landmass */}
          <path
            d="M 0 68 C 58 62, 118 52, 174 58 C 228 64, 266 78, 304 92 C 344 106, 376 122, 412 152 C 446 180, 476 206, 500 220 L 500 320 L 0 320 Z"
            fill="#f6f8f9"
            stroke="#b7cad1"
            strokeWidth="1.5"
          />

          {/* Subtle elevation/olive plain contours */}
          <path
            d="M 0 185 C 88 176, 152 192, 224 218 C 296 244, 368 258, 464 268"
            fill="none"
            stroke="#e1eaed"
            strokeWidth="1.2"
          />
          <path
            d="M 0 245 C 110 236, 198 254, 294 278 C 362 296, 430 302, 500 300"
            fill="none"
            stroke="#e1eaed"
            strokeWidth="1.2"
          />

          {/* Primary road links from Carovigno hub */}
          {TERRITORY_ZONES.filter((z) => !z.isHub).map((zone) => {
            const isActive = zone.id === selectedId;
            return (
              <line
                key={`line-${zone.id}`}
                x1={245}
                y1={162}
                x2={zone.x}
                y2={zone.y}
                stroke={isActive ? '#0b556b' : '#9eb4bd'}
                strokeWidth={isActive ? 2.4 : 1.2}
                strokeDasharray={isActive ? 'none' : '4 4'}
              />
            );
          })}

          {/* Sea label */}
          <text
            x="382"
            y="56"
            fill="#475863"
            fontSize="14"
            fontFamily="var(--font-sans)"
            fontWeight="500"
          >
            Mare Adriatico
          </text>

          {/* Interactive zone nodes */}
          {TERRITORY_ZONES.map((zone) => {
            const isActive = zone.id === selectedId;
            return (
              <g
                key={zone.id}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`Visualizza copertura per ${zone.name}`}
                onClick={() => setSelectedId(zone.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedId(zone.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {/* Larger hit target */}
                <circle cx={zone.x} cy={zone.y} r="20" fill="transparent" />

                {isActive && (
                  <circle
                    cx={zone.x}
                    cy={zone.y}
                    r="13"
                    fill="rgba(11, 85, 107, 0.16)"
                  />
                )}

                <circle
                  cx={zone.x}
                  cy={zone.y}
                  r={zone.isHub ? 7.5 : 5.5}
                  fill={isActive ? '#0b556b' : '#ffffff'}
                  stroke="#0b556b"
                  strokeWidth={isActive ? 2.5 : 2}
                />

                <text
                  x={zone.x + zone.labelOffsetX}
                  y={zone.y + zone.labelOffsetY}
                  textAnchor={zone.textAnchor}
                  fill={isActive ? '#0e171d' : '#475863'}
                  fontSize="14"
                  fontFamily="var(--font-sans)"
                  fontWeight={isActive || zone.isHub ? '700' : '500'}
                >
                  {zone.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active locality details */}
      <div className="mt-6 border-t border-[var(--line)] pt-5">
        <p className="font-[family-name:var(--font-display)] type-body font-semibold text-[var(--ink-primary)]">
          {activeZone.name}
        </p>
        <p className="type-sm mt-2 text-[var(--ink-muted)]">
          {activeZone.coverageNote}
        </p>
        <p className="type-sm mt-2 text-[var(--ink-primary)]">
          {activeZone.typicalWork}
        </p>
        {onChooseZone && (
          <button
            type="button"
            onClick={() => onChooseZone(activeZone.id)}
            className="ui-transition type-sm mt-4 inline-flex items-center font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/50 underline-offset-4 hover:text-[var(--accent-hover)]"
          >
            Usa {activeZone.shortLabel} nel configuratore
          </button>
        )}
      </div>
    </div>
  );
}
