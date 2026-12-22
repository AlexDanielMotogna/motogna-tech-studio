import { CSSProperties } from 'react';

// Pale drawings in the corners of the service cards. All decorative.

/** Admin window seen from the side; the matrix maps the flat drawing onto that perspective. */
export function SoftwareArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 400"
      width={320}
      height={400}
      className="absolute left-0 top-0 max-w-none origin-top-left overflow-visible drop-shadow-[0_24px_28px_rgba(48,69,255,0.28)]"
      style={{ transform: 'matrix3d(0.534062, -0.14671, 0, -0.000406, -0.075012, 0.539967, 0, -0.000206, 0, 0, 1, 0, 26.612112, 52.595805, 0, 1)' }}
    >
      <defs>
        <linearGradient id="software-plate" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#9fb0ff" />
          <stop offset="1" stopColor="#c3ceff" />
        </linearGradient>
        <linearGradient id="software-blue" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3045ff" />
          <stop offset="1" stopColor="#5f78ff" />
        </linearGradient>
      </defs>
      <rect x="92" y="0" width="196" height="120" rx="16" fill="url(#software-plate)" />
      <rect x="66" y="220" width="242" height="172" rx="16" fill="#d5ddff" />
      <rect x="10" y="28" width="300" height="332" rx="16" fill="#f8faff" stroke="#fff" strokeWidth="2" />
      <circle cx="30" cy="50" r="6" fill="#8d6bff" />
      <circle cx="49" cy="50" r="6" fill="#0b9fb8" />
      <circle cx="68" cy="50" r="6" fill="#3045ff" />
      <rect x="20" y="82" width="62" height="252" rx="8" fill="url(#software-blue)" />
      <rect x="31" y="98" width="38" height="12" rx="6" fill="#fff" />
      {[138, 172, 206, 240].map((y) => (
        <g key={y} fill="#fff" fillOpacity="0.75">
          <circle cx="34" cy={y} r="4" />
          <rect x="34" y={y - 2} width="30" height="4" rx="2" />
        </g>
      ))}
      <rect x="112" y="78" width="132" height="8" rx="4" fill="#d5ddff" />
      <rect x="112" y="98" width="76" height="8" rx="4" fill="#d5ddff" />
      <circle cx="275" cy="66" r="16" fill="#d5ddff" />
      <circle cx="275" cy="61" r="5.5" fill="#5f78ff" />
      <path d="M264 77a11 9 0 0122 0z" fill="#5f78ff" />
      {[28, 42, 54, 64, 92].map((height, i) => (
        <rect
          key={height}
          x={134 + i * 33}
          y={206 - height}
          width="19"
          height={height}
          rx="3"
          fill="url(#software-blue)"
          style={{ transitionDelay: `${200 + i * 80}ms` } as CSSProperties}
          className="origin-bottom transition-transform duration-700 ease-out [transform-box:fill-box] group-data-[inview=false]:scale-y-0"
        />
      ))}
      <rect x="108" y="206" width="190" height="1.5" fill="#d5ddff" />
      <rect x="100" y="228" width="198" height="120" rx="12" fill="#fff" />
      {[256, 308].map((y) => (
        <g key={y} fill="#d5ddff">
          <circle cx="126" cy={y + 6} r="12" fill="#b3c0ff" />
          <rect x="152" y={y - 4} width="112" height="8" rx="4" />
          <rect x="152" y={y + 12} width="76" height="8" rx="4" />
        </g>
      ))}
    </svg>
  );
}

const corner = 'pointer-events-none absolute right-0 top-0 -z-10 transition-transform duration-500 ease-out motion-reduce:transition-none';
const fade = 'mask-[linear-gradient(#000_35%,transparent)]';

export function GlobeArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 110" fill="none" stroke="#8fe5cf" strokeWidth="1.5" className={`${corner} ${fade} w-32 group-hover:rotate-6`}>
      <circle cx="74" cy="82" r="70" />
      <ellipse cx="74" cy="82" rx="28" ry="70" />
      <path d="M74 12v140M14 46c36 20 84 20 120 0M4 82h140" />
    </svg>
  );
}

export function LayersArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 110" className={`${corner} right-4 top-3 w-17`}>
      {[44, 0].map((y) => (
        <g key={y} className={y ? '' : 'transition-transform duration-500 ease-out group-hover:-translate-y-1.5'}>
          <path d={`M4 ${y + 27}v8q0 3 4 5l37 19q5 2.5 10 0l37-19q4-2 4-5v-8z`} fill={y ? '#d3c7fa' : '#b9a6f6'} />
          <path d={`M45 ${y + 4}q5-2.5 10 0l37 19q8 4 0 8l-37 19q-5 2.5-10 0l-37-19q-8-4 0-8z`} fill={y ? '#e3dbfd' : '#d0c3fb'} />
        </g>
      ))}
    </svg>
  );
}

export function BrowserArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 100" className={`${corner} ${fade} top-4 w-32 group-hover:-translate-x-1.5`}>
      <g transform="rotate(-4 60 50)">
        <path d="M14 10h120v110H4V20a10 10 0 0110-10z" fill="#ffeeda" />
        <path d="M14 10h120v20H4V20a10 10 0 0110-10z" fill="#ffd9b3" />
        <g fill="#fff"><circle cx="15" cy="20" r="3.5" /><circle cx="26" cy="20" r="3.5" /><circle cx="37" cy="20" r="3.5" /></g>
        <g fill="#ffd9b3"><rect x="16" y="42" width="62" height="6" rx="3" /><rect x="16" y="54" width="46" height="6" rx="3" /><rect x="88" y="42" width="40" height="50" rx="4" /></g>
      </g>
    </svg>
  );
}

export function PhoneArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 90 150" className={`${corner} ${fade} right-4 top-4 w-[4.5rem] group-hover:-translate-y-1.5`}>
      <g transform="skewX(-9) translate(22 0)">
        <rect x="8" y="3" width="62" height="160" rx="13" fill="#f3a9d3" />
        <rect x="3" y="3" width="62" height="160" rx="13" fill="#fbd3e8" stroke="#f6b4d8" strokeWidth="4" />
        <path d="M21 4h26v4q0 5-5 5H26q-5 0-5-5z" fill="#f3a9d3" />
      </g>
    </svg>
  );
}
