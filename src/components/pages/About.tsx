'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/ui/Container';
import Label from '@/components/ui/Label';
import PageHero from '@/components/ui/PageHero';

const primary = 'btn-brand inline-flex items-center gap-3 rounded-lg px-6 py-3 font-medium text-white';

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`h-4 w-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16m-6-6l6 6-6 6" />
    </svg>
  );
}

export default function About() {
  const { t, path } = useLocale();
  const { hero, story, values, approach, cta } = t.about;

  return (
    <>
      <Header />
      <main>
        <PageHero
          label={t.nav.about}
          title={hero.title}
          titleAccent={hero.titleAccent}
          subtitle={hero.subtitle}
          image="/images/about-coding.jpg"
          imageClass="object-left-top lg:translate-y-12"
        >
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#story" className={primary}>
              {story.title}
              <Arrow className="rotate-90" />
            </a>
            <Link
              href={path('/#contact')}
              className="inline-flex items-center rounded-lg border border-neutral-300 bg-white px-6 py-3 font-medium text-neutral-900 transition-colors hover:border-accent hover:text-accent"
            >
              {cta.button}
            </Link>
          </div>
        </PageHero>

        <section id="story" className="py-20 lg:py-28">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-linear-to-b from-[#b9cdf3] to-[#e9f0fd]">
                <Image
                  src="/images/Alex.png"
                  alt="Alex Daniel Motogna"
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <Label>{story.title}</Label>
                <h2 className="mt-5 text-[2rem] text-neutral-900 lg:text-5xl">{story.headline}</h2>
                <div className="mt-6 max-w-xl space-y-4 text-pretty text-lg text-neutral-600">
                  <p>{story.p1}</p>
                  <p>{story.p2}</p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="pb-20 lg:pb-28">
          <Container>
            <h2 className="[font:inherit] [letter-spacing:inherit]">
              <Label>{values.title}</Label>
            </h2>
            <div className="mt-8 grid divide-y divide-neutral-200 md:grid-cols-3 md:divide-x md:divide-y-0">
              {[values.quality, values.transparency, values.partnership].map((value) => (
                <div key={value.title} className="py-6 md:px-8 md:py-2 md:first:pl-0 md:last:pr-0 lg:px-12">
                  <h3 className="text-2xl text-neutral-900">{value.title}</h3>
                  <p className="mt-2 max-w-xs text-pretty text-neutral-600">{value.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="relative isolate overflow-hidden bg-ink py-16 text-white lg:py-20">
          <svg aria-hidden="true" viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute inset-0 -z-10 h-full w-full">
            <path d="M620 320C860 190 1010 250 1160 190S1340 60 1440 40V320Z" fill="#1a2768" />
            <path d="M760 320C940 250 1080 300 1230 250S1390 160 1440 150V320Z" fill="#243694" />
          </svg>
          <Container>
            <Label dark>{approach.title}</Label>
            <div className="mt-6 grid items-center gap-6 lg:grid-cols-2 lg:gap-0">
              <h2 className="text-[2rem] lg:text-5xl">
                {approach.headline.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </h2>
              <p className="max-w-lg text-pretty text-lg text-[#dfe4fa] lg:border-l lg:border-white/40 lg:py-3 lg:pl-12">
                {approach.description}
              </p>
            </div>
          </Container>
        </section>

        <section className="py-20 text-center lg:py-28">
          <Container>
            <h2 className="text-[2rem] text-neutral-900 lg:text-5xl">{cta.title}</h2>
            <p className="mt-4 text-lg text-neutral-600">{cta.subtitle}</p>
            <Link href={path('/#contact')} className={`${primary} mt-8`}>
              {cta.button}
              <Arrow />
            </Link>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
