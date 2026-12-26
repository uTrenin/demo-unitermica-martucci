export default function ClimaElevationSvg() {
  return (
    <svg
      viewBox="0 0 900 600"
      role="img"
      aria-label="Sezione tecnica architettonica di un impianto di climatizzazione inverter e canalizzato con distribuzione silenziosa dell'aria in un ambiente in pietra pugliese"
      className="block h-full w-full bg-[#ebf0f2]"
    >
      <defs>
        <pattern
          id="clima-grid"
          width="30"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 30 0 L 0 0 0 30"
            fill="none"
            stroke="#0e171d"
            strokeOpacity="0.045"
            strokeWidth="1"
          />
        </pattern>
        <pattern
          id="stone-cut"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="16"
            stroke="#0e171d"
            strokeOpacity="0.1"
            strokeWidth="1.5"
          />
        </pattern>
        <linearGradient id="sky-ext" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d3e3e9" />
          <stop offset="100%" stopColor="#edf3f5" />
        </linearGradient>
        <linearGradient id="cool-stream" x1="0" y1="0" x2="1" y2="0.45">
          <stop offset="0%" stopColor="#0b556b" stopOpacity="0.72" />
          <stop offset="65%" stopColor="#0b556b" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0b556b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cool-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b556b" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0b556b" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Architectural drawing sheet */}
      <rect width="900" height="600" fill="#ebf0f2" />
      <rect width="900" height="600" fill="url(#clima-grid)" />

      {/* Outer terrace sky backdrop */}
      <rect x="654" y="132" width="186" height="332" fill="url(#sky-ext)" />
      {/* Subtle terrace olive foliage silhouette */}
      <ellipse cx="792" cy="348" rx="44" ry="30" fill="#b8c9c4" opacity="0.65" />
      <ellipse cx="820" cy="322" rx="34" ry="26" fill="#adc0bb" opacity="0.55" />
      <line x1="794" y1="365" x2="794" y2="464" stroke="#7d908b" strokeWidth="4" />

      {/* Room interior backdrop */}
      <rect x="92" y="132" width="528" height="332" fill="#f9fbfc" />

      {/* Subtle room ceiling plenum / ducted zone */}
      <rect x="92" y="88" width="562" height="44" fill="#e1e8ec" />
      <rect x="116" y="102" width="388" height="22" fill="#cfdbe0" stroke="#0b556b" strokeOpacity="0.35" strokeWidth="1.2" />
      <path d="M 116 113 L 504 113" stroke="#0b556b" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="6 6" />

      {/* Structural ceiling slab & floor */}
      <rect x="60" y="64" width="600" height="24" fill="url(#stone-cut)" stroke="#0e171d" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="60" y="464" width="780" height="36" fill="url(#stone-cut)" stroke="#0e171d" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Left interior limestone wall */}
      <rect x="60" y="88" width="32" height="376" fill="url(#stone-cut)" stroke="#0e171d" strokeOpacity="0.35" strokeWidth="1.5" />
      {/* Right exterior limestone wall with opening */}
      <rect x="620" y="88" width="34" height="106" fill="url(#stone-cut)" stroke="#0e171d" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="620" y="400" width="34" height="64" fill="url(#stone-cut)" stroke="#0e171d" strokeOpacity="0.35" strokeWidth="1.5" />
      {/* Slim black architectural glazing frame */}
      <rect x="633" y="194" width="8" height="206" fill="#0e171d" opacity="0.72" />
      <line x1="637" y1="194" x2="637" y2="400" stroke="#d3e3e9" strokeWidth="1.5" opacity="0.65" />

      {/* Quiet interior furniture silhouettes */}
      {/* Low Puglian linen bed/sofa profile */}
      <rect x="330" y="392" width="212" height="58" fill="#e6ecef" stroke="#0e171d" strokeOpacity="0.22" strokeWidth="1.2" />
      <rect x="330" y="370" width="26" height="80" fill="#dce4e8" stroke="#0e171d" strokeOpacity="0.22" strokeWidth="1.2" />
      <rect x="364" y="380" width="66" height="16" rx="2" fill="#ffffff" stroke="#0e171d" strokeOpacity="0.18" strokeWidth="1.2" />
      <rect x="348" y="450" width="12" height="14" fill="#0e171d" opacity="0.25" />
      <rect x="514" y="450" width="12" height="14" fill="#0e171d" opacity="0.25" />
      {/* Minimal side table */}
      <rect x="268" y="410" width="44" height="54" fill="none" stroke="#0e171d" strokeOpacity="0.25" strokeWidth="1.2" />

      {/* Recessed linear ceiling diffuser */}
      <rect x="242" y="128" width="214" height="8" fill="#0c212a" />
      <line x1="252" y1="132" x2="446" y2="132" stroke="#6ab3c7" strokeWidth="1.5" />

      {/* Sleek matte-white high-wall inverter unit (left wall) */}
      <g>
        <rect
          x="98"
          y="170"
          width="74"
          height="32"
          rx="4"
          fill="#ffffff"
          stroke="#0e171d"
          strokeWidth="1.8"
        />
        <line x1="104" y1="194" x2="164" y2="194" stroke="#0b556b" strokeWidth="2.4" />
        <line x1="104" y1="181" x2="164" y2="181" stroke="#0e171d" strokeOpacity="0.16" strokeWidth="1" />
      </g>

      {/* Insulated refrigerant conduit path through wall/ceiling to outdoor heat pump */}
      <path
        d="M 104 170 L 104 113 L 602 113 L 637 113 L 637 424 L 682 424"
        fill="none"
        stroke="#0b556b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 104 170 L 104 113 L 602 113 L 637 113 L 637 424 L 682 424"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1"
        strokeDasharray="6 8"
      />

      {/* Outdoor inverter heat pump condenser on terrace */}
      <g>
        <rect x="682" y="366" width="84" height="90" rx="3" fill="#ffffff" stroke="#0e171d" strokeWidth="1.8" />
        <rect x="682" y="456" width="18" height="8" fill="#0e171d" opacity="0.6" />
        <rect x="748" y="456" width="18" height="8" fill="#0e171d" opacity="0.6" />
        <circle cx="718" cy="410" r="26" fill="#ebf0f2" stroke="#0b556b" strokeWidth="1.6" />
        <circle cx="718" cy="410" r="5" fill="#0b556b" />
        <path
          d="M 718 386 C 728 394, 728 404, 718 410 C 708 404, 708 394, 718 386 Z M 741 410 C 733 420, 723 420, 718 410 C 723 400, 733 400, 741 410 Z M 718 434 C 708 426, 708 416, 718 410 C 728 416, 728 426, 718 434 Z M 695 410 C 703 400, 713 400, 718 410 C 713 420, 703 420, 695 410 Z"
          fill="#0b556b"
          opacity="0.22"
        />
        <line x1="752" y1="380" x2="758" y2="380" stroke="#0e171d" strokeOpacity="0.3" strokeWidth="1.5" />
        <line x1="752" y1="388" x2="758" y2="388" stroke="#0e171d" strokeOpacity="0.3" strokeWidth="1.5" />
        <line x1="752" y1="396" x2="758" y2="396" stroke="#0e171d" strokeOpacity="0.3" strokeWidth="1.5" />
      </g>

      {/* Laminar airflow fan shading */}
      <path
        d="M 168 192 C 260 200, 390 245, 515 335 L 430 375 C 330 285, 240 228, 160 202 Z"
        fill="url(#cool-fill)"
      />

      {/* Crisp laminar airflow curves from inverter unit */}
      <path
        d="M 170 190 C 260 194, 368 214, 520 264"
        fill="none"
        stroke="url(#cool-stream)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 166 196 C 248 218, 350 258, 488 320"
        fill="none"
        stroke="url(#cool-stream)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 160 201 C 228 242, 316 294, 424 358"
        fill="none"
        stroke="url(#cool-stream)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Soft downward circulation from ceiling linear diffuser */}
      <path
        d="M 294 144 C 294 188, 286 216, 268 242"
        fill="none"
        stroke="#0b556b"
        strokeOpacity="0.32"
        strokeWidth="1.6"
        strokeDasharray="5 5"
      />
      <path
        d="M 352 144 C 352 192, 356 226, 372 256"
        fill="none"
        stroke="#0b556b"
        strokeOpacity="0.38"
        strokeWidth="1.6"
        strokeDasharray="5 5"
      />
      <path
        d="M 412 144 C 416 190, 434 222, 464 248"
        fill="none"
        stroke="#0b556b"
        strokeOpacity="0.32"
        strokeWidth="1.6"
        strokeDasharray="5 5"
      />

      {/* Callout leader lines and clean Italian architectural labels */}
      <g fontFamily="var(--font-sans)" fontSize="16" fill="#0e171d">
        {/* Canalizzazione controsoffitto */}
        <line x1="350" y1="102" x2="350" y2="44" stroke="#0b556b" strokeWidth="1.2" />
        <circle cx="350" cy="102" r="3" fill="#0b556b" />
        <text x="360" y="47" fontWeight="600">
          Canalizzazione a soffitto
        </text>

        {/* Unità interna */}
        <line x1="136" y1="204" x2="136" y2="278" stroke="#0b556b" strokeWidth="1.2" />
        <circle cx="136" cy="204" r="3" fill="#0b556b" />
        <text x="116" y="302" fontWeight="600">
          Unità interna
        </text>
        <text x="116" y="324" fill="#475863" fontSize="15">
          silenziosa
        </text>

        {/* Flusso uniforme */}
        <text x="415" y="294" fill="#0b556b" fontWeight="600" fontSize="16">
          Diffusione uniforme
        </text>

        {/* Linea coibentata */}
        <line x1="637" y1="164" x2="672" y2="164" stroke="#0b556b" strokeWidth="1.2" />
        <circle cx="637" cy="164" r="3" fill="#0b556b" />
        <text x="682" y="169" fontWeight="600">
          Linea coibentata
        </text>

        {/* Unità esterna */}
        <line x1="726" y1="366" x2="726" y2="288" stroke="#0b556b" strokeWidth="1.2" />
        <circle cx="726" cy="366" r="3" fill="#0b556b" />
        <text x="668" y="264" fontWeight="600">
          Unità esterna
        </text>
        <text x="668" y="284" fill="#475863" fontSize="15">
          inverter
        </text>

        {/* Sezione schematic caption bottom */}
        <text x="92" y="544" fontWeight="600" fill="#0e171d" fontSize="16">
          Schema di climatizzazione residenziale e per strutture ricettive
        </text>
        <text x="92" y="566" fill="#475863" fontSize="15">
          Integrazione discreta in ambienti in pietra locale con gestione inverter caldo e freddo
        </text>
      </g>
    </svg>
  );
}
