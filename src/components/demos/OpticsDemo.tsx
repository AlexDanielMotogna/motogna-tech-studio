'use client';

import { CSSProperties, PointerEvent, useRef, useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import { photo } from '@/lib/img';

const heading = 'text-[clamp(2.3rem,5vw,4.5rem)] font-bold leading-[1.04] tracking-tight';

/** The opening sentence, set like an eye chart: every line smaller than the last. */
function Chart() {
  return (
    <div className="mx-auto grid h-full max-w-[96rem] content-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
      <p className="font-bold leading-[1.05] tracking-tight">
        <span className="block text-[clamp(4.6rem,15.5vw,15rem)] leading-[0.85]">Sehen</span>
        <span className="mt-[0.15em] block text-[clamp(2.7rem,8.4vw,8rem)]">Sie die Welt</span>
        <span className="block text-[clamp(1.7rem,4.8vw,4.6rem)]">wieder so, wie sie ist:</span>
        <span className="mt-2 block text-[clamp(1.2rem,2.6vw,2.4rem)]">bis zum letzten Blatt am Baum</span>
        <span className="mt-2 block text-[clamp(1rem,1.5vw,1.4rem)] font-normal">und bis zum Kleingedruckten im Mietvertrag.</span>
      </p>
      <div className="relative hidden aspect-[4/5] overflow-hidden lg:block">
        <Image src={photo('seeliger-portrait')} alt="" fill priority quality={90} sizes="40vw" className="object-cover object-[78%_50%]" />
      </div>
    </div>
  );
}

function EyeTest() {
  const ref = useRef<HTMLDivElement>(null);
  const [dioptre, setDioptre] = useState(-2.5);

  const move = (e: PointerEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    ref.current?.style.setProperty('--x', `${e.clientX - rect.left}px`);
    ref.current?.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <section>
      <h1 className="sr-only">Optik Seeliger: Sehen Sie die Welt wieder so, wie sie ist.</h1>
      <div ref={ref} onPointerMove={move} onPointerDown={move} aria-hidden="true" className="lens-area relative h-[27rem] touch-pan-y sm:h-[34rem] select-none overflow-hidden lg:h-[calc(100svh-13rem)] lg:min-h-[36rem]">
        <div className="h-full" style={{ filter: `blur(${-dioptre * 4.5}px)` }}><Chart /></div>
        <div className="lens-view absolute inset-0 bg-[var(--bg)]"><Chart /></div>
        <div className="lens-ring" />
      </div>
      <div className="bg-[var(--ink)] text-white">
        <div className="mx-auto flex max-w-[96rem] flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-6 sm:px-8">
          <label className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-2 text-xl font-bold">
            <span className="w-36 tabular-nums">{dioptre.toFixed(2).replace('.', ',').replace('-', '−')} dpt</span>
            <input type="range" min={-4} max={0} step={0.25} value={dioptre} onChange={(e) => setDioptre(Number(e.target.value))} aria-label="Sehstärke in Dioptrien" className="min-w-52 max-w-xl flex-1 accent-white" />
          </label>
          <p className="text-lg">{dioptre === 0 ? 'So sieht es mit der richtigen Brille aus.' : 'So sieht man ohne Brille. Fahren Sie mit der Linse darüber.'}</p>
        </div>
      </div>
    </section>
  );
}

const shapes = [
  { name: 'Rund', path: 'M0-54a54 54 0 1 1 0 108a54 54 0 1 1 0-108z' },
  { name: 'Pantos', path: 'M-60-30Q-58-50-30-52H30Q58-50 60-30Q60 54 0 54T-60-30z' },
  { name: 'Eckig', path: 'M-52-42H54Q64-42 63-31L57 30Q55 42 43 42H-42Q-54 42-56 30L-62-31Q-63-42-52-42z' },
  { name: 'Katzenauge', path: 'M-56-28Q-40-44 0-44Q40-44 78-62Q72-6 50 24Q34 44 0 44Q-56 44-56-28z' },
];
const colors = [
  { name: 'Schwarz', value: '#17181a' },
  { name: 'Havanna', value: '#8a4b1f' },
  { name: 'Flaschengrün', value: '#0c6b4f' },
  { name: 'Kirsche', value: '#b3172e' },
  { name: 'Kristall', value: '#a9c3cf' },
];
const lenses = [
  { name: 'Klar', value: '#ffffff', opacity: 0.35, price: 0 },
  { name: 'Grau', value: '#30363c', opacity: 0.75, price: 40 },
  { name: 'Bernstein', value: '#d97a1a', opacity: 0.65, price: 40 },
];

function Picker<T extends { name: string }>({ label, items, index, onPick, swatch }: { label: string; items: T[]; index: number; onPick: (i: number) => void; swatch?: (item: T) => string }) {
  return (
    <fieldset>
      <legend className="text-lg font-bold">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item, i) => (
          <button key={item.name} type="button" aria-pressed={index === i} onClick={() => onPick(i)} className={`flex cursor-pointer items-center gap-2.5 rounded-full px-5 py-2.5 text-lg ${index === i ? 'bg-[var(--ink)] text-white' : 'bg-white'}`}>
            {swatch && <span className="h-5 w-5 rounded-full border border-white" style={{ background: swatch(item) }} />}
            {item.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function FrameBuilder() {
  const [shape, setShape] = useState(1);
  const [color, setColor] = useState(2);
  const [lens, setLens] = useState(0);
  const stroke = colors[color].value;

  return (
    <section id="frames" className="bg-[#ffd84a] py-20 lg:py-28">
      <div className="mx-auto max-w-[96rem] px-5 sm:px-8">
        <h2 className={`max-w-4xl ${heading}`}>Bauen Sie sich Ihre Fassung.</h2>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <svg viewBox="0 0 460 190" role="img" aria-label={`${shapes[shape].name}, ${colors[color].name}, Gläser ${lenses[lens].name}`}>
            <ellipse cx="230" cy="172" rx="170" ry="7" fill="#b98f00" fillOpacity="0.35" />
            <g fill="none" stroke={stroke} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" className="frame-paint">
              <path d="M208 78Q230 58 252 78" />
              <path d="M74 66L30 52M386 66L430 52" />
              {[-1, 1].map((side) => (
                <g key={side} transform={`translate(${230 + side * 86} 94) scale(${side} 1)`}>
                  <path d={shapes[shape].path} fill={lenses[lens].value} fillOpacity={lenses[lens].opacity} />
                  <path d="M-22-24L-34 2" stroke="#fff" strokeOpacity="0.8" strokeWidth="7" />
                </g>
              ))}
            </g>
          </svg>
          <div className="space-y-7">
            <Picker label="Form" items={shapes} index={shape} onPick={setShape} />
            <Picker label="Farbe" items={colors} index={color} onPick={setColor} swatch={(c) => c.value} />
            <Picker label="Gläser" items={lenses} index={lens} onPick={setLens} />
            <p className="pt-2 text-xl" aria-live="polite"><strong className="text-4xl">€ {189 + lenses[lens].price}</strong> mit Einstärkengläsern, fertig in fünf Tagen</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const answers = [
  { label: 'Links, auf Rot', text: 'Das kommt oft bei leichter Kurzsichtigkeit vor. In der Ferne wird es dann etwas unscharf.' },
  { label: 'Beide gleich', text: 'So soll es sein. Kommen Sie trotzdem alle zwei Jahre vorbei.' },
  { label: 'Rechts, auf Grün', text: 'Das kann auf Weitsichtigkeit hindeuten, oder auf eine zu starke Brille.' },
];

function ColourTest() {
  const [answer, setAnswer] = useState<number | null>(null);
  return (
    <section id="test">
      <div className="grid grid-cols-2" aria-hidden="true">
        {['#ff3a2f', '#12b85a'].map((background) => (
          <div key={background} style={{ background }} className="flex justify-center py-12 lg:py-20">
            <svg viewBox="0 0 200 200" className="w-2/3 max-w-80" fill="none" stroke="#000">
              <circle cx="100" cy="100" r="88" strokeWidth="13" />
              <circle cx="100" cy="100" r="58" strokeWidth="9" />
              <circle cx="100" cy="100" r="34" strokeWidth="6" />
              <circle cx="100" cy="100" r="15" strokeWidth="3" />
            </svg>
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-[96rem] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <h2 className={heading}>Wo sind die Ringe schwärzer?</h2>
          <p className="mt-6 max-w-lg text-xl leading-relaxed">Halten Sie sich ein Auge zu und schauen Sie aus zwei Metern hin. Mit diesem Test stellen Optiker seit Jahrzehnten Brillen fein ein.</p>
        </div>
        <div>
          <div className="flex flex-wrap gap-2">
            {answers.map((a, i) => (
              <button key={a.label} type="button" aria-pressed={answer === i} onClick={() => setAnswer(i)} className={`cursor-pointer rounded-full px-6 py-3.5 text-lg font-bold ${answer === i ? 'bg-[var(--ink)] text-white' : 'bg-[var(--surface-alt)]'}`}>{a.label}</button>
            ))}
          </div>
          <p role="status" className="mt-7 min-h-24 max-w-lg text-2xl font-bold leading-snug">{answer === null ? '' : answers[answer].text}</p>
          <p className="max-w-lg text-lg text-[var(--muted)]">Ein Bildschirm ersetzt keinen Sehtest. Unserer dauert zwanzig Minuten und kostet nichts.</p>
        </div>
      </div>
    </section>
  );
}

export default function OpticsDemo() {
  return (
    <div style={{ '--shell': '96rem', '--brand-weight': 700 } as CSSProperties}>
      <DemoNav
        brandName="Optik Seeliger"
        links={[
          { label: 'Fassungen', href: '#frames' },
          { label: 'Schnelltest', href: '#test' },
          { label: 'Geschäft', href: '#shop' },
        ]}
        ctaLabel="Sehtest buchen"
      />
      <EyeTest />
      <FrameBuilder />
      <ColourTest />
      <section id="shop" className="grid lg:grid-cols-2">
        <div className="relative min-h-[24rem] lg:min-h-[42rem]">
          <Image src={photo('seeliger-shelf')} alt="Regal mit Sonnenbrillen" fill quality={90} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center bg-[var(--surface-alt)] p-7 py-16 sm:p-12 lg:p-20">
          <h2 className={heading}>600 Fassungen und drei Menschen, die jede kennen.</h2>
          <dl className="mt-10 space-y-5 text-xl">
            {[['Sehtest', 'kostenlos'], ['Bügel richten', 'kostenlos, auch bei fremden Brillen'], ['Kontaktlinsen anpassen', '€ 45'], ['Hausbesuch in Leoben', '€ 30']].map(([name, price]) => (
              <div key={name}>
                <dt className="font-bold">{name}</dt>
                <dd className="text-[var(--muted)]">{price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div className="contents [--brand-ink:#17181a] [--brand:#ffd84a]">
        <Footer
          brandName="Optik Seeliger"
          blurb="Ihr Optiker in Leoben. Vormittags gibt es den Sehtest auch ohne Termin."
          ctaLabel="Jetzt anrufen"
          contact={{
            address: 'Homanngasse 11\n8700 Leoben\nÖsterreich',
            phone: '+43 3842 555460',
            email: 'schau@seeliger.example',
            hours: [
              { label: 'Mo – Fr', value: '08:30 – 18:00' },
              { label: 'Sa', value: '09:00 – 12:30' },
            ],
          }}
        />
      </div>
    </div>
  );
}
