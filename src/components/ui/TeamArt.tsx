import type { ReactNode } from 'react';

// Small drawings for the team cards, one per discipline. All decorative.

function Pedestal({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 160" className="w-full">
      <defs>
        <linearGradient id={`${id}-side`} x1="0" x2="1">
          <stop stopColor="#a9b8ff" />
          <stop offset="0.5" stopColor="#dbe3ff" />
          <stop offset="1" stopColor="#9fb0fb" />
        </linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#d3dcff" />
          <stop offset="1" stopColor="#f3f6ff" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="144" rx="70" ry="12" fill="#3045ff" fillOpacity="0.08" />
      <path d="M14 122v10c0 10 30 18 66 18s66-8 66-18v-10z" fill={`url(#${id}-side)`} />
      <ellipse cx="80" cy="122" rx="66" ry="18" fill={`url(#${id}-top)`} />
      {children}
    </svg>
  );
}

export function LaptopArt() {
  return (
    <Pedestal id="team-laptop">
      <defs>
        <linearGradient id="team-laptop-screen" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#263274" />
          <stop offset="1" stopColor="#101532" />
        </linearGradient>
      </defs>
      <ellipse cx="86" cy="122" rx="52" ry="9" fill="#3045ff" fillOpacity="0.18" />
      <path d="M31 103v4l28 17 86-15v-4z" fill="#7f8edb" />
      <path d="M31 103l86-13 28 15-86 15z" fill="#ccd5fa" />
      <path d="M45 104l68-10 13 7-68 11z" fill="#5c6bc0" />
      <path d="M82 114l18-3 8 4-18 3z" fill="#aebaf0" />
      <g transform="matrix(0.98 -0.147 0.1 0.99 21 38)">
        <rect width="88" height="66" rx="6" fill="#8b9ae6" />
        <rect x="1.5" y="1.5" width="85" height="63" rx="5" fill="#0d1230" />
        <rect x="5" y="5" width="78" height="55" rx="3" fill="url(#team-laptop-screen)" />
        <path d="M32 22L21 33l11 11M56 22l11 11-11 11M48 18l-8 30" fill="none" stroke="#93a4ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Pedestal>
  );
}

export function AndroidArt() {
  return (
    <Pedestal id="team-android">
      <defs>
        <linearGradient id="team-android-screen" x1="0" y1="0" x2="0.6" y2="1">
          <stop stopColor="#0b4b5c" />
          <stop offset="1" stopColor="#079a6d" />
        </linearGradient>
      </defs>
      <ellipse cx="82" cy="123" rx="36" ry="8" fill="#0b4b5c" fillOpacity="0.2" />
      <g transform="matrix(0.98 0.06 -0.12 0.99 58 14)">
        <rect x="5" y="1" width="58" height="108" rx="12" fill="#5f78ff" />
        <rect width="58" height="108" rx="12" fill="#101532" />
        <rect x="3.5" y="3.5" width="51" height="101" rx="9" fill="url(#team-android-screen)" />
        <rect x="21" y="7" width="16" height="4" rx="2" fill="#101532" />
        <g fill="#fff">
          <path d="M12 62a17 17 0 0134 0z" />
          <path d="M17.500 41l5 8M40.500 41l-5 8" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" />
        </g>
        <circle cx="22" cy="55" r="1.900" fill="#0b5f60" />
        <circle cx="36" cy="55" r="1.900" fill="#0b5f60" />
      </g>
    </Pedestal>
  );
}

const swatches = [
  { angle: -30, cells: ['#f0a6d4', '#d6459a', '#a92d75'] },
  { angle: -6, cells: ['#c3b1fb', '#7a4df0', '#5527c9'] },
  { angle: 18, cells: ['#a8c4ff', '#3f7bff', '#3045ff'] },
];

export function SwatchArt() {
  return (
    <Pedestal id="team-swatch">
      <ellipse cx="76" cy="123" rx="40" ry="8" fill="#5527c9" fillOpacity="0.16" />
      {swatches.map(({ angle, cells }) => (
        <g key={angle} transform={`rotate(${angle} 70 114)`}>
          <rect x="55" y="25" width="32" height="98" rx="6" fill="#b9c4f2" />
          <rect x="53" y="24" width="32" height="98" rx="6" fill="#fff" />
          {cells.map((cell, i) => (
            <rect key={cell} x="57" y={29 + i * 24} width="24" height="21" rx="3" fill={cell} />
          ))}
        </g>
      ))}
      <circle cx="70" cy="113" r="4.500" fill="#8b9ae6" />
      <g transform="rotate(24 124 90)">
        <path d="M119.500 50q4.500-7 9 0v62l-4.500 13-4.500-13z" fill="#1f2546" />
        <path d="M119.500 104h9v8l-4.500 13-4.500-13z" fill="#6573b8" />
        <rect x="125.500" y="58" width="1.800" height="38" rx="0.900" fill="#7785cf" />
      </g>
    </Pedestal>
  );
}

const bars = [
  { height: 26, front: '#9d86f7', side: '#7a5fe0', top: '#c9bcfd' },
  { height: 40, front: '#7f7cfa', side: '#5d59dd', top: '#bab9ff' },
  { height: 57, front: '#5a6dff', side: '#3d4fe0', top: '#aab5ff' },
  { height: 76, front: '#3b86ff', side: '#2166d8', top: '#a3c8ff' },
];

export function GrowthArt() {
  return (
    <Pedestal id="team-growth">
      <ellipse cx="82" cy="123" rx="50" ry="8" fill="#3045ff" fillOpacity="0.16" />
      {bars.map(({ height, front, side, top }, i) => {
        const x = 32 + i * 24;
        const y = 121 - height;
        return (
          <g key={height}>
            <path d={`M${x + 16} ${y}l5-5v${height}l-5 5z`} fill={side} />
            <path d={`M${x} ${y}l5-5h16l-5 5z`} fill={top} />
            <rect x={x} y={y} width="16" height={height} fill={front} />
          </g>
        );
      })}
      <path d="M28 78C54 74 76 56 98 27" fill="none" stroke="#3045ff" strokeWidth="6" strokeLinecap="round" />
      <path d="M110 12l-3 25-20-14z" fill="#3045ff" stroke="#3045ff" strokeWidth="3" strokeLinejoin="round" />
    </Pedestal>
  );
}
