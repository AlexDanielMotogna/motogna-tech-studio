'use client';

import { useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import { photo } from '@/lib/img';

const display = '[font-family:var(--font-display)] font-normal';

const courses = [
  {
    title: 'Antipasti',
    image: 46,
    items: [
      { name: 'Bruschetta Classica', desc: 'Tomaten, Knoblauch, Basilikum', price: '€ 7,50' },
      { name: 'Vitello Tonnato', desc: 'Kalbfleisch, Thunfisch-Kapern-Creme', price: '€ 12,00' },
      { name: 'Burrata & Pomodori', desc: 'Cremige Burrata, Datteltomaten', price: '€ 11,50' },
    ],
  },
  {
    title: 'Primi',
    image: 47,
    items: [
      { name: 'Tagliatelle al Ragù', desc: 'Langsam geschmortes Rindsragù', price: '€ 14,50' },
      { name: 'Ravioli di Ricotta', desc: 'Ricotta, Spinat, Salbeibutter', price: '€ 15,00' },
      { name: 'Risotto ai Funghi', desc: 'Steinpilze, Parmigiano', price: '€ 16,00' },
    ],
  },
  {
    title: 'Secondi',
    image: 51,
    items: [
      { name: 'Saltimbocca alla Romana', desc: 'Kalb, Salbei, Prosciutto', price: '€ 21,00' },
      { name: 'Branzino al Forno', desc: 'Wolfsbarsch, Zitrone, Kräuter', price: '€ 23,50' },
    ],
  },
  {
    title: 'Dolci',
    image: 44,
    items: [
      { name: 'Tiramisù della Casa', desc: '', price: '€ 7,00' },
      { name: 'Panna Cotta ai Frutti', desc: 'mit Waldbeeren', price: '€ 6,50' },
    ],
  },
];

const gallery = [
  { id: 42, alt: 'Pizza aus dem Ofen', wide: false },
  { id: 31, alt: 'Der Gastraum am Abend', wide: true },
  { id: 43, alt: 'Gäste stoßen mit Rotwein an', wide: false },
  { id: 45, alt: 'Tische am Fenster', wide: false },
  { id: 48, alt: 'Cappuccino zum Abschluss', wide: false },
];

const weekdayTimes = ['12:00', '13:00', '18:00', '19:00', '20:00'];
const days = [
  { short: 'Di', name: 'Dienstag', times: weekdayTimes },
  { short: 'Mi', name: 'Mittwoch', times: weekdayTimes },
  { short: 'Do', name: 'Donnerstag', times: weekdayTimes },
  { short: 'Fr', name: 'Freitag', times: weekdayTimes },
  { short: 'Sa', name: 'Samstag', times: ['17:00', '18:00', '19:00', '20:00', '21:00'] },
  { short: 'So', name: 'Sonntag', times: ['12:00', '13:00', '17:00', '18:00', '19:00'] },
];

function Menu() {
  const [active, setActive] = useState(1);

  return (
    <section id="menu" className="overflow-hidden bg-[var(--surface-alt)] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <h2 className={`text-4xl lg:text-6xl ${display}`}>Eine kleine Auswahl</h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {courses.map((course, i) => (
              <button
                key={course.title}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={`cursor-pointer px-5 py-2.5 text-lg font-medium transition-colors ${
                  active === i ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-white/60 hover:bg-white'
                }`}
              >
                {course.title}
              </button>
            ))}
          </div>
          <ul className="mt-10 space-y-7 lg:min-h-[19rem]">
            {courses[active].items.map((item) => (
              <li key={item.name} className="flex items-baseline justify-between gap-6">
                <div>
                  <h3 className={`text-2xl lg:text-3xl ${display}`}>{item.name}</h3>
                  {item.desc && <p className="mt-1 text-lg text-[var(--muted)]">{item.desc}</p>}
                </div>
                <span className="shrink-0 text-xl font-semibold tabular-nums">{item.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[34rem] lg:-mr-24 lg:max-w-none">
          {courses.map((course, i) => (
            <div key={course.title} data-active={active === i} className="plate absolute inset-0 overflow-hidden rounded-full bg-white">
              <Image src={photo(course.image)} alt="" fill sizes="(max-width: 1024px) 90vw, 640px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reservation() {
  const [guests, setGuests] = useState(2);
  const [day, setDay] = useState(3);
  const [time, setTime] = useState('19:00');
  const [done, setDone] = useState(false);

  const pickDay = (i: number) => {
    setDay(i);
    if (!days[i].times.includes(time)) setTime(days[i].times[0]);
  };
  const pill = (on: boolean) =>
    `cursor-pointer px-4 py-2.5 font-semibold tabular-nums transition-colors ${
      on ? 'bg-[var(--ink)] text-white' : 'bg-[var(--surface-alt)] hover:bg-[var(--border)]'
    }`;
  const persons = guests === 1 ? '1 Person' : `${guests} Personen`;

  return (
    <section id="reserve" className="relative py-20 lg:py-32">
      <Image src={photo(51)} alt="" fill sizes="100vw" quality={90} className="object-cover" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl rounded-[2rem] bg-white p-6 sm:p-10">
          {done ? (
            <div role="status">
              <h2 className={`text-4xl ${display}`}>Bis {days[day].name}!</h2>
              <p className="mt-4 text-xl leading-relaxed">
                Ihr Tisch für {persons} ist am {days[day].name} um {time} Uhr vorgemerkt.
              </p>
              <p className="mt-4 text-[var(--muted)]">Das ist eine Demo, es wurde nichts gebucht.</p>
              <button type="button" onClick={() => setDone(false)} className="mt-8 cursor-pointer bg-[var(--surface-alt)] px-6 py-3 font-semibold hover:bg-[var(--border)]">
                Auswahl ändern
              </button>
            </div>
          ) : (
            <>
              <h2 className={`text-4xl lg:text-5xl ${display}`}>Feiern Sie Ihren Abend bei uns</h2>
              <p className="mt-4 text-lg text-[var(--muted)]">
                Ob Familienessen oder besonderer Anlass: Reservieren Sie Ihren Tisch in wenigen Sekunden.
              </p>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-lg font-semibold" aria-live="polite">{persons}</span>
                <div className="flex gap-2">
                  <button type="button" aria-label="Eine Person weniger" disabled={guests === 1} onClick={() => setGuests(guests - 1)} className="h-12 w-12 cursor-pointer bg-[var(--surface-alt)] text-2xl hover:bg-[var(--border)] disabled:opacity-40">−</button>
                  <button type="button" aria-label="Eine Person mehr" disabled={guests === 10} onClick={() => setGuests(guests + 1)} className="h-12 w-12 cursor-pointer bg-[var(--surface-alt)] text-2xl hover:bg-[var(--border)] disabled:opacity-40">+</button>
                </div>
              </div>
              <div role="group" aria-label="Tag" className="mt-6 flex flex-wrap gap-2">
                {days.map((d, i) => (
                  <button key={d.short} type="button" aria-label={d.name} aria-pressed={day === i} onClick={() => pickDay(i)} className={pill(day === i)}>{d.short}</button>
                ))}
              </div>
              <div role="group" aria-label="Uhrzeit" className="mt-3 flex flex-wrap gap-2">
                {days[day].times.map((slot) => (
                  <button key={slot} type="button" aria-pressed={time === slot} onClick={() => setTime(slot)} className={pill(time === slot)}>{slot}</button>
                ))}
              </div>
              <button type="button" onClick={() => setDone(true)} className="mt-8 w-full cursor-pointer bg-[var(--brand)] px-6 py-4 text-lg font-semibold text-white transition-transform active:scale-[0.98]">
                {days[day].name}, {time} Uhr reservieren
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function RestaurantDemo() {
  return (
    <>
      <DemoNav
        brandName="Trattoria Verde"
        links={[
          { label: 'Über uns', href: '#story' },
          { label: 'Speisekarte', href: '#menu' },
          { label: 'Galerie', href: '#gallery' },
          { label: 'Bewertungen', href: '#reviews' },
          { label: 'Kontakt', href: '#contact' },
        ]}
        ctaLabel="Tisch reservieren"
        ctaHref="#reserve"
      />

      <section className="relative overflow-hidden bg-[var(--ink)] text-[var(--bg)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-16 sm:px-8 lg:min-h-[44rem] lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="relative z-10">
            <h1 className={`text-[clamp(2.9rem,6.6vw,6.25rem)] leading-[1.02] ${display}`}>Italienische Küche, mit Herz gemacht.</h1>
            <p className="mt-7 max-w-lg text-xl leading-relaxed">
              Frische Pasta, regionale Zutaten und eine Weinkarte, die Ihren Abend abrundet. Seit 1998 mitten in der Altstadt von Bruck an der Mur.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#reserve" className="rounded-full bg-[var(--brand)] px-7 py-4 text-lg font-semibold text-white transition-transform active:scale-95">Tisch reservieren</a>
              <a href="#menu" className="rounded-full bg-[var(--bg)] px-7 py-4 text-lg font-semibold text-[var(--ink)] transition-transform active:scale-95">Speisekarte ansehen</a>
            </div>
          </div>
          <div className="relative -mb-24 aspect-square w-[115%] lg:mb-0 lg:w-[125%]">
            <div className="plate-turn relative h-full w-full overflow-hidden rounded-full">
              <Image src={photo(41)} alt="Teller Penne mit Tomatensugo" fill priority quality={90} sizes="(max-width: 1024px) 115vw, 760px" className="scale-[1.04] object-cover" />
            </div>
          </div>
        </div>
        <div className="gingham relative h-16" aria-hidden="true" />
      </section>

      <section id="story" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
          <Image src={photo(32)} alt="Der Küchenchef beim Anrichten" fill quality={90} sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" />
        </div>
        <div>
          <h2 className={`text-4xl lg:text-6xl ${display}`}>Eine Familie. Eine Leidenschaft.</h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-[var(--muted)]">
            <p>Was 1998 als kleines Lokal mit fünf Tischen begann, ist heute eine feste Größe in Bruck an der Mur, geführt in zweiter Generation, mit denselben Rezepten und derselben Liebe zum Detail.</p>
            <p>Unsere Pasta machen wir jeden Morgen frisch. Unser Gemüse, unser Käse und unser Fleisch kommen von Höfen aus der Steiermark.</p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2 font-medium">
            {['Hausgemachte Pasta', 'Regionale Zutaten', 'Ausgewählte Weine', 'Hausgemachte Dolci'].map((item) => (
              <li key={item} className="rounded-full bg-[var(--surface-alt)] px-4 py-2">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Menu />

      <section id="gallery" className="py-20 lg:py-28">
        <h2 className={`mx-auto max-w-7xl px-5 text-4xl sm:px-8 lg:text-6xl ${display}`}>Ein Blick in unsere Küche</h2>
        <div
          tabIndex={0}
          role="region"
          aria-label="Galerie"
          className="mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-4 sm:px-8 xl:px-[calc(50vw-38rem)]"
        >
          {gallery.map((g) => (
            <div key={g.id} className={`relative h-80 shrink-0 snap-center overflow-hidden rounded-[2rem] lg:h-[28rem] ${g.wide ? 'w-[85vw] max-w-[44rem]' : 'w-72 lg:w-96'}`}>
              <Image src={photo(g.id)} alt={g.alt} fill sizes="(max-width: 1024px) 85vw, 700px" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <h2 className="text-xl font-semibold">Was unsere Gäste sagen</h2>
        <figure className="mt-6">
          <blockquote className={`max-w-5xl text-[clamp(2rem,5vw,4.5rem)] leading-[1.1] ${display}`}>
            „Die beste Pasta außerhalb Italiens. Wir kommen jede Woche wieder.“
          </blockquote>
          <figcaption className="mt-5 text-lg text-[var(--muted)]">Familie Hofer, Stammgäste</figcaption>
        </figure>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:gap-20">
          {[
            ['Herzlicher Service, fantastische Weinauswahl und ein wunderbares Ambiente.', 'Markus L., Google-Bewertung'],
            ['Wir haben hier unseren Hochzeitstag gefeiert. Einfach unvergesslich.', 'Sabine & Tom'],
          ].map(([quote, name]) => (
            <figure key={name}>
              <blockquote className="text-2xl leading-snug">„{quote}“</blockquote>
              <figcaption className="mt-3 text-lg text-[var(--muted)]">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Reservation />
      <div className="gingham h-16" aria-hidden="true" />

      <Footer
        brandName="Trattoria Verde"
        blurb="Authentische italienische Küche im Herzen von Bruck an der Mur. Wir freuen uns auf Ihren Besuch."
        ctaLabel="Jetzt anrufen"
        contact={{
          address: 'Hauptplatz 5\n8600 Bruck an der Mur\nÖsterreich',
          phone: '+43 3862 12345',
          email: 'reservierung@trattoria-verde.at',
          hours: [
            { label: 'Di – Fr', value: '11:30 – 22:00' },
            { label: 'Sa', value: '17:00 – 23:00' },
            { label: 'So', value: '11:30 – 21:00' },
            { label: 'Mo', value: 'Ruhetag' },
          ],
        }}
      />
    </>
  );
}
