'use client';

import { CSSProperties, FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import { photo } from '@/lib/img';

const tracks = ['Kick', 'Snare', 'Hi-Hat', 'Bass'];
const STEPS = 16;
const parse = (rows: string[]) => rows.map((row) => [...row].map((c) => c === 'x'));

const nights = [
  { day: 'Donnerstag', name: 'Nullleiter', acts: 'Ada Voss, K. Brenner', sound: 'Dub und langsamer House', price: 10, bpm: 110, beat: ['x.......x..x....', '....x.......x...', '..x...x...x...xx', 'x..x......x..x..'] },
  { day: 'Freitag', name: 'Hochspannung', acts: 'Rotor 7, Lena Kiss, Umspannwerk', sound: 'Techno, hart und gerade', price: 16, bpm: 138, beat: ['x...x...x...x...', '............x..x', '..x...x...x...x.', '.xx..xx..xx..xx.'] },
  { day: 'Samstag', name: 'Wechselstrom', acts: 'Miro & Tilde, DJ Kupfer', sound: 'House bis zum ersten Bus', price: 14, bpm: 124, beat: ['x...x...x...x...', '....x.......x...', '..x...x...x...x.', 'x..x..x...x.x...'] },
  { day: 'Letzter Sonntag', name: 'Kriechstrom', acts: 'Haus-Kollektiv', sound: 'Breaks, Kabel und Kuchen', price: 8, bpm: 98, beat: ['x..x......x.....', '....x..x.x..x...', 'x.x.x.x.x.x.x.xx', 'x.....x...x.....'] },
];

function play(ctx: AudioContext, noise: AudioBuffer, track: number, at: number) {
  const gain = ctx.createGain();
  gain.connect(ctx.destination);
  const fade = (level: number, length: number) => {
    gain.gain.setValueAtTime(level, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  };

  if (track === 0 || track === 3) {
    const osc = ctx.createOscillator();
    if (track === 0) {
      osc.frequency.setValueAtTime(150, at);
      osc.frequency.exponentialRampToValueAtTime(44, at + 0.12);
      osc.connect(gain);
      fade(0.8, 0.34);
    } else {
      const filter = ctx.createBiquadFilter();
      filter.frequency.setValueAtTime(700, at);
      filter.frequency.exponentialRampToValueAtTime(120, at + 0.16);
      osc.type = 'sawtooth';
      osc.frequency.value = 55;
      osc.connect(filter).connect(gain);
      fade(0.32, 0.2);
    }
    osc.start(at);
    osc.stop(at + 0.4);
    return;
  }

  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  source.buffer = noise;
  filter.type = 'highpass';
  filter.frequency.value = track === 1 ? 1400 : 7500;
  source.connect(filter).connect(gain);
  fade(track === 1 ? 0.4 : 0.16, track === 1 ? 0.17 : 0.05);
  source.start(at);
  source.stop(at + 0.2);
}

/** Loops the grid with the Web Audio clock and reports the step being heard. */
function useSequencer(grid: boolean[][], bpm: number) {
  const [step, setStep] = useState(-1);
  const live = useRef({ grid, bpm });
  const engine = useRef<{ ctx: AudioContext; timer: number } | null>(null);

  useEffect(() => {
    live.current = { grid, bpm };
  }, [grid, bpm]);

  const stop = useCallback(() => {
    if (!engine.current) return;
    clearInterval(engine.current.timer);
    engine.current.ctx.close();
    engine.current = null;
    setStep(-1);
  }, []);

  const start = useCallback(() => {
    if (engine.current) return;
    const ctx = new AudioContext();
    const noise = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
    noise.getChannelData(0).forEach((_, i, data) => { data[i] = Math.random() * 2 - 1; });
    let next = ctx.currentTime + 0.06;
    let index = 0;
    const timer = window.setInterval(() => {
      while (next < ctx.currentTime + 0.12) {
        const current = index;
        live.current.grid.forEach((row, track) => row[current] && play(ctx, noise, track, next));
        setTimeout(() => engine.current?.ctx === ctx && setStep(current), Math.max(0, (next - ctx.currentTime) * 1000));
        next += 60 / live.current.bpm / 4;
        index = (index + 1) % STEPS;
      }
    }, 25);
    engine.current = { ctx, timer };
  }, []);

  useEffect(() => {
    const hide = () => document.hidden && stop();
    document.addEventListener('visibilitychange', hide);
    return () => {
      document.removeEventListener('visibilitychange', hide);
      stop();
    };
  }, [stop]);

  return { step, start, stop };
}

function Tickets() {
  const [night, setNight] = useState(1);
  const [count, setCount] = useState(2);
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="tickets" className="mx-auto max-w-[96rem] px-5 py-20 sm:px-8 lg:py-28">
      <h2 className="text-[clamp(4rem,13vw,13rem)] font-black uppercase leading-[0.8] [font-family:var(--font-display)]">Rein da</h2>
      {sent ? (
        <p role="status" className="mt-10 max-w-2xl text-2xl font-medium">{count} × {nights[night].name}, notiert. Das ist eine Demo, es wurde nichts gekauft.</p>
      ) : (
        <form onSubmit={submit} className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr_auto] lg:items-end">
          <fieldset>
            <legend className="text-lg font-semibold">Welche Nacht?</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {nights.map((n, i) => (
                <button key={n.name} type="button" aria-pressed={night === i} onClick={() => setNight(i)} className={`cursor-pointer rounded-none border-2 border-[var(--ink)] px-5 py-4 text-left text-lg font-semibold ${night === i ? 'bg-[var(--ink)] text-[var(--bg)]' : ''}`}>
                  {n.name}, {n.day}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="text-lg font-semibold">
            Wie viele seid ihr?
            <input type="number" min={1} max={8} value={count} onChange={(e) => setCount(Math.min(8, Math.max(1, Number(e.target.value) || 1)))} className="mt-3 block w-full rounded-none border-2 border-[var(--ink)] bg-transparent px-5 py-4 text-lg" />
          </label>
          <button type="submit" className="cursor-pointer rounded-none bg-white px-8 py-[1.15rem] text-lg font-bold text-[var(--ink)] transition-transform active:scale-95">Karten für € {count * nights[night].price}</button>
        </form>
      )}
    </section>
  );
}

export default function ClubDemo() {
  const [grid, setGrid] = useState(() => parse(nights[1].beat));
  const [bpm, setBpm] = useState(nights[1].bpm);
  const [loaded, setLoaded] = useState(1);
  const { step, start, stop } = useSequencer(grid, bpm);
  const playing = step >= 0;

  const toggle = (track: number, i: number) => setGrid(grid.map((row, t) => (t === track ? row.map((on, s) => (s === i ? !on : on)) : row)));
  const load = (i: number) => {
    if (playing && loaded === i) return stop();
    setGrid(parse(nights[i].beat));
    setBpm(nights[i].bpm);
    setLoaded(i);
    start();
  };
  const letters = [...'STROM'].map((letter, i) => ({
    letter,
    hit: playing && (i < 4 ? grid[i][step] : grid.some((row) => row[step])),
  }));

  return (
    <div style={{ '--shell': '96rem', '--brand-weight': 900 } as CSSProperties}>
      <DemoNav
        brandName="STROM"
        links={[
          { label: 'Programm', href: '#program' },
          { label: 'Der Raum', href: '#room' },
          { label: 'Kontakt', href: '#contact' },
        ]}
        ctaLabel="Karten"
        ctaHref="#tickets"
      />

      <section className="mx-auto max-w-[96rem] px-5 pb-16 sm:px-8 lg:pb-24">
        <h1 aria-label="STROM, Club im alten Umspannwerk" className="flex h-[33vw] max-h-[25rem] items-end justify-between text-[30vw] sm:text-[min(34vw,32rem)] font-black leading-[0.76] [font-family:var(--font-display)]">
          {letters.map(({ letter, hit }, i) => (
            <span key={letter} aria-hidden="true" data-hit={hit} className="volt" style={{ '--rest': [0.62, 0.86, 0.5, 0.74, 0.58][i] } as CSSProperties}>{letter}</span>
          ))}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 border-t-4 border-[var(--ink)] pt-6">
          <button type="button" onClick={playing ? stop : start} className="flex cursor-pointer items-center gap-3 rounded-none bg-[var(--ink)] px-7 py-4 text-xl font-bold text-[var(--bg)] transition-transform active:scale-95">
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">{playing ? <path d="M3 2h5v16H3zM12 2h5v16h-5z" /> : <path d="M4 1l14 9-14 9z" />}</svg>
            {playing ? 'Stopp' : 'Strom an'}
          </button>
          <label className="flex items-center gap-4 text-lg font-semibold tabular-nums">
            {bpm} BPM
            <input type="range" min={80} max={160} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-36 accent-[var(--ink)] sm:w-52" />
          </label>
          <p className="max-w-md text-lg">Bau dir deinen Beat. Mit Ton, wenn du dich traust.</p>
        </div>

        <div className="mt-6 space-y-4 lg:space-y-1.5">
          {tracks.map((name, track) => (
            <div key={name} className="grid gap-1.5 lg:grid-cols-[6rem_1fr] lg:items-center">
              <p className="text-lg font-semibold">{name}</p>
              <div className="grid grid-cols-8 gap-1.5 lg:grid-cols-16">
                {grid[track].map((on, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`${name}, Schritt ${i + 1}`}
                    aria-pressed={on}
                    onClick={() => toggle(track, i)}
                    className={`h-10 cursor-pointer rounded-none lg:h-12 ${on ? (step === i ? 'bg-white' : 'bg-[var(--ink)]') : step === i ? 'bg-[#ffb3a3]' : i % 8 < 4 ? 'bg-[#d92a12]' : 'bg-[#e5351b]'}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="program" className="bg-[var(--ink)] py-20 text-[var(--bg)] lg:py-28">
        <div className="mx-auto max-w-[96rem] px-5 sm:px-8">
          <h2 className="text-[clamp(3rem,8vw,8rem)] font-black uppercase leading-[0.85] [font-family:var(--font-display)]">Jede Nacht hat ihren Takt</h2>
          <ul className="mt-12">
            {nights.map((n, i) => {
              const active = playing && loaded === i;
              return (
                <li key={n.name} className="grid items-center gap-x-10 gap-y-5 border-t-2 border-[var(--bg)] py-8 lg:grid-cols-[1.5fr_1.2fr_auto_auto]">
                  <div>
                    <p className="text-lg font-semibold">{n.day}</p>
                    <h3 className="text-[clamp(2.75rem,5.5vw,5rem)] font-black uppercase leading-[0.9] [font-family:var(--font-display)]">{n.name}</h3>
                  </div>
                  <p className="text-lg text-white">{n.acts}<br /><span className="text-[var(--bg)]">{n.sound}, {n.bpm} BPM</span></p>
                  <svg viewBox="0 0 160 40" className="w-48" aria-hidden="true">
                    {parse(n.beat).map((row, t) => row.map((on, s) => <rect key={`${t}-${s}`} x={s * 10} y={t * 10} width="8" height="8" fill={active && s === step ? '#ffffff' : on ? '#ff3b20' : '#3a1009'} />))}
                  </svg>
                  <button type="button" onClick={() => load(i)} className="w-44 cursor-pointer rounded-none bg-[var(--bg)] px-6 py-4 text-lg font-bold text-[var(--ink)] transition-transform active:scale-95">{active ? 'Stopp' : 'Anhören'}</button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="room" className="grid bg-[var(--ink)] text-white lg:grid-cols-[1.5fr_1fr]">
        <div className="relative min-h-[26rem] lg:min-h-[44rem]">
          <Image src={photo('strom-crowd')} alt="Publikum mit erhobenen Händen im roten Licht" fill quality={90} sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-between gap-12 p-7 sm:p-12">
          <div>
            <h2 className="text-6xl font-black uppercase leading-[0.9] [font-family:var(--font-display)]">Früher 110.000 Volt</h2>
            <p className="mt-6 text-xl leading-relaxed">STROM steht in einem alten Umspannwerk. Die Schaltschränke sind noch da, der Trafo ist jetzt die Bar. Platz für 400 Leute, eine Anlage, die man im Bauch spürt.</p>
          </div>
          <ul className="space-y-3 text-xl">
            <li>Handys bleiben in der Tasche.</li>
            <li>Leitungswasser gibt es gratis.</li>
            <li>Wer andere nervt, geht heim.</li>
          </ul>
        </div>
      </section>

      <Tickets />

      <div className="contents [--brand-ink:#140604] [--brand:#ff3b20]">
        <Footer
          brandName="STROM"
          blurb="Club im alten Umspannwerk. Vier Nächte, vier Takte, keine Fotos."
          ctaLabel="Anrufen"
          contact={{
            address: 'Am Umspannwerk 1\n8020 Graz\nÖsterreich',
            phone: '+43 316 555110',
            email: 'an@strom.example',
            hours: [
              { label: 'Do', value: '21:00 – 02:00' },
              { label: 'Fr – Sa', value: '23:00 – 06:00' },
              { label: 'Letzter So', value: '15:00 – 22:00' },
            ],
          }}
        />
      </div>
    </div>
  );
}
