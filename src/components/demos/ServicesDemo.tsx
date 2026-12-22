'use client';

import { CSSProperties, FormEvent, useState } from 'react';
import Image from 'next/image';
import DemoNav from '@/components/blocks/DemoNav';
import Footer from '@/components/blocks/Footer';
import InView from '@/components/ui/InView';
import { photo } from '@/lib/img';

const heading = 'text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.05] tracking-tight';
const MIN = 16;
const MAX = 28;

const steps = [
  ['Anfrage', 'Sie schildern uns Ihr Anliegen, telefonisch oder über das Formular.'],
  ['Festpreis-Angebot', 'Sie erhalten ein transparentes Angebot ohne versteckte Kosten.'],
  ['Umsetzung', 'Unser Team erledigt den Auftrag sauber, pünktlich und zuverlässig.'],
];

const tiers = [
  { name: 'Heizungs-Check', desc: 'Einmalige Prüfung', price: '€ 99', period: '', features: ['Komplette Sichtprüfung', 'Effizienz-Bericht', 'Empfehlungen'], cta: 'Buchen' },
  { name: 'Wartungsvertrag', desc: 'Sorglos das ganze Jahr', price: '€ 249', period: '/ Jahr', features: ['Jährliche Wartung', 'Vorrang im Notfall', '10% auf Reparaturen', 'Kein Anfahrtspreis'], cta: 'Vertrag anfragen', popular: true },
  { name: 'Sanierung', desc: 'Individuell geplant', price: 'Angebot', period: '', features: ['Vor-Ort-Termin', 'Detaillierte Planung', 'Festpreis-Garantie'], cta: 'Beratung anfragen' },
];

const topics = ['Heizung', 'Sanitär & Bad', 'Notfall', 'Etwas anderes'];

function Hero() {
  const [temp, setTemp] = useState(21);
  const share = (temp - MIN) / (MAX - MIN);
  // Cold blue, over soft yellow, to warm orange; a direct mix turns grey in the middle
  const background =
    share < 0.5
      ? `color-mix(in oklab, #bfe6f0, #ffe9b0 ${Math.round(share * 200)}%)`
      : `color-mix(in oklab, #ffe9b0, #ffb884 ${Math.round(share * 200 - 100)}%)`;
  const hint =
    temp < 19
      ? 'Bleibt es bei Ihnen so kühl? Dann schauen wir uns Ihre Heizung an.'
      : temp < 24
        ? 'Angenehm. So soll es sich zu Hause anfühlen.'
        : 'Schön warm. Eine gut eingestellte Heizung schafft das mit weniger Energie.';

  return (
    <section className="warmth" style={{ backgroundColor: background }}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:min-h-[44rem] lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <h1 className="text-[clamp(2.9rem,6.6vw,6rem)] font-bold leading-[0.98] tracking-tight">Ihr Zuhause in besten Händen.</h1>
          <p className="mt-7 max-w-xl text-xl leading-relaxed">
            Vom tropfenden Wasserhahn bis zur kompletten Heizungssanierung: zuverlässig, sauber und zum fairen Festpreis. Seit über 20 Jahren in Ihrer Region.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 text-lg font-semibold">
            <a href="#request" className="rounded-[14px] bg-[var(--ink)] px-7 py-4 text-white transition-transform active:scale-95">Kostenloses Angebot</a>
            <a href="#services" className="rounded-[14px] bg-white px-7 py-4 transition-transform active:scale-95">Unsere Leistungen</a>
          </div>
        </div>

        <div className="rounded-[2.5rem] bg-white p-7 sm:p-10">
          <div className="relative mx-auto max-w-72">
            <svg viewBox="0 0 200 172" fill="none" strokeWidth="16" strokeLinecap="round" aria-hidden="true">
              <defs>
                <linearGradient id="heat" x1="0" x2="1">
                  <stop stopColor="#0b86a8" />
                  <stop offset="0.55" stopColor="#ffb27a" />
                  <stop offset="1" stopColor="#e8501a" />
                </linearGradient>
              </defs>
              <path d="M39.9 160.1 A85 85 0 1 1 160.1 160.1" stroke="#e3eef1" />
              <path d="M39.9 160.1 A85 85 0 1 1 160.1 160.1" stroke="url(#heat)" pathLength={1} strokeDasharray={`${Math.max(share, 0.001)} 2`} />
            </svg>
            <p className="absolute inset-0 flex items-center justify-center pt-6 text-7xl font-bold tabular-nums" aria-hidden="true">{temp}°</p>
          </div>
          <label htmlFor="temp" className="mt-2 block text-center text-lg font-semibold">Wie warm hätten Sie es gern?</label>
          <input
            id="temp"
            type="range"
            min={MIN}
            max={MAX}
            value={temp}
            aria-valuetext={`${temp} Grad`}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="thermostat mt-3"
          />
          <p className="mt-2 min-h-14 text-center text-lg text-[var(--muted)]">{hint}</p>
        </div>
      </div>
    </section>
  );
}

function RequestForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  const field = 'mt-2 w-full border border-[#8fa9b1] bg-white px-4 py-3.5 text-lg outline-none focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/20';

  return (
    <section id="request" className="bg-[var(--brand)] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="text-white">
          <h2 className={heading}>Brauchen Sie einen verlässlichen Partner?</h2>
          <p className="mt-6 max-w-md text-xl leading-relaxed">Fordern Sie jetzt Ihr kostenloses, unverbindliches Angebot an.</p>
        </div>
        <div className="rounded-[2rem] bg-white p-6 sm:p-10">
          {sent ? (
            <div role="status">
              <h3 className="text-3xl font-bold">Danke, wir melden uns.</h3>
              <p className="mt-3 text-lg">Ihr Thema: {topic}.</p>
              <p className="mt-3 text-[var(--muted)]">Das ist eine Demo, es wurde nichts verschickt.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-7 cursor-pointer bg-[var(--surface-alt)] px-6 py-3 text-lg font-semibold">Neue Anfrage</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <fieldset>
                <legend className="text-lg font-semibold">Worum geht es?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topics.map((x) => (
                    <button
                      key={x}
                      type="button"
                      aria-pressed={topic === x}
                      onClick={() => setTopic(x)}
                      className={`cursor-pointer px-4 py-2.5 text-lg font-medium transition-colors ${topic === x ? 'bg-[var(--ink)] text-white' : 'bg-[var(--surface-alt)] hover:bg-[var(--border)]'}`}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              </fieldset>
              {topic === 'Notfall' && (
                <p className="mt-4 rounded-[14px] bg-[#ffe3d1] p-4 text-lg">
                  Bei einem Notfall rufen Sie uns bitte direkt an: <a href="tel:+433862654321" className="font-bold underline">+43 3862 654321</a>
                </p>
              )}
              <label className="mt-6 block text-lg font-semibold">
                Name
                <input required name="name" autoComplete="name" className={`font-normal ${field}`} />
              </label>
              <label className="mt-4 block text-lg font-semibold">
                Telefonnummer
                <input required name="phone" type="tel" autoComplete="tel" className={`font-normal ${field}`} />
              </label>
              <button type="submit" className="mt-7 w-full cursor-pointer bg-[var(--ink)] px-6 py-4 text-lg font-semibold text-white transition-transform active:scale-[0.98]">Angebot anfordern</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ServicesDemo() {
  return (
    <div style={{ '--brand-weight': 700 } as CSSProperties}>
      <DemoNav
        brandName="Nordhaus Haustechnik"
        links={[
          { label: 'Leistungen', href: '#services' },
          { label: 'Über uns', href: '#about' },
          { label: 'Ablauf', href: '#process' },
          { label: 'Preise', href: '#pricing' },
          { label: 'Kontakt', href: '#contact' },
        ]}
        ctaLabel="Termin anfragen"
        ctaHref="#request"
      />

      <Hero />

      <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className={`max-w-3xl ${heading}`}>Alles rund um Ihre Haustechnik.</h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
          <article className="flex flex-col overflow-hidden rounded-[2rem] bg-[var(--surface-alt)] lg:row-span-2">
            <div className="relative min-h-72 flex-1">
              <Image src={photo(34)} alt="Heizungsrohre an einer Ziegelwand" fill quality={90} sizes="(max-width: 1024px) 100vw, 720px" className="object-cover" />
            </div>
            <div className="p-7 lg:p-9">
              <h3 className="text-3xl font-bold">Heizung & Wärmepumpe</h3>
              <p className="mt-3 max-w-lg text-lg text-[var(--muted)]">Installation, Wartung und Modernisierung, von der Gastherme bis zur Wärmepumpe.</p>
            </div>
          </article>
          <article className="flex flex-col overflow-hidden rounded-[2rem] bg-[var(--surface-alt)]">
            <div className="relative min-h-44 flex-1">
              <Image src={photo(53)} alt="Armatur über einer Badewanne" fill sizes="(max-width: 1024px) 100vw, 540px" className="object-cover" />
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-bold">Sanitär & Bad</h3>
              <p className="mt-2 text-lg text-[var(--muted)]">Badsanierung, Rohrbruch, Armaturen. Sauber geplant und termingerecht umgesetzt.</p>
            </div>
          </article>
          <article className="flex flex-col justify-between gap-8 rounded-[2rem] bg-[#ffb27a] p-7 lg:p-9">
            <div>
              <h3 className="text-2xl font-bold">24/7 Notdienst</h3>
              <p className="mt-2 text-lg">Rohrbruch am Wochenende? Wir sind rund um die Uhr für Sie erreichbar.</p>
            </div>
            <a href="tel:+433862654321" className="text-[clamp(1.7rem,3.2vw,2.75rem)] font-bold tracking-tight underline decoration-2 underline-offset-8">+43 3862 654321</a>
          </article>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={heading}>Ein Meisterbetrieb, dem Sie vertrauen können.</h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-[var(--muted)]">
              <p>Seit über 20 Jahren sind wir der verlässliche Partner für Familien und Unternehmen in der Region. Unser eingespieltes Team aus Meistern und Gesellen arbeitet sauber, pünktlich und transparent.</p>
              <p>Keine versteckten Kosten, keine bösen Überraschungen: Sie wissen vorher genau, was Sie bezahlen.</p>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
            <Image src={photo(35)} alt="Techniker bei der Arbeit" fill quality={90} sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" />
          </div>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {[['20+', 'Jahre Erfahrung'], ['5.000+', 'Abgeschlossene Aufträge'], ['24/7', 'Notdienst'], ['4,8', 'von 5 Sternen bei Kunden']].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-lg text-[var(--muted)]">{label}</dt>
              <dd className="text-4xl font-bold tracking-tight lg:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="process" className="bg-[var(--surface-alt)] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className={heading}>So einfach geht’s.</h2>
          <InView className="relative mt-14">
            <div className="pipe absolute bottom-10 left-6 top-6 w-4 md:bottom-auto md:left-0 md:right-0 md:top-6 md:h-4 md:w-auto" aria-hidden="true" />
            <ol className="relative grid gap-12 md:grid-cols-3 md:gap-10">
              {steps.map(([title, text], i) => (
                <li key={title} className="flex gap-6 md:block">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-2xl font-bold text-white ring-8 ring-[var(--surface-alt)]">{i + 1}</span>
                  <div>
                    <h3 className="text-2xl font-bold md:mt-7">{title}</h3>
                    <p className="mt-2 max-w-sm text-lg text-[var(--muted)]">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </InView>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className={heading}>Transparente Pakete.</h2>
        <div className="mt-12 space-y-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`grid items-center gap-6 rounded-[2rem] p-7 lg:grid-cols-[1.1fr_1.5fr_0.9fr_auto] lg:gap-10 lg:px-10 ${
                tier.popular ? 'bg-[var(--ink)] text-white lg:py-12' : 'bg-white'
              }`}
            >
              <div>
                <h3 className="text-2xl font-bold">{tier.name}</h3>
                <p className="mt-1 text-lg">{tier.desc}</p>
              </div>
              <ul className="grid gap-x-6 gap-y-1.5 text-lg sm:grid-cols-2">
                {tier.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <p className="text-lg"><span className="text-4xl font-bold tracking-tight">{tier.price}</span> {tier.period}</p>
              <a href="#request" className={`rounded-[14px] px-6 py-3.5 text-center text-lg font-semibold transition-transform active:scale-95 lg:w-52 ${tier.popular ? 'bg-[#ffb27a] text-[var(--ink)]' : 'bg-[var(--surface-alt)]'}`}>{tier.cta}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <h2 className={heading}>Kunden, die uns vertrauen.</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {[
            ['Schnell, sauber und freundlich. Die neue Wärmepumpe läuft einwandfrei.', 'Familie Berger, Kapfenberg', '#dff0f3'],
            ['Sonntagabend Rohrbruch, innerhalb einer Stunde war jemand da. Top!', 'Herr Wagner, Notdienst-Kunde', '#ffe3d1'],
            ['Faires Festpreis-Angebot, keine bösen Überraschungen. Sehr zu empfehlen.', 'Frau Klein, Badsanierung', '#dff0f3'],
          ].map(([quote, name, background]) => (
            <figure key={name}>
              <blockquote style={{ background }} className="rounded-[2rem] rounded-bl-none p-7 text-xl font-medium leading-relaxed">„{quote}“</blockquote>
              <figcaption className="mt-4 text-lg text-[var(--muted)]">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <RequestForm />

      <Footer
        brandName="Nordhaus Haustechnik"
        blurb="Ihr Meisterbetrieb für Heizung, Sanitär und Klima. Zuverlässig und fair, seit über 20 Jahren."
        ctaLabel="Jetzt anrufen"
        contact={{
          address: 'Industriestraße 12\n8605 Kapfenberg\nÖsterreich',
          phone: '+43 3862 654321',
          email: 'office@nordhaus-haustechnik.at',
          hours: [
            { label: 'Mo – Fr', value: '07:30 – 17:00' },
            { label: 'Sa', value: 'Nach Vereinbarung' },
            { label: 'Notdienst', value: '24 / 7' },
          ],
        }}
      />
    </div>
  );
}
