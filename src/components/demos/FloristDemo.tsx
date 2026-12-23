'use client';

import { CSSProperties, MouseEvent, useRef, useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import { useCurrentMonth } from '@/lib/today';
import { photo } from '@/lib/img';

const heading = 'text-[clamp(2.5rem,5.6vw,5rem)] leading-[1] [font-family:var(--font-display)]';
const GROUND = 660;
const MAX = 36;

type Kind = 'mohn' | 'margerite' | 'kornblume' | 'ringelblume' | 'zierlauch' | 'tulpe';
type Stem = { id: number; kind: Kind; x: number; angle: number; length: number };

// First and last month of flowering, 1 to 12
const kinds: { kind: Kind; name: string; price: number; color: string; from: number; to: number }[] = [
  { kind: 'tulpe', name: 'Tulpe', price: 2.5, color: '#ff6fa3', from: 4, to: 5 },
  { kind: 'zierlauch', name: 'Zierlauch', price: 4, color: '#8b46d6', from: 5, to: 6 },
  { kind: 'mohn', name: 'Mohn', price: 3, color: '#ee3a24', from: 5, to: 7 },
  { kind: 'margerite', name: 'Margerite', price: 2, color: '#ffffff', from: 5, to: 9 },
  { kind: 'kornblume', name: 'Kornblume', price: 2, color: '#3650e0', from: 6, to: 9 },
  { kind: 'ringelblume', name: 'Ringelblume', price: 2.5, color: '#ff9417', from: 6, to: 10 },
];
const byKind = Object.fromEntries(kinds.map((k) => [k.kind, k])) as Record<Kind, (typeof kinds)[number]>;

const first: Stem[] = [
  { id: 0, kind: 'mohn', x: 620, angle: 5, length: 262 },
  { id: 1, kind: 'margerite', x: 705, angle: -5, length: 165 },
  { id: 2, kind: 'zierlauch', x: 770, angle: 3, length: 430 },
  { id: 3, kind: 'ringelblume', x: 850, angle: -4, length: 270 },
  { id: 4, kind: 'kornblume', x: 905, angle: 5, length: 370 },
  { id: 5, kind: 'tulpe', x: 545, angle: -4, length: 190 },
  { id: 6, kind: 'margerite', x: 470, angle: 4, length: 120 },
  { id: 7, kind: 'mohn', x: 400, angle: -6, length: 170 },
];

const between = (min: number, max: number) => min + Math.random() * (max - min);

const around = (count: number, draw: (i: number) => React.ReactNode, offset = 0) =>
  Array.from({ length: count }, (_, i) => <g key={i} transform={`rotate(${(360 / count) * i + offset})`}>{draw(i)}</g>);

function Bloom({ kind }: { kind: Kind }) {
  switch (kind) {
    case 'mohn':
      return (
        <>
          {around(4, (i) => <path d="M0 0C-44-14-40-52-8-50Q0-44 8-50C40-52 44-14 0 0z" fill={i % 2 ? '#ff5a3c' : '#e2301a'} />)}
          <circle r="11" fill="#241019" />
          {around(10, () => <circle cy="-17" r="2.4" fill="#241019" />)}
        </>
      );
    case 'margerite':
      return (
        <>
          {around(15, () => <ellipse cy="-25" rx="5.6" ry="18" fill="#fff" />)}
          <circle r="12" fill="#ffc21a" />
          <circle r="6" fill="#f09a00" />
        </>
      );
    case 'kornblume':
      return (
        <>
          {around(9, () => <path d="M0 0L-10-32L-5-28L-3-39L0-31L4-39L5-28L10-32z" fill="#3650e0" />)}
          {around(8, () => <path d="M0 0L-3-15L3-15z" fill="#8b46d6" />, 20)}
        </>
      );
    case 'ringelblume':
      return (
        <>
          {around(16, () => <ellipse cy="-24" rx="6.5" ry="15" fill="#ff9417" />)}
          {around(12, () => <ellipse cy="-15" rx="5.500" ry="11" fill="#ffb52e" />, 12)}
          <circle r="8" fill="#a8480a" />
        </>
      );
    case 'zierlauch':
      return (
        <>
          {[[22, 38], [17, 27], [11, 16], [5, 6]].map(([count, radius], ring) => (
            <g key={radius}>{around(count, () => <path transform={`translate(0 -${radius})`} d="M0-7L2-2L7 0L2 2L0 7L-2 2L-7 0L-2-2z" fill={ring % 2 ? '#b07bf0' : '#8b46d6'} />, ring * 9)}</g>
          ))}
        </>
      );
    case 'tulpe':
      return (
        <>
          <path d="M-24-44Q-34 6 0 8Q34 6 24-44Q12-32 0-50Q-12-32-24-44z" fill="#ff6fa3" />
          <path d="M0-50Q20-20 0 8Q-20-20 0-50z" fill="#ffa1c4" />
        </>
      );
  }
}

function Meadow() {
  const svg = useRef<SVGSVGElement>(null);
  const nextId = useRef(first.length);
  const [stems, setStems] = useState(first);
  const [kind, setKind] = useState<Kind>('mohn');
  const [tied, setTied] = useState(false);
  const full = stems.length >= MAX;
  const total = stems.reduce((sum, s) => sum + byKind[s.kind].price, 0);

  const plant = (what: Kind, x: number, y: number) => {
    if (full || tied) return;
    const angle = between(-7, 7);
    const turn = (angle * Math.PI) / 180;
    const length = Math.max(60, (GROUND - y) / Math.cos(turn));
    setStems([...stems, { id: nextId.current++, kind: what, angle, length, x: x - length * Math.sin(turn) }]);
  };
  const click = (e: MouseEvent) => {
    const matrix = svg.current?.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    plant(kind, point.x, point.y);
  };
  const pick = (what: Kind) => {
    setKind(what);
    plant(what, between(360, 640), between(300, 520));
  };

  const place = (stem: Stem, i: number) => {
    if (!tied) return { x: stem.x, y: GROUND, angle: stem.angle, length: stem.length };
    const share = stems.length > 1 ? i / (stems.length - 1) - 0.5 : 0;
    return { x: 500, y: 590, angle: share * 76, length: 330 - Math.abs(share) * 90 - (i % 3) * 52 };
  };

  return (
    <section className="relative">
      <h1 className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-[96rem] px-5 pt-8 text-[clamp(3.1rem,8.6vw,8.5rem)] leading-[0.92] sm:px-8 lg:pt-12 [font-family:var(--font-display)]">
        <span className={`block ${tied ? 'max-w-[4em] lg:text-[6vw]' : 'max-w-[8.5em]'}`}>{tied ? 'Schöner Strauß.' : 'Tippen Sie, wo es blühen soll.'}</span>
      </h1>
      <svg ref={svg} onClick={click} viewBox="0 0 1000 640" preserveAspectRatio="xMidYMax slice" className={`relative block h-[42rem] w-full lg:h-[calc(100svh-14rem)] lg:min-h-[38rem] ${tied ? '' : 'cursor-crosshair'}`} aria-hidden="true">
        {stems.map((stem, i) => {
          const at = place(stem, i);
          return (
            <g key={stem.id} className="stem" style={{ transform: `translate(${at.x}px, ${at.y}px) rotate(${at.angle}deg)` }}>
              <path className="stalk" d="M0 0C5-33-5-66 0-100" style={{ transform: `scaleY(${at.length / 100})` }} fill="none" stroke="#2c7a45" strokeWidth="4.5" vectorEffect="non-scaling-stroke" />
              <g className="stalk" style={{ transform: `translateY(${-at.length * 0.42}px)` }}>
                <path className="bloom" d="M0 0Q26-8 34-34Q6-30 0 0zM0 14Q-24 8-34-16Q-8-14 0 14z" fill="#3f9a5b" />
              </g>
              <g className="stalk" style={{ transform: `translateY(${-at.length}px)` }}>
                <g className="bloom"><Bloom kind={stem.kind} /></g>
              </g>
            </g>
          );
        })}
        <g className="paper" data-tied={tied}>
          <path d="M470 622L372 408Q440 446 500 430T628 408L530 622Q500 634 470 622z" fill="#f7a8c4" />
          <path d="M530 622L628 408Q560 446 500 430L486 626Q510 632 530 622z" fill="#ec86ac" />
          <path d="M441 558Q500 576 559 558L551 580Q500 596 449 580z" fill="var(--ink)" />
        </g>
      </svg>

      <div className="relative bg-[#2c7a45] text-white">
        <div className="mx-auto flex max-w-[96rem] flex-wrap items-center justify-between gap-6 px-5 py-6 sm:px-8">
          <div className="flex flex-wrap gap-2">
            {kinds.map((k) => (
              <button key={k.kind} type="button" aria-pressed={kind === k.kind} disabled={tied || full} onClick={() => pick(k.kind)} className={`flex cursor-pointer items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-lg font-semibold disabled:cursor-default disabled:opacity-60 ${kind === k.kind ? 'bg-white text-[var(--ink)]' : 'bg-[#1f5c33]'}`}>
                <svg viewBox="-52 -56 104 104" className="h-9 w-9 rounded-full bg-[var(--bg)]" aria-hidden="true"><Bloom kind={k.kind} /></svg>
                {k.name}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="text-lg font-semibold tabular-nums" aria-live="polite">{stems.length} Stiele, € {total.toLocaleString('de-DE', { minimumFractionDigits: 2 })}</p>
            <button type="button" disabled={stems.length === 0} onClick={() => setTied(!tied)} className="cursor-pointer rounded-full bg-[#ffd23f] px-7 py-3.5 text-lg font-bold text-[var(--ink)] transition-transform active:scale-95 disabled:opacity-60">{tied ? 'Wieder lösen' : 'Strauß binden'}</button>
            <button type="button" onClick={() => { setStems([]); setTied(false); }} className="cursor-pointer text-lg font-semibold underline underline-offset-4">Leeren</button>
          </div>
        </div>
      </div>
    </section>
  );
}

const months = ['Jän', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

function Season() {
  const now = Number(useCurrentMonth().slice(5));
  const open = kinds.filter((k) => k.from <= now && k.to >= now);
  return (
    <section id="season" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[96rem] px-5 sm:px-8">
        <h2 className={`max-w-4xl ${heading}`}>Wir verkaufen nur, was gerade wächst.</h2>
        <p className="mt-6 max-w-2xl text-xl">
          {open.length ? `Jetzt auf dem Feld: ${open.map((k) => k.name).join(', ')}.` : 'Gerade ruht das Feld. Bis April binden wir Zweige, Beeren und Trockenblumen vom letzten Sommer.'}
        </p>
        <div className="mt-12 overflow-x-auto">
          <div className="min-w-[44rem]">
            <div className="grid grid-cols-[9rem_repeat(12,1fr)] text-lg font-semibold">
              <span />
              {months.map((m, i) => <span key={m} className={`rounded-full py-1 text-center ${i + 1 === now ? 'bg-[var(--ink)] text-white' : ''}`}>{m}</span>)}
            </div>
            {kinds.map((k) => (
              <div key={k.kind} className="mt-3 grid grid-cols-[9rem_repeat(12,1fr)] items-center">
                <span className="text-lg font-semibold">{k.name}</span>
                <span className="flex h-14 items-center justify-between rounded-full bg-[var(--surface-alt)] px-1.5" style={{ gridColumn: `${k.from + 1} / ${k.to + 2}` }}>
                  {Array.from({ length: k.to - k.from + 1 }, (_, i) => <svg key={i} viewBox="-52 -56 104 104" className="mx-auto h-11 w-11" aria-hidden="true"><Bloom kind={k.kind} /></svg>)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const rhythms = [{ name: 'Jede Woche', count: 4 }, { name: 'Alle zwei Wochen', count: 2 }, { name: 'Einmal im Monat', count: 1 }];
const sizes = [{ name: 'Klein', price: 24 }, { name: 'Mittel', price: 36 }, { name: 'Üppig', price: 54 }];

function Subscription() {
  const [rhythm, setRhythm] = useState(1);
  const [size, setSize] = useState(1);
  const [sent, setSent] = useState(false);
  const option = (active: boolean) => `cursor-pointer rounded-full px-6 py-3.5 text-lg font-semibold ${active ? 'bg-[var(--ink)] text-white' : 'bg-white'}`;
  return (
    <section id="subscription" className="grid lg:grid-cols-[1fr_1.2fr]">
      <div className="relative min-h-[26rem] lg:min-h-[46rem]">
        <Image src={photo('wildwuchs-field')} alt="Bunter Wiesenstrauß mit Sonnenblume und Margeriten auf Holz" fill quality={90} sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center px-5 py-16 sm:px-12 lg:p-20">
        <h2 className={heading}>Blumen, ohne daran zu denken.</h2>
        <p className="mt-6 max-w-lg text-xl leading-relaxed">Wir bringen den Strauß mit dem Rad, stellen ihn vor die Tür und nehmen die alte Vase wieder mit.</p>
        <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Rhythmus">{rhythms.map((r, i) => <button key={r.name} type="button" aria-pressed={rhythm === i} onClick={() => setRhythm(i)} className={option(rhythm === i)}>{r.name}</button>)}</div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Größe">{sizes.map((s, i) => <button key={s.name} type="button" aria-pressed={size === i} onClick={() => setSize(i)} className={option(size === i)}>{s.name}</button>)}</div>
        <p className="mt-9 text-xl" aria-live="polite"><strong className="text-5xl [font-family:var(--font-display)] font-normal">€ {rhythms[rhythm].count * sizes[size].price}</strong> im Monat, jederzeit pausierbar</p>
        {sent ? (
          <p role="status" className="mt-8 text-lg font-semibold">Danke. Das ist eine Demo, es wurde nichts bestellt.</p>
        ) : (
          <button type="button" onClick={() => setSent(true)} className="mt-8 cursor-pointer self-start rounded-full bg-[var(--brand)] px-8 py-4 text-lg font-bold text-[var(--brand-ink)] transition-transform active:scale-95">Abo starten</button>
        )}
      </div>
    </section>
  );
}

export default function FloristDemo() {
  return (
    <div style={{ '--shell': '96rem' } as CSSProperties}>
      <DemoNav
        brandName="Wildwuchs"
        links={[
          { label: 'Saison', href: '#season' },
          { label: 'Abo', href: '#subscription' },
          { label: 'Hochzeiten', href: '#wedding' },
          { label: 'Kontakt', href: '#contact' },
        ]}
        ctaLabel="Strauß bestellen"
        ctaHref="#subscription"
      />
      <Meadow />
      <Season />
      <Subscription />
      <section id="wedding" className="relative isolate flex min-h-[40rem] items-end overflow-hidden text-white">
        <Image src={photo('wildwuchs-dark')} alt="Rote und orange Ranunkeln vor dunklem Grund" fill quality={90} sizes="100vw" className="-z-10 object-cover object-[50%_70%]" />
        <div className="w-full bg-linear-to-t from-[#14060f] to-transparent pt-48">
          <div className="mx-auto max-w-[96rem] px-5 pb-14 sm:px-8 lg:pb-20">
            <h2 className={`max-w-4xl ${heading}`}>Heiraten Sie, wenn die Ranunkeln blühen.</h2>
            <p className="mt-5 max-w-xl text-xl">Oder wann Sie wollen. Wir sagen Ihnen, was dann auf dem Feld steht, und pflanzen es, wenn Sie früh genug fragen.</p>
          </div>
        </div>
      </section>
      <Footer
        brandName="Wildwuchs"
        blurb="Blumen vom eigenen Feld am Stadtrand. Gepflückt am Morgen, gebunden am Vormittag."
        ctaLabel="Im Laden anrufen"
        contact={{
          address: 'Gärtnerweg 9\n8600 Bruck an der Mur\nÖsterreich',
          phone: '+43 3862 555770',
          email: 'feld@wildwuchs.example',
          hours: [
            { label: 'Di – Fr', value: '09:00 – 18:00' },
            { label: 'Sa', value: '08:00 – 13:00' },
          ],
        }}
      />
    </div>
  );
}
