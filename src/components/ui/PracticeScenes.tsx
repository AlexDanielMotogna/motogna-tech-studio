import { CSSProperties } from 'react';
import Image from 'next/image';
import LogoIcon from './LogoIcon';

// What each tile of the Tech section shows. All decorative: the tile's text says the same.
// They play once, when the surrounding InView is reached (see globals.css).
const order = (i: number) => ({ '--i': i }) as CSSProperties;

/** A real client site, coming into focus the way a photo loads. */
export function SpeedScene() {
  return (
    <div aria-hidden="true" className="relative ml-8 mt-10 h-64 overflow-hidden rounded-tl-xl sm:h-80 lg:ml-10 lg:h-[23rem]">
      <Image
        src="/images/Edel-Restaurant/01.png"
        alt=""
        fill
        quality={90}
        sizes="(max-width: 1024px) 100vw, 820px"
        className="scene-focus object-cover object-[50%_0]"
      />
    </div>
  );
}

/** Something typed in the clear, covered up character by character. */
export function PrivacyScene() {
  return (
    <div aria-hidden="true" className="flex flex-1 items-center justify-center gap-0.5 px-6 py-14 font-mono text-5xl text-white">
      {Array.from('geheim24').map((char, i) => (
        <span key={i} style={order(i)} className="grid w-[0.62em] place-items-center">
          <span className="scene-char col-start-1 row-start-1">{char}</span>
          <span className="scene-dot col-start-1 row-start-1 h-[0.36em] w-[0.36em] rounded-full bg-white" />
        </span>
      ))}
    </div>
  );
}

export function AlertScene({ alerts }: { alerts: string[] }) {
  return (
    <div aria-hidden="true" className="flex flex-1 flex-col justify-end gap-2.5 px-5 pb-6 pt-12">
      {alerts.map((alert, i) => (
        <div key={alert} style={order(i)} className="scene-note flex items-center gap-3 rounded-2xl bg-white/12 p-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent">
            <LogoIcon variant="light" className="w-6" />
          </span>
          <span className="flex-1 text-sm leading-snug text-white">{alert}</span>
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${i ? 'bg-[#30d158]' : 'bg-[#ff453a]'}`} />
        </div>
      ))}
    </div>
  );
}

/** Copied from sections/Work.tsx. Keep it that way: the text says it is from this page. */
export function CodeScene() {
  const word = 'text-[#ff7ab2]';
  const name = 'text-[#6bdfff]';
  const call = 'text-[#b99bff]';
  return (
    <pre aria-hidden="true" className="flex flex-1 flex-col justify-end overflow-hidden pb-10 pl-8 pt-12 font-mono text-[13px] leading-7 text-white sm:text-[15px] sm:leading-8 lg:pl-10">
      <code className="block whitespace-pre">
        <span className="text-[#8f949e]">{'// Projects without screenshots go last\n'}</span>
        <span className={word}>const</span> <span className={name}>visible</span>{' = projectsMeta\n  .'}
        <span className={call}>filter</span>{'((p) => activeFilter === '}<span className="text-[#ff8170]">{"'all'"}</span>{' || p.category === activeFilter)\n  .'}
        <span className={call}>sort</span>{'((a, b) => '}<span className={call}>Number</span>{'(!a.gallery) - '}<span className={call}>Number</span>{'(!b.gallery));'}
      </code>
    </pre>
  );
}

const COLUMNS = 16;
const ROWS = 9;
const spectrum = ['#5e7bff', '#8d6bff', '#c65cf0', '#ff5fa2', '#ff7d5c', '#ffb340', '#6fdc6a', '#30d1a0'];

/** Checks passing in a wave. */
export function TestScene() {
  return (
    <div aria-hidden="true" className="mt-auto grid gap-2.5 px-8 pb-10 pt-12 sm:gap-3.5 lg:px-10" style={{ gridTemplateColumns: `repeat(${COLUMNS}, 1fr)` }}>
      {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
        const column = i % COLUMNS;
        const row = Math.floor(i / COLUMNS);
        return (
          <span
            key={i}
            style={{ ...order(column + row), backgroundColor: spectrum[Math.floor(column / 2)] }}
            className="scene-check aspect-square rounded-full"
          />
        );
      })}
    </div>
  );
}

export function GrowthScene({ modules }: { modules: string[] }) {
  return (
    <div aria-hidden="true" className="mt-auto px-8 pb-9 pt-12 text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:px-10">
      {modules.map((module, i) => (
        <div key={module} style={order(i)} className="scene-line">{module}</div>
      ))}
    </div>
  );
}
