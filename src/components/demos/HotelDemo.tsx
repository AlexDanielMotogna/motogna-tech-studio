'use client';

import { CSSProperties, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import { photo } from '@/lib/img';

type Rgb = [number, number, number];
type Hour = { at: number; top: Rgb; low: Rgb; land: Rgb; stars: number; lamps: number };

const START = 5.5;
const END = 23.5;

// Sky and land through the day; everything between two entries is mixed
const hours: Hour[] = [
  { at: 0, top: [43, 52, 104], low: [247, 160, 136], land: [28, 38, 74], stars: 0.35, lamps: 0.7 },
  { at: 0.18, top: [62, 122, 184], low: [255, 226, 188], land: [30, 72, 82], stars: 0, lamps: 0 },
  { at: 0.42, top: [36, 118, 190], low: [201, 234, 248], land: [22, 82, 68], stars: 0, lamps: 0 },
  { at: 0.66, top: [70, 92, 156], low: [255, 196, 104], land: [48, 60, 62], stars: 0, lamps: 0.2 },
  { at: 0.82, top: [40, 32, 92], low: [238, 108, 90], land: [30, 24, 60], stars: 0.4, lamps: 1 },
  { at: 1, top: [6, 11, 38], low: [30, 48, 98], land: [5, 9, 28], stars: 1, lamps: 1 },
];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const blend = (a: Rgb, b: Rgb, t: number) => a.map((v, i) => Math.round(mix(v, b[i], t))) as Rgb;
const css = (c: Rgb) => `rgb(${c.join(' ')})`;

function daylight(p: number): Record<string, string> {
  const next = Math.max(1, hours.findIndex((h) => h.at >= p));
  const [a, b] = [hours[next - 1], hours[next]];
  const t = (p - a.at) / (b.at - a.at);
  const [top, low, land] = [blend(a.top, b.top, t), blend(a.low, b.low, t), blend(a.land, b.land, t)];
  return {
    '--sky-top': css(top),
    '--sky-low': css(low),
    '--ridge-1': css(blend(low, land, 0.3)),
    '--ridge-2': css(blend(low, land, 0.55)),
    '--ridge-3': css(blend(low, land, 0.8)),
    '--ridge-4': css(land),
    '--stars': mix(a.stars, b.stars, t).toFixed(3),
    '--lamps': mix(a.lamps, b.lamps, t).toFixed(3),
    '--sun-x': `${mix(220, 1290, p).toFixed(1)}px`,
    '--sun-y': `${(1180 * (p * 1.12 - 0.5) ** 2 + 210).toFixed(1)}px`,
  };
}

const clock = (p: number) => {
  const minutes = Math.round((mix(START, END, p) * 60) / 10) * 10;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
};

const saw = (x: number) => Math.abs((x % 1) - 0.5) * 2;
function ridge(base: number, height: number, width: number, shift: number) {
  let d = 'M0 900';
  for (let x = 0; x <= 1440; x += 16) {
    const u = x / width + shift;
    const y = base - height * (0.62 * saw(u) + 0.25 * saw(u * 2.7 + 0.3) + 0.09 * saw(u * 9.1) + 0.04 * saw(u * 23));
    d += `L${x} ${y.toFixed(1)}`;
  }
  return `${d}L1440 900Z`;
}
const ridges = [ridge(600, 330, 620, 0.12), ridge(660, 250, 470, 0.55), ridge(720, 170, 390, 0.2)];
const meadow = 'M0 770C240 720 430 742 700 752S1180 700 1440 742V900H0Z';
const firs = [40, 72, 98, 138, 178, 236, 610, 640, 676, 1010, 1046, 1074, 1112, 1290, 1330, 1362, 1404];
const stars = Array.from({ length: 70 }, (_, i) => [(i * 397) % 1440, (i * 211) % 420, i % 5 ? 1.1 : 1.9]);

const moments = [
  { id: 'morgen', time: '07:00', title: 'Der See gehört Ihnen.', text: 'Vor dem Frühstück ist am Steg noch niemand. Bademäntel hängen an der Tür, Tee steht bereit.', image: 'hochlicht-dawn', alt: 'Sonnenaufgang über einem See mit Seerosen' },
  { id: 'vormittag', time: '10:30', title: 'Hinauf zur Alm.', text: 'Zwei Stunden Weg ab der Haustür. Wir packen Brot, Käse und eine Karte ein, auf der auch die Abkürzung steht.', image: 'hochlicht-meadow', alt: 'Heuhütten auf einer Bergwiese' },
  { id: 'nachmittag', time: '16:00', title: 'Schwitzen mit Aussicht.', text: 'Die Sauna schaut nach Westen. Wer jetzt kommt, sitzt genau in der Sonne.', image: 'hochlicht-sauna', alt: 'Holzsauna mit Blick auf die Berge' },
  { id: 'abend', time: '19:30', title: 'Vier Gänge, ein langer Tisch.', text: 'Saibling aus dem See, Gemüse aus dem Garten. Die Karte schreibt die Küche am Nachmittag.', image: 'hochlicht-dining', alt: 'Speisesaal aus Holz mit großen Fenstern' },
];

const rooms = [
  { name: 'Morgenzimmer', note: 'Balkon nach Osten, 28 m²', price: 168, image: 'hochlicht-room' },
  { name: 'Waldzimmer', note: 'Ofen und Terrasse, 34 m²', price: 194, image: 'hochlicht-chalet' },
  { name: 'Dachsuite', note: 'Unter alten Balken, 52 m²', price: 268, image: 'hochlicht-suite' },
];

function Scene() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="hochlicht-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.05" stopColor="var(--sky-top)" />
          <stop offset="0.68" stopColor="var(--sky-low)" />
        </linearGradient>
        <radialGradient id="hochlicht-glow">
          <stop stopColor="#fff6dc" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#hochlicht-sky)" />
      <g fill="#fff" style={{ opacity: 'var(--stars)' }}>
        {stars.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
      </g>
      <g style={{ transform: 'translate(var(--sun-x), var(--sun-y))', opacity: 'calc(1 - var(--stars))' }}>
        <circle r="210" fill="url(#hochlicht-glow)" />
        <circle r="44" fill="#fff6dc" />
      </g>
      {ridges.map((d, i) => <path key={i} d={d} fill={`var(--ridge-${i + 1})`} />)}
      <g fill="var(--ridge-4)">
        <path d={meadow} />
        {firs.map((x, i) => {
          const h = 54 + ((i * 17) % 38);
          return <path key={x} d={`M${x} ${760 - h}l${h * 0.24} ${h * 0.5}h-5l${h * 0.16} ${h * 0.5}h-${h * 0.8 - 10}l${h * 0.16} -${h * 0.5}h-5z`} />;
        })}
        <path d="M680 690l92-50 92 50v8h-10v66H690v-66h-10z" />
      </g>
      <g fill="#ffcf70" style={{ opacity: 'var(--lamps)' }}>
        {[706, 736, 788, 818].map((x) => <rect key={x} x={x} y="704" width="18" height="16" />)}
        {[706, 736, 788, 818].map((x) => <rect key={x} x={x} y="732" width="18" height="18" />)}
        <path d="M761 662h22v16h-22z" />
      </g>
    </svg>
  );
}

function Day() {
  const track = useRef<HTMLElement>(null);
  const time = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = track.current;
      const root = el?.parentElement;
      if (!el || !root || !time.current) return;
      const rect = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
      Object.entries(daylight(p)).forEach(([name, value]) => root.style.setProperty(name, value));
      time.current.textContent = clock(p);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <section ref={track} id="day" className="relative -mt-28">
      <div className="sticky top-0 h-svh overflow-hidden bg-[var(--sky-top)]">
        <Scene />
        <p ref={time} aria-hidden="true" className="absolute bottom-6 left-5 text-[clamp(4rem,11vw,10rem)] leading-none text-white tabular-nums sm:left-8 [font-family:var(--font-display)]">
          {clock(0)}
        </p>
      </div>

      <div className="relative -mt-[100svh]">
        <div className="mx-auto max-w-7xl px-5 pt-[calc(7rem+9svh)] sm:px-8" style={{ minHeight: '100svh' }}>
          <h1 className="max-w-4xl text-[clamp(2.9rem,7.4vw,7rem)] leading-[1.02] text-white [font-family:var(--font-display)]">Ein Tag, der dem Licht folgt.</h1>
          <p className="mt-6 max-w-md text-xl text-white">Zwölf Zimmer am Grimmsee, auf 1.240 Metern. Scrollen Sie, und es wird Abend.</p>
        </div>
        {moments.map((m, i) => (
          <article key={m.id} id={m.id} className="mx-auto flex min-h-svh max-w-7xl scroll-mt-0 items-center px-5 pb-32 sm:px-8 lg:pb-0">
            <div className={`w-full max-w-lg overflow-hidden rounded-t-[16rem] bg-white text-[var(--ink)] ${i % 2 ? 'lg:ml-[38%]' : 'lg:ml-auto'}`}>
              <div className="relative aspect-[5/4]">
                <Image src={photo(m.image)} alt={m.alt} fill quality={90} sizes="(max-width: 640px) 100vw, 512px" className="object-cover" />
              </div>
              <div className="p-7 sm:p-9">
                <h2 className="text-4xl leading-tight [font-family:var(--font-display)]">{m.title}</h2>
                <p className="mt-3 text-lg text-[var(--muted)]"><span className="font-semibold text-[var(--ink)]">Um {m.time}.</span> {m.text}</p>
              </div>
            </div>
          </article>
        ))}
        <div className="mx-auto flex min-h-svh max-w-7xl items-start px-5 pt-[calc(7rem+9svh)] sm:px-8">
          <p className="max-w-3xl text-[clamp(2.3rem,5vw,4.75rem)] leading-[1.06] text-white [font-family:var(--font-display)]">Dann macht der Himmel weiter. Wir löschen das Hoflicht, damit Sie ihn sehen.</p>
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [room, setRoom] = useState(0);
  const [nights, setNights] = useState(3);
  const [sent, setSent] = useState(false);
  const total = rooms[room].price * nights;

  return (
    <section id="rooms" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] [font-family:var(--font-display)]">Welches Licht möchten Sie beim Aufwachen?</h2>
        <div role="radiogroup" aria-label="Zimmer" className="mt-12 flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
          {rooms.map((r, i) => (
            <button
              key={r.name}
              type="button"
              role="radio"
              aria-checked={room === i}
              onClick={() => setRoom(i)}
              className={`room relative min-h-52 basis-0 cursor-pointer overflow-hidden rounded-[2rem] text-left text-white ${room === i ? 'min-h-80 grow-[1.8] outline-4 outline-offset-4 outline-[var(--brand)]' : 'grow'}`}
            >
              <Image src={photo(r.image)} alt="" fill quality={90} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0d1838] to-transparent p-6 pt-24">
                <span className="block text-3xl [font-family:var(--font-display)]">{r.name}</span>
                <span className="mt-1 block text-lg">{r.note}</span>
                <span className="block text-lg">€ {r.price} pro Nacht, Frühstück inklusive</span>
              </span>
            </button>
          ))}
        </div>

        <div id="booking" className="mt-6 flex flex-col gap-6 rounded-[2rem] bg-white p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Eine Nacht weniger" disabled={nights === 1} onClick={() => setNights(nights - 1)} className="h-12 w-12 cursor-pointer rounded-full bg-[var(--surface-alt)] text-2xl disabled:opacity-40">−</button>
            <p className="w-36 text-center text-2xl font-semibold tabular-nums" aria-live="polite">{nights} {nights === 1 ? 'Nacht' : 'Nächte'}</p>
            <button type="button" aria-label="Eine Nacht mehr" disabled={nights === 14} onClick={() => setNights(nights + 1)} className="h-12 w-12 cursor-pointer rounded-full bg-[var(--surface-alt)] text-2xl disabled:opacity-40">+</button>
          </div>
          <p className="text-xl" aria-live="polite">{rooms[room].name} für zwei, zusammen <strong className="text-3xl tabular-nums">€ {total.toLocaleString('de-DE')}</strong></p>
          {sent ? (
            <p role="status" className="max-w-xs text-lg">Danke. Das ist eine Demo, es wurde nichts gebucht.</p>
          ) : (
            <button type="button" onClick={() => setSent(true)} className="cursor-pointer rounded-full bg-[var(--brand)] px-8 py-4 text-lg font-semibold text-[var(--brand-ink)] transition-transform active:scale-95">Zimmer anfragen</button>
          )}
        </div>
      </div>
    </section>
  );
}

export default function HotelDemo() {
  return (
    <div style={daylight(0) as CSSProperties}>
      <div className="contents" style={{ '--bg': 'var(--sky-top)', '--ink': '#ffffff' } as CSSProperties}>
        <DemoNav
          brandName="Hochlicht"
          links={[
            { label: 'Morgen', href: '#morgen' },
            { label: 'Berge', href: '#vormittag' },
            { label: 'Sauna', href: '#nachmittag' },
            { label: 'Küche', href: '#abend' },
            { label: 'Zimmer', href: '#rooms' },
          ]}
          ctaLabel="Zimmer anfragen"
          ctaHref="#booking"
        />
      </div>
      <Day />
      <Booking />
      <Footer
        brandName="Hochlicht"
        blurb="Ein kleines Berghotel am Grimmsee. Zwölf Zimmer, eine Sauna und sehr viel Himmel."
        ctaLabel="Rezeption anrufen"
        contact={{
          address: 'Seeuferweg 3\n8990 Grimmsee\nÖsterreich',
          phone: '+43 3622 555010',
          email: 'servus@hochlicht.example',
          hours: [
            { label: 'Anreise', value: 'ab 15:00' },
            { label: 'Abreise', value: 'bis 11:00' },
            { label: 'Rezeption', value: '07:00 – 21:00' },
          ],
        }}
      />
    </div>
  );
}
