'use client';

import { CSSProperties } from 'react';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { filterWork } from '@/lib/projects';
import Container from '../ui/Container';
import CornerWaves from '../ui/CornerWaves';
import InView from '../ui/InView';
import { BrowserArt, GlobeArt, LayersArt, PhoneArt, SoftwareArt } from '../ui/ServiceArt';

const icons = {
  software: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z',
  websites: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
  design: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
  apps: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  mobile: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
};

const cardStyle = 'group relative isolate overflow-hidden rounded-2xl ring-2 ring-white shadow-[0_10px_34px_rgba(40,60,140,0.09)] transition-shadow duration-250 hover:shadow-[0_16px_44px_rgba(40,60,140,0.16)]';

function Icon({ name, className }: { name: keyof typeof icons; className: string }) {
  return (
    <div className={`flex items-center justify-center rounded-xl text-white ${className}`}>
      <svg className="h-1/2 w-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={icons[name]} />
      </svg>
    </div>
  );
}

function Features({ items, color, className }: { items: string[]; color: string; className: string }) {
  return (
    <ul className={className}>
      {items.map((item, i) => (
        <li key={item} className="flex items-start gap-3 text-neutral-800">
          <svg style={{ '--i': i } as CSSProperties} className={`tick mt-0.5 h-5 w-5 shrink-0 ${color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} pathLength={1} d="M5 13l4 4L19 7" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}

const Arrow = () => (
  <svg className="h-5 w-5 transition-transform duration-250 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12h16m-6-6l6 6-6 6" />
  </svg>
);

export default function Services() {
  const { t, path } = useLocale();
  const { software } = t.services;
  const list = (s: { feature1: string; feature2: string; feature3: string }) => [s.feature1, s.feature2, s.feature3];

  const services = [
    { key: 'websites', href: '#work', onClick: () => filterWork('websites'), art: <GlobeArt />, card: 'bg-linear-to-br from-[#f0fdf8] to-[#e0f8f2]', icon: 'bg-[#079a6d]', tick: 'text-[#078a62]' },
    { key: 'design', href: '/demos', onClick: undefined, art: <LayersArt />, card: 'bg-linear-to-br from-[#f7f4ff] to-[#ece6fe]', icon: 'bg-[#7a4df0]', tick: 'text-[#6d3df0]' },
    { key: 'apps', href: '#work', onClick: () => filterWork('platforms'), art: <BrowserArt />, card: 'bg-linear-to-br from-[#fffaf4] to-[#ffefdd]', icon: 'bg-[#e2700f]', tick: 'text-[#d65f06]' },
    { key: 'mobile', href: '#contact', onClick: undefined, art: <PhoneArt />, card: 'bg-linear-to-br from-[#fff5fa] to-[#fde5f1]', icon: 'bg-[#d6459a]', tick: 'text-[#cc2f88]' },
  ] as const;

  return (
    <section id="services" className="relative isolate overflow-hidden bg-white py-20 lg:py-30">
      <CornerWaves />
      <Container>
        <p className="mb-5 flex items-center gap-3 text-sm font-medium uppercase tracking-wide text-neutral-800">
          <span className="h-[3px] w-9 bg-accent" />
          {t.services.title}
        </p>
        <div className="mb-12 grid gap-6 lg:mb-14 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
          <h2 className="text-[2rem] font-semibold text-neutral-900 lg:text-5xl">
            {t.services.headline} <span className="text-accent">{t.services.headlineAccent}</span>
          </h2>
          <p className="max-w-md text-pretty text-lg text-neutral-600 lg:border-l lg:border-neutral-300 lg:py-2 lg:pl-10">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-[1.65fr_1fr_1fr]">
          <InView className={`${cardStyle} bg-linear-to-br from-[#f5f8ff] to-[#dfe7ff] p-7 md:col-span-2 xl:col-span-1 xl:row-span-2 xl:p-8`}>
            <div className="flex h-full flex-col gap-10 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <div className="flex min-w-0 flex-1 flex-col self-stretch">
                <Icon name="software" className="mb-5 h-14 w-14 bg-accent" />
                <h3 className="hyphens-auto text-[1.7rem] font-semibold text-neutral-900 xl:text-3xl">{software.title}</h3>
                <p className="mt-3 text-pretty text-neutral-600">{software.description}</p>
                <Features items={list(software)} color="text-accent" className="mb-8 mt-6 space-y-3.5" />
                <a
                  href="#work"
                  onClick={() => filterWork('software')}
                  className="btn-brand mt-auto inline-flex w-fit items-center gap-3 whitespace-nowrap rounded-lg px-6 py-3 font-medium text-white"
                >
                  {t.services.cta}
                  <Arrow />
                </a>
              </div>
              <div className="relative mx-auto h-[290px] w-[220px] shrink-0 sm:mx-0 md:max-xl:mr-10 xl:-mr-4">
                <SoftwareArt />
              </div>
            </div>
          </InView>

          {services.map(({ key, href, onClick, art, card, icon, tick }) => {
            // Link does not scroll again when the URL already ends in the same hash
            const Anchor = href.startsWith('#') ? 'a' : Link;
            return (
              <InView key={key} className={`${cardStyle} ${card} flex flex-col p-6`}>
                {art}
                <Icon name={key} className={`mb-3 h-11 w-11 ${icon}`} />
                <h3 className="hyphens-auto text-xl font-semibold text-neutral-900">{t.services[key].title}</h3>
                <p className="mt-1.5 text-pretty text-sm text-neutral-600">{t.services[key].description}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <Features items={list(t.services[key])} color={tick} className="space-y-2 text-sm" />
                  <Anchor
                    href={href.startsWith('/') ? path(href) : href}
                    onClick={onClick}
                    aria-label={t.services[key].title}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/80 text-neutral-900 ring-1 ring-neutral-200 transition-colors after:absolute after:inset-0 hover:bg-white"
                  >
                    <Arrow />
                  </Anchor>
                </div>
              </InView>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
