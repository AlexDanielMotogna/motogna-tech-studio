'use client';

import { CSSProperties, useRef, useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import { photo } from '@/lib/img';

const heading = 'text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.98] [font-family:var(--font-display)]';
const PRICE = 2.2;
const MAX = 5;
const euro = (value: number) => value.toLocaleString('de-DE', { minimumFractionDigits: 2 });

const flavours = [
  { name: 'Pistazie', color: '#b5cc6e', bits: '#6d8a34', page: '#ffd0de', from: 'Pistazien aus Bronte, sonst fast nichts', vegan: false },
  { name: 'Himbeere', color: '#ea3f6c', bits: '#a81843', page: '#ffd9a8', from: 'Himbeeren aus Puch bei Weiz', vegan: true },
  { name: 'Marille', color: '#ffa53c', bits: '#d9711a', page: '#c4e6f5', from: 'Marillen aus der Wachau', vegan: true },
  { name: 'Zitrone', color: '#ffe55c', bits: '#d8b400', page: '#ffc3b0', from: 'Amalfi, mit Schale', vegan: true },
  { name: 'Schokolade', color: '#6b3a26', bits: '#3b1c10', page: '#ffc9dd', from: '70 Prozent Kakao', vegan: true },
  { name: 'Heidelbeere', color: '#7462d3', bits: '#42339c', page: '#ffe58a', from: 'Im Juli selbst gepflückt', vegan: true },
  { name: 'Vanille', color: '#fff1c2', bits: '#7a5a2a', page: '#ffb38f', from: 'Ganze Schoten, Heumilch', vegan: false },
  { name: 'Minze', color: '#85dcb9', bits: '#3c2016', page: '#fff0a0', from: 'Frische Blätter, dunkle Splitter', vegan: false },
];

const lean = [0, 7, -6, 8, -4];
const crumbs = [[-38, -28], [-14, -48], [18, -36], [42, -16], [-48, 0], [-20, -10], [8, -2], [34, 10], [-4, -26], [24, -56]];

function Cone({ scoops }: { scoops: { id: number; flavour: number }[] }) {
  return (
    <svg viewBox="0 -70 300 680" className="mx-auto h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="waffle" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(38) skewX(-14)">
          <rect width="26" height="26" fill="#f0b05c" />
          <path d="M0 0H26M0 0V26" stroke="#c97b2c" strokeWidth="5" />
        </pattern>
      </defs>
      <path d="M76 366H224L160 596q-10 16-20 0z" fill="url(#waffle)" />
      <path d="M150 366H224L160 596q-5 8-10 8z" fill="#a85a17" fillOpacity="0.22" />
      {scoops.map(({ id, flavour }, i) => {
        const { color, bits } = flavours[flavour];
        return (
          <g key={id} transform={`translate(${150 + lean[i]} ${342 - i * 76})`}>
            <g className="scoop">
              <path d="M-76 10A76 76 0 1 1 76 10q-4 24-20 15q-10 15-26 4q-14 15-30 2q-16 13-30-2q-14 11-28-5q-14 5-18-14z" fill={color} />
              <path d="M-76 10q4 19 18 14q14 16 28 5q14 15 30 2q16 13 30-2q16 11 26-4q16 9 20-15q-30 14-76 12t-76-12z" fill={bits} fillOpacity="0.3" />
              <path d="M-50 -34Q-34 -60 -6 -62" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="11" strokeLinecap="round" />
              {crumbs.map(([x, y], n) => <rect key={n} x={x} y={y} width="8" height="5" rx="2" fill={bits} transform={`rotate(${n * 47} ${x} ${y})`} />)}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function Party() {
  const [guests, setGuests] = useState(60);
  const scoops = Math.ceil((guests * 2.3) / 10) * 10;
  return (
    <section id="party" className="bg-[var(--ink)] py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className={heading}>Der Eiswagen kommt auch zu Ihnen.</h2>
          <p className="mt-6 max-w-lg text-xl leading-relaxed">Hochzeit, Schulfest oder einfach Dienstag. Sie sagen, wie viele kommen, wir rechnen in Kugeln.</p>
        </div>
        <div className="rounded-[2.5rem] bg-white p-7 text-[var(--ink)] sm:p-10">
          <label htmlFor="guests" className="text-2xl font-semibold">{guests} Gäste</label>
          <input id="guests" type="range" min={20} max={200} step={10} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="mt-5 block w-full accent-[#ea3f6c]" />
          <div className="mt-8 flex flex-wrap gap-1.5" aria-hidden="true">
            {Array.from({ length: scoops / 10 }, (_, i) => <span key={i} className="h-6 w-6 rounded-full" style={{ background: flavours[i % flavours.length].color }} />)}
          </div>
          <p className="mt-7 text-xl" aria-live="polite">Das sind rund <strong>{scoops} Kugeln</strong> und {guests > 110 ? 'zwei Leute' : 'eine Person'} am Wagen. Zusammen <strong>€ {(scoops * 2 + (guests > 110 ? 260 : 160)).toLocaleString('de-DE')}</strong>.</p>
        </div>
      </div>
    </section>
  );
}

export default function GelatoDemo() {
  const nextId = useRef(3);
  const [scoops, setScoops] = useState([{ id: 0, flavour: 2 }, { id: 1, flavour: 1 }, { id: 2, flavour: 0 }]);
  const full = scoops.length === MAX;
  const page = scoops.length ? flavours[scoops[scoops.length - 1].flavour].page : '#fff4d6';
  const add = (flavour: number) => {
    if (!full) setScoops([...scoops, { id: nextId.current++, flavour }]);
  };

  return (
    <div className="melt bg-[var(--bg)]" style={{ '--bg': page } as CSSProperties}>
      <DemoNav
        brandName="Drei Kugeln"
        links={[
          { label: 'Sorten', href: '#flavours' },
          { label: 'Eiswagen', href: '#party' },
          { label: 'Kontakt', href: '#contact' },
        ]}
        ctaLabel="Eiswagen buchen"
        ctaHref="#party"
      />

      <section className="mx-auto grid max-w-7xl gap-x-12 px-5 pb-16 sm:px-8 lg:min-h-[46rem] lg:grid-cols-[1.25fr_1fr] lg:grid-rows-[1fr_auto]">
        <h1 className="self-center pt-10 text-[clamp(3.6rem,10vw,9.5rem)] leading-[0.86] [font-family:var(--font-display)]">Wie viele schaffst du?</h1>
        <div className="h-[31rem] pt-4 lg:row-span-2 lg:h-[46rem]"><Cone scoops={scoops} /></div>
        <div>
          <div className="flex flex-wrap gap-2.5">
            {flavours.map((f, i) => (
              <button key={f.name} type="button" disabled={full} onClick={() => add(i)} className="flex cursor-pointer items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-5 text-lg font-semibold transition-transform hover:-rotate-2 active:scale-90 disabled:cursor-not-allowed disabled:opacity-50">
                <span className="h-8 w-8 rounded-full" style={{ background: f.color }} />
                {f.name}
              </button>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xl">
            <p aria-live="polite" className="font-semibold">
              {scoops.length === 0 ? 'Nur die Waffel? Auch gut.' : `${scoops.length} ${scoops.length === 1 ? 'Kugel' : 'Kugeln'}, € ${euro(scoops.length * PRICE)}`}
              {full && '. Mehr hält die Waffel nicht.'}
            </p>
            {scoops.length > 0 && <button type="button" onClick={() => setScoops(scoops.slice(0, -1))} className="cursor-pointer rounded-full bg-[var(--ink)] px-6 py-3 text-lg font-semibold text-white transition-transform active:scale-90">Oberste wegessen</button>}
          </div>
        </div>
      </section>

      <section id="flavours" className="rounded-t-[3rem] bg-white py-20 lg:rounded-t-[5rem] lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <h2 className={heading}>Heute in der Vitrine</h2>
            <ul className="mt-10">
              {flavours.map((f) => (
                <li key={f.name} className="flex items-center gap-5 py-3.5">
                  <span className="h-14 w-14 shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 32% 28%, #ffffff88 0 12%, transparent 13%), ${f.color}` }} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-2xl [font-family:var(--font-display)]">{f.name}</h3>
                    <p className="text-lg text-[var(--muted)]">{f.from}</p>
                  </div>
                  {f.vegan && <span className="rounded-full bg-[#dff3d3] px-4 py-1.5 font-semibold text-[#2d5a1c]">vegan</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-6">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] lg:rotate-2">
              <Image src={photo('kugeln-tray')} alt="Eiswannen mit Pistazie, Schokolade und Vanille" fill quality={90} sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" />
            </div>
            <p className="mt-8 text-xl leading-relaxed">Wir rühren jeden Morgen ab fünf Uhr. Was am Abend übrig ist, bekommt der Nachbar. Deshalb schmeckt es am nächsten Tag wieder frisch.</p>
          </div>
        </div>
      </section>

      <Party />

      <div className="[--bg:#fff4d6]">
        <Footer
          brandName="Drei Kugeln"
          blurb="Eis aus dem Mürztal. Jeden Morgen gerührt, meistens bis zum Abend weg."
          ctaLabel="Anrufen"
          contact={{
            address: 'Bahnhofplatz 4\n8600 Bruck an der Mur\nÖsterreich',
            phone: '+43 3862 555330',
            email: 'hallo@dreikugeln.example',
            hours: [
              { label: 'März – Mai', value: '12:00 – 19:00' },
              { label: 'Juni – August', value: '11:00 – 22:00' },
              { label: 'Winter', value: 'Wir schlafen' },
            ],
          }}
        />
      </div>
    </div>
  );
}
