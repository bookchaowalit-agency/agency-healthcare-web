import { site } from '@/lib/site';

// Healthcare identity (DESIGN.md "Identity"): a clinical chart. The mark is a chart cross — a teal
// cross with a coral pulse trace running through it. The hero art is a chart clipboard: a trace on
// chart paper, the scope as a checked order list and a dashed review boundary. Decorative only:
// no readings, values or patient data.

export function BrandMark({ className = 'brand-mark' }: { className?: string }) {
  return (
    <svg className={`${className} hc-mark`} viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" focusable="false">
      <path d="M16 3h12v13h13v12H28v13H16V28H3V16h13Z" className="hc-mark-cross" />
      <path d="M1 23h11l3-7 5 14 4-11 3 4h16" className="hc-mark-pulse" />
    </svg>
  );
}

export function HeroArt() {
  const scope = site.scopeLabels.slice(0, 4);
  const gridX = Array.from({ length: 21 }, (_, index) => 40 + index * 20);
  const gridY = Array.from({ length: 6 }, (_, index) => 60 + index * 20);
  return (
    <div className="hc-art" aria-hidden="true">
      <svg viewBox="0 0 520 470" role="presentation" focusable="false">
        {/* Clipboard and clip. */}
        <rect x="12" y="22" width="496" height="440" rx="14" className="hc-board" />
        <rect x="28" y="40" width="464" height="406" rx="4" className="hc-sheet" />
        <rect x="200" y="8" width="120" height="34" rx="8" className="hc-clip" />
        <circle cx="260" cy="25" r="6" className="hc-clip-hole" />

        {/* Chart paper with a trace. */}
        {gridX.map((x) => <path key={`x${x}`} d={`M${x} 60 V160`} className={x % 100 === 40 ? 'hc-grid hc-grid-major' : 'hc-grid'} />)}
        {gridY.map((y) => <path key={`y${y}`} d={`M40 ${y} H480`} className={y === 60 || y === 160 ? 'hc-grid hc-grid-major' : 'hc-grid'} />)}
        <polyline points="40,118 92,118 104,108 114,118 140,118 150,72 162,146 172,110 186,118 250,118 262,108 272,118 298,118 308,72 320,146 330,110 344,118 408,118 420,108 430,118 452,118 462,80 472,140 480,118" className="hc-trace" />
        <text x="40" y="184" className="hc-label">SAFETY FIRST / EVIDENCE NEXT</text>

        {/* Orders: the scope, each with a check box. */}
        {scope.map((label, index) => (
          <g key={label} transform={`translate(40 ${206 + index * 40})`}>
            <rect width="22" height="22" rx="4" className="hc-box" />
            <path d="M5 11.5l4.5 4.5 8-10" className="hc-tick" />
            <text x="34" y="16" className="hc-text">{label}</text>
            <path d="M34 30 H262" className="hc-rule" />
          </g>
        ))}

        {/* Review boundary: a dashed box with the qualified-review shield. */}
        <g className="hc-review">
        <rect x="292" y="200" width="188" height="152" rx="10" className="hc-boundary" />
        <rect x="304" y="190" width="132" height="22" className="hc-boundary-gap" />
        <text x="310" y="206" className="hc-label hc-label-accent">REVIEW BOUNDARY</text>
        <path d="M386 232 l34 12 v26 c0 22 -16 36 -34 44 c-18 -8 -34 -22 -34 -44 v-26 Z" className="hc-shield" />
        <path d="M371 276 l10 10 20 -24" className="hc-shield-tick" />
        </g>

        <path d="M40 392 H480" className="hc-rule" />
        <text x="40" y="420" className="hc-label">qualified review boundary</text>
        <circle cx="468" cy="416" r="6" className="hc-dot" />
      </svg>
    </div>
  );
}
