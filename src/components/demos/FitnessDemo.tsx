'use client';

import { CSSProperties, useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import { photo } from '@/lib/img';

const heading = 'wide text-[clamp(2rem,5.2vw,4.75rem)] leading-[0.98] tracking-tight';

const programs = [
  ['Functional & CrossFit', 'Hochintensive Workouts mit Langhantel, Kettlebell und Eigengewicht. Skalierbar für jedes Level.'],
  ['HIIT & Conditioning', '45 Minuten Vollgas. Maximaler Kalorienverbrauch, maximaler Spaß in der Gruppe.'],
  ['Mobility & Recovery', 'Gezielte Beweglichkeit und Regeneration, damit du langfristig verletzungsfrei bleibst.'],
];

const coaches = [
  { name: 'Tom Berger', role: 'Head Coach, CrossFit L2', image: 60 },
  { name: 'Lena Maier', role: 'Mobility & Strength', image: 61 },
  { name: 'Marco Reiter', role: 'HIIT & Conditioning', image: 62 },
  { name: 'Nina Klar', role: 'Nutrition Coach', image: 63 },
];

const week = [
  { day: 'Montag', slots: [['06:30', 'Morning WOD', 'Lena'], ['18:00', 'CrossFit', 'Tom'], ['19:30', 'HIIT', 'Marco']] },
  { day: 'Dienstag', slots: [['07:00', 'Strength', 'Tom'], ['18:00', 'Mobility', 'Lena']] },
  { day: 'Mittwoch', slots: [['06:30', 'Morning WOD', 'Marco'], ['18:00', 'CrossFit', 'Lena'], ['19:30', 'Conditioning', 'Tom']] },
  { day: 'Donnerstag', slots: [['07:00', 'Strength', 'Marco'], ['18:30', 'HIIT', 'Lena']] },
  { day: 'Freitag', slots: [['17:00', 'Open Gym', 'Team'], ['18:30', 'Team WOD', 'Tom']] },
];

const plans = [
  { name: 'Flex', price: '€ 49', desc: '8 Kurse pro Monat', features: ['8 Kurse / Monat', 'App-Buchung', 'Keine Bindung'], cta: 'Flex starten' },
  { name: 'Pro', price: '€ 79', desc: 'Unbegrenzt trainieren', features: ['Unbegrenzte Kurse', 'Open Gym Zugang', 'Ernährungsplan', '1× PT / Monat'], cta: 'Probetraining buchen', popular: true },
  { name: 'Team', price: '€ 129', desc: 'Für 2 Personen', features: ['Alles aus Pro', 'Gilt für 2 Personen', 'Priorisierte Buchung'], cta: 'Team starten' },
];

function Timetable() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <section id="schedule" className="bg-[var(--ink)] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className={heading}>Diese Woche bei PULSE</h2>
        <p className="mt-5 text-xl" aria-live="polite">
          {picked.length === 0
            ? 'Tippe auf die Kurse, die du besuchen willst.'
            : `${picked.length} ${picked.length === 1 ? 'Kurs' : 'Kurse'} in deinem Plan. In der Demo wird nichts gebucht.`}
        </p>
        <div className="mt-10 grid gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {week.map(({ day, slots }) => (
            <div key={day}>
              <h3 className="mb-3 text-lg font-bold">{day}</h3>
              <div className="space-y-2">
                {slots.map(([time, name, coach]) => {
                  const id = `${day} ${time}`;
                  const on = picked.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(id)}
                      className={`block w-full cursor-pointer p-4 text-left transition-colors active:scale-[0.98] ${
                        on ? 'bg-[var(--brand)] text-[var(--ink)]' : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      <span className="flex justify-between tabular-nums">
                        {time}
                        <span aria-hidden="true" className="font-bold">{on ? '✓' : '+'}</span>
                      </span>
                      <span className="mt-1 block text-lg font-bold leading-tight">{name}</span>
                      <span className="block">mit {coach}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FitnessDemo() {
  return (
    <div style={{ '--brand-weight': 900 } as CSSProperties}>
      <DemoNav
        brandName="PULSE Athletic"
        links={[
          { label: 'Programme', href: '#programs' },
          { label: 'Coaches', href: '#coaches' },
          { label: 'Stundenplan', href: '#schedule' },
          { label: 'Mitgliedschaft', href: '#pricing' },
          { label: 'Kontakt', href: '#contact' },
        ]}
        ctaLabel="Probetraining"
      />

      <section className="relative isolate overflow-hidden bg-[var(--brand)]">
        {/* Grey photo multiplied onto the lime, so the two become one print */}
        <div className="absolute inset-y-0 right-0 -z-10 w-full mix-blend-multiply opacity-35 sm:w-3/5 lg:w-1/2 lg:opacity-100">
          <Image src={photo(62)} alt="" fill priority quality={90} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[50%_25%] brightness-150 contrast-125 grayscale [mask-image:linear-gradient(90deg,transparent_12%,#000_70%)]" />
        </div>
        <div className="mx-auto flex max-w-7xl flex-col justify-center px-5 py-16 sm:px-8 lg:min-h-[44rem]">
          <h1 className="wide text-[clamp(2.6rem,8.2vw,7.75rem)] leading-[0.92] tracking-tight">
            {['Werde die', 'stärkste', 'Version', 'von dir.'].map((line, i) => (
              <span key={line} className="bulk" style={{ '--i': i } as CSSProperties}>{line} </span>
            ))}
          </h1>
          <p className="mt-8 max-w-lg text-xl font-medium leading-relaxed">
            Coached Workouts in Graz, ein Stundenplan, der zu deinem Leben passt, und eine Community, die dich pusht.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 text-lg font-bold">
            <a href="#pricing" className="rounded-lg bg-[var(--ink)] px-7 py-4 text-white transition-transform active:scale-95">Kostenloses Probetraining</a>
            <a href="#schedule" className="rounded-lg bg-white px-7 py-4 transition-transform active:scale-95">Stundenplan ansehen</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {[['1.200+', 'Aktive Mitglieder'], ['25', 'Kurse pro Woche'], ['12', 'Zertifizierte Coaches'], ['4,9', 'von 5 Sternen auf Google']].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-2 text-lg text-[var(--muted)]">{label}</dt>
              <dd className="wide text-4xl lg:text-6xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="programs" className="pb-20 lg:pb-28">
        <h2 className={`mx-auto max-w-7xl px-5 sm:px-8 ${heading}`}>Training für jedes Ziel.</h2>
        <ul className="mt-10">
          {programs.map(([title, text]) => (
            <li key={title} className="group border-t border-[var(--border)] last:border-b rounded-none! transition-colors duration-200 hover:bg-[var(--brand)]">
              <div className="mx-auto grid max-w-7xl gap-3 px-5 py-9 sm:px-8 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-12 lg:py-12">
                <h3 className="text-3xl font-black transition-[font-stretch] duration-300 [font-stretch:75%] group-hover:[font-stretch:115%] lg:text-5xl">{title}</h3>
                <p className="text-lg leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="coaches" className="bg-[var(--surface-alt)] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className={heading}>Deine Coaches.</h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {coaches.map((coach, i) => (
              <li key={coach.name} className={i % 2 ? 'mt-10 lg:mt-16' : ''}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                  <Image src={photo(coach.image)} alt={coach.name} fill sizes="(max-width: 1024px) 50vw, 310px" className="object-cover" />
                </div>
                <h3 className="mt-4 text-xl font-black lg:text-2xl">{coach.name}</h3>
                <p className="text-[var(--muted)] lg:text-lg">{coach.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Timetable />

      <section id="pricing" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className={heading}>Wähle deinen Plan.</h2>
          <div className="mt-12 grid items-end gap-4 lg:grid-cols-[1fr_1.25fr_1fr]">
            {plans.map((plan) => (
              <div key={plan.name} className={`flex flex-col rounded-2xl p-7 ${plan.popular ? 'bg-[var(--brand)] lg:p-10' : 'bg-[var(--surface-alt)]'}`}>
                <h3 className="text-2xl font-black">{plan.name}</h3>
                <p className="text-lg">{plan.desc}{plan.popular && ', unser beliebtester Plan'}</p>
                <p className="mt-6 text-lg"><span className={`wide ${plan.popular ? 'text-6xl lg:text-7xl' : 'text-5xl'}`}>{plan.price}</span> / Monat</p>
                <ul className="mt-6 space-y-2 text-lg">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3"><span aria-hidden="true" className="font-black">✓</span>{f}</li>
                  ))}
                </ul>
                <a href="#contact" className={`mt-8 rounded-lg px-6 py-4 text-center text-lg font-bold transition-transform active:scale-95 ${plan.popular ? 'bg-[var(--ink)] text-white' : 'bg-white'}`}>{plan.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <h2 className={heading}>Echte Ergebnisse, echte Menschen.</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {[
            ['In 6 Monaten fitter als je zuvor. Die Coaches sind unglaublich motivierend.', 'Julia K., Mitglied seit 2023'],
            ['Endlich ein Gym, in dem ich mich nicht verloren fühle. Top Stimmung!', 'David R., Mitglied'],
            ['Die Kurse sind hart, aber genau das hat mir gefehlt. Absolute Empfehlung.', 'Nina S., Mitglied'],
          ].map(([quote, name]) => (
            <figure key={name}>
              <blockquote className="text-2xl font-bold leading-snug">„{quote}“</blockquote>
              <figcaption className="mt-4 text-lg text-[var(--muted)]">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden text-white">
        <Image src={photo(33)} alt="" fill quality={90} sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/45" />
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-44">
          <h2 className={`max-w-4xl ${heading}`}>Dein erstes Training geht auf uns.</h2>
          <p className="mt-6 max-w-lg text-xl leading-relaxed">Komm vorbei, lern das Team kennen und finde heraus, ob PULSE zu dir passt.</p>
          <a href="#contact" className="mt-9 inline-block rounded-lg bg-[var(--brand)] px-7 py-4 text-lg font-bold text-[var(--ink)] transition-transform active:scale-95">Probetraining sichern</a>
        </div>
      </section>

      <Footer
        brandName="PULSE Athletic"
        blurb="Functional Training Studio in Graz. Stark werden, dranbleiben, Teil der Community sein."
        ctaLabel="Jetzt anrufen"
        contact={{
          address: 'Annenstraße 30\n8020 Graz\nÖsterreich',
          phone: '+43 316 998877',
          email: 'hallo@pulse-athletic.at',
          hours: [
            { label: 'Mo – Fr', value: '06:00 – 22:00' },
            { label: 'Sa', value: '08:00 – 16:00' },
            { label: 'So', value: '09:00 – 13:00' },
          ],
        }}
      />
    </div>
  );
}
