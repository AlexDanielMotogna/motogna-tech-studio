'use client';

import { CSSProperties, PointerEvent, ReactNode, useRef, useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import { photo } from '@/lib/img';

const heading = 'text-[clamp(2.3rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight';

// House footprint and storey height in pixels; one metre is 32 px
const W = 320;
const D = 220;
const H = 84;
const T = 6;

const PLASTER = '#f7f8f6';
const TIMBER = '#c98d58';
const GLASS = 'rgb(140 190 212 / 0.5)';

type BoxProps = { x: number; y: number; z?: number; w: number; d: number; h: number; color: string };

/** A solid: top plus four sides, each side a little darker than the last. */
function Box({ x, y, z = 0, w, d, h, color }: BoxProps) {
  const shade = (amount: number) => `color-mix(in oklab, ${color}, #14242c ${amount}%)`;
  const face = (width: number, height: number, transform: string, amount: number) => (
    <i style={{ width, height, transform, background: shade(amount) }} />
  );
  return (
    <div className="solid" style={{ transform: `translate3d(${x}px, ${y}px, ${z}px)` }}>
      {face(w, d, `translateZ(${h}px)`, 0)}
      {face(w, h, `translate3d(0, ${d}px, ${h}px) rotateX(-90deg)`, 10)}
      {face(w, h, `translate3d(0, 0, ${h}px) rotateX(-90deg)`, 26)}
      {face(d, h, `translate3d(0, 0, ${h}px) rotateZ(90deg) rotateX(-90deg)`, 30)}
      {face(d, h, `translate3d(${w}px, 0, ${h}px) rotateZ(90deg) rotateX(-90deg)`, 20)}
    </div>
  );
}

/** Wall made of pieces: positive lengths are solid, negative ones are glazed. */
function Wall({ x, y, along, pieces, color }: { x: number; y: number; along: 'x' | 'y'; pieces: number[]; color: string }) {
  return pieces.map((piece, i) => {
    const start = pieces.slice(0, i).reduce((sum, p) => sum + Math.abs(p), 0);
    const length = Math.abs(piece);
    const glazed = piece < 0;
    return (
      <Box
        key={i}
        x={along === 'x' ? x + start : x + (glazed ? 2 : 0)}
        y={along === 'y' ? y + start : y + (glazed ? 2 : 0)}
        w={along === 'x' ? length : glazed ? 2 : T}
        d={along === 'y' ? length : glazed ? 2 : T}
        h={H}
        color={glazed ? GLASS : color}
      />
    );
  });
}

function Storey({ lift, hidden = false, children }: { lift: number; hidden?: boolean; children: ReactNode }) {
  return (
    <div className="storey solid" style={{ transform: `translateZ(${lift}px)`, visibility: hidden ? 'hidden' : 'visible' }}>
      {children}
    </div>
  );
}

const views = [
  { name: 'Haus', tilt: 62, spin: -34, zoom: 1, upper: 0, roof: 0, show: 3, title: '138 m² auf zwei Ebenen', text: 'Unten Putz und Glas, oben Lärche. Die Terrasse hat bis zum Abend Sonne.' },
  { name: 'Geöffnet', tilt: 62, spin: -34, zoom: 0.72, upper: 96, roof: 190, show: 3, title: 'Alles, was dazwischen liegt', text: 'Jede Ebene ist ein eigenes Bauteil aus Holz. Der Rohbau steht nach vier Tagen.' },
  { name: 'Obergeschoss', tilt: 46, spin: -22, zoom: 0.9, upper: 0, roof: 420, show: 2, title: 'Zwei Zimmer, ein Bad', text: 'Die Betten stehen zur Morgensonne. Das Bad liegt genau über der Küche, das spart Leitungen.' },
  { name: 'Grundriss', tilt: 0, spin: 0, zoom: 1, upper: 0, roof: 0, show: 1, title: 'Erdgeschoss, Maßstab 1:100', text: 'Kochen, essen und wohnen in einem Raum von 48 m². Die Glasfront öffnet sich auf ganzer Breite.' },
];

function House() {
  const [view, setView] = useState(0);
  const [spin, setSpin] = useState(views[0].spin);
  const [dragging, setDragging] = useState(false);
  const last = useRef(0);
  const { tilt, zoom, upper, roof, show, title, text } = views[view];

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = e.clientX;
    setDragging(true);
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    const delta = e.clientX - last.current;
    last.current = e.clientX;
    setSpin((s) => ((s - delta * 0.45 + 540) % 360) - 180);
  };
  const choose = (i: number) => {
    setView(i);
    setSpin(views[i].spin);
  };

  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-[96rem] px-5 sm:px-8 lg:min-h-[46rem] lg:grid-cols-[25rem_1fr]">
        <div className="relative z-10 flex flex-col justify-between gap-8 pb-4 pt-12 lg:py-16">
          <h1 className="text-[clamp(3rem,5.4vw,5.25rem)] font-semibold leading-[0.95] tracking-tight">Drehen Sie unser Haus um.</h1>
          <div className="hidden lg:block" aria-live="polite">
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="mt-2 max-w-sm text-lg text-[var(--muted)]">{text}</p>
          </div>
        </div>

        <div
          className="stage relative h-[25rem] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[36rem] lg:h-auto"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
        >
          <div className="house solid" data-dragging={dragging} style={{ '--tilt': `${tilt}deg`, '--spin': `${spin}deg`, '--zoom': zoom } as CSSProperties} aria-hidden="true">
            <div className="solid" style={{ transform: `translate3d(${-W / 2}px, ${-D / 2}px, ${tilt ? -70 : 0}px)` }}>
              <Box x={-90} y={-60} z={-10} w={W + 180} d={D + 150} h={6} color="#a9bfa0" />
              <Box x={0} y={D} z={-4} w={W} d={62} h={4} color="#d9c3a5" />

              <Storey lift={0}>
                <Box x={0} y={0} w={W} d={D} h={2} color="#e6d3b8" />
                <Wall x={0} y={0} along="x" pieces={[110, -60, 150]} color={PLASTER} />
                <Wall x={0} y={T} along="y" pieces={[D - T * 2]} color={PLASTER} />
                <Wall x={W - T} y={T} along="y" pieces={[40, -100, D - T * 2 - 140]} color={PLASTER} />
                <Wall x={0} y={D - T} along="x" pieces={[34, -206, 80]} color={PLASTER} />
                <Wall x={204} y={T} along="y" pieces={[96]} color={PLASTER} />
                <Box x={16} y={14} w={92} d={20} h={28} color="#3f5a50" />
                <Box x={34} y={56} w={62} d={22} h={28} color="#f0efe9" />
                <Box x={128} y={66} w={56} d={32} h={22} color={TIMBER} />
                <Box x={36} y={146} w={84} d={30} h={14} color="#d9793d" />
                <Box x={56} y={186} w={44} d={16} h={9} color="#7d5a3b" />
                <Box x={222} y={18} w={34} d={34} h={8} color="#ffffff" />
                {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} x={220 + i * 14} y={128} w={14} d={36} h={(i + 1) * 13} color={TIMBER} />)}
              </Storey>

              <Storey lift={H + 2 + upper} hidden={show < 2}>
                <div className="solid" style={{ transform: 'translateY(64px)' }}>
                  <Box x={0} y={-64} w={W} d={D} h={5} color="#e6d3b8" />
                  <Wall x={0} y={-64} along="x" pieces={[50, -70, 60, -70, 70]} color={TIMBER} />
                  <Wall x={0} y={-58} along="y" pieces={[60, -50, D - T * 2 - 110]} color={TIMBER} />
                  <Wall x={W - T} y={-58} along="y" pieces={[70, -60, D - T * 2 - 130]} color={TIMBER} />
                  <Wall x={0} y={D - 64 - T} along="x" pieces={[24, -112, 48, -112, 24]} color={TIMBER} />
                  <Wall x={157} y={-58} along="y" pieces={[D - T * 2]} color={PLASTER} />
                  <Wall x={T} y={36} along="x" pieces={[110]} color={PLASTER} />
                  <Box x={30} y={70} w={64} d={62} h={16} color="#ffffff" />
                  <Box x={30} y={70} z={16} w={64} d={14} h={5} color="#7fa3b5" />
                  <Box x={196} y={70} w={64} d={62} h={16} color="#ffffff" />
                  <Box x={196} y={70} z={16} w={64} d={14} h={5} color="#d9793d" />
                  <Box x={22} y={-46} w={60} d={26} h={18} color="#ffffff" />
                  <Box x={210} y={-48} w={56} d={36} h={14} color="#8fb3a0" />
                </div>
              </Storey>

              <Storey lift={H * 2 + 8 + roof} hidden={show < 3}>
                <i className="seam" style={{ width: W + 20, height: 146, transform: `translate3d(-10px, ${D / 2}px, 80px) rotateX(-36deg)` }} />
                <i className="seam dark" style={{ width: W + 20, height: 146, transform: `translate3d(-10px, -8px, -6px) rotateX(36deg)` }} />
                {[0, W].map((x) => <i key={x} className="gable" style={{ width: D, height: 80, transform: `translate3d(${x}px, 0, 80px) rotateZ(90deg) rotateX(-90deg)` }} />)}
              </Storey>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[96rem] flex-wrap items-center gap-x-8 gap-y-5 px-5 pb-12 sm:px-8">
        <div className="flex flex-wrap gap-2">
          {views.map((v, i) => (
            <button key={v.name} type="button" aria-pressed={view === i} onClick={() => choose(i)} className={`cursor-pointer rounded-[var(--radius)] px-5 py-3 text-lg font-medium transition-colors ${view === i ? 'bg-[var(--ink)] text-white' : 'bg-white hover:bg-[var(--surface-alt)]'}`}>
              {v.name}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-4 text-lg font-medium">
          Drehen
          <input type="range" min={-180} max={180} value={Math.round(spin)} onChange={(e) => setSpin(Number(e.target.value))} className="w-44 accent-[var(--ink)]" />
        </label>
        <div className="w-full lg:hidden">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <p className="mt-2 text-lg text-[var(--muted)]">{text}</p>
        </div>
      </div>
    </section>
  );
}

const phases = [
  { name: 'Zuhören und Grundstück lesen', start: 0, length: 1, text: 'Ein Vormittag vor Ort, ein Abend am Küchentisch.' },
  { name: 'Entwurf und Modell', start: 1, length: 3, text: 'Sie bekommen das Modell in die Hand, nicht nur Pläne.' },
  { name: 'Einreichung', start: 3, length: 3, text: 'Wir reden mit der Gemeinde, Sie unterschreiben.' },
  { name: 'Werkplanung', start: 5, length: 3, text: 'Jede Schraube hat ihren Platz, bevor jemand bohrt.' },
  { name: 'Bau', start: 8, length: 7, text: 'Einmal pro Woche sind wir auf der Baustelle.' },
];

export default function ArchitectureDemo() {
  return (
    <div style={{ '--shell': '96rem', '--brand-weight': 600 } as CSSProperties}>
      <DemoNav
        brandName="Atelier Kante"
        links={[
          { label: 'Häuser', href: '#work' },
          { label: 'Zeitplan', href: '#plan' },
          { label: 'Kontakt', href: '#contact' },
        ]}
        ctaLabel="Grundstück besprechen"
      />

      <House />

      <section id="work" className="bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-[96rem] px-5 sm:px-8">
          <h2 className={`max-w-4xl ${heading}`}>Gebaut, bewohnt und immer noch dicht.</h2>
          <div className="mt-14 grid gap-x-6 gap-y-14 lg:grid-cols-12">
            {[
              { image: 'kante-forest', alt: 'Haus aus Holz über Felsen im Wald', name: 'Haus am Fels', note: '186 m², Lärche und Stahl. Kein einziger Baum wurde gefällt.', cell: 'lg:col-span-7', ratio: 'aspect-[7/6]' },
              { image: 'kante-concrete', alt: 'Kanten eines hellen Betonbaus', name: 'Werkstatt Lenz', note: '410 m², Sichtbeton. Bleibt im Sommer ohne Klimaanlage kühl.', cell: 'lg:col-span-4 lg:col-start-9 lg:mt-40', ratio: 'aspect-[3/4]' },
              { image: 'kante-timber', alt: 'Eingang mit Lamellen aus Holz', name: 'Zubau Familie Orth', note: '38 m² mehr, zwischen Beton und Garten.', cell: 'lg:col-span-4', ratio: 'aspect-[3/4]' },
              { image: 'kante-stair', alt: 'Geschwungener Innenraum aus Holz', name: 'Musikschule', note: '1.120 m². Die Wände sind gebogen, weil es so besser klingt.', cell: 'lg:col-span-8 lg:-mt-4', ratio: 'aspect-[3/2]' },
            ].map((p) => (
              <figure key={p.name} className={p.cell}>
                <div className={`relative ${p.ratio}`}>
                  <Image src={photo(p.image)} alt={p.alt} fill quality={90} sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
                </div>
                <figcaption className="mt-4 text-lg"><span className="block text-2xl font-semibold">{p.name}</span><span className="text-[var(--muted)]">{p.note}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="plan" className="py-20 lg:py-32">
        <div className="mx-auto max-w-[96rem] px-5 sm:px-8">
          <h2 className={`max-w-4xl ${heading}`}>Fünfzehn Monate bis zum Schlüssel.</h2>
          <ol className="mt-14 space-y-8 lg:space-y-3">
            {phases.map((p) => (
              <li key={p.name} className="grid grid-cols-[repeat(15,minmax(0,1fr))] items-center gap-y-2 lg:bg-[repeating-linear-gradient(90deg,transparent_0_calc(100%/15-1px),var(--border)_calc(100%/15-1px)_calc(100%/15))] lg:py-2">
                <div className="h-4 rounded-[2px] bg-[var(--brand)] lg:h-20" style={{ gridColumn: `${p.start + 1} / span ${p.length}`, gridRow: 1 }} />
                <div className={`col-span-15 lg:row-start-1 lg:bg-[var(--bg)] lg:px-5 ${p.start === 8 ? 'lg:col-start-1 lg:col-end-9 lg:text-right' : ''}`} style={p.start < 8 ? ({ '--from': p.start + p.length + 1 } as CSSProperties) : undefined} data-after={p.start < 8}>
                  <h3 className="text-xl font-semibold">{p.name}, {p.length} {p.length === 1 ? 'Monat' : 'Monate'}</h3>
                  <p className="text-lg text-[var(--muted)]">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Footer
        brandName="Atelier Kante"
        blurb="Architektur für Menschen, die ihr Haus zuerst in der Hand halten wollen."
        ctaLabel="Atelier anrufen"
        contact={{
          address: 'Sägewerkgasse 7\n8010 Graz\nÖsterreich',
          phone: '+43 316 555240',
          email: 'atelier@kante.example',
          hours: [
            { label: 'Mo – Do', value: '09:00 – 17:00' },
            { label: 'Fr', value: '09:00 – 13:00' },
          ],
        }}
      />
    </div>
  );
}
