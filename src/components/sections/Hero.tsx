'use client';

import { CSSProperties, Fragment, PointerEvent, useState } from 'react';
import { useLocale } from '@/lib/locale-context';
import Container from '../ui/Container';
import Button from '../ui/Button';
import HeroScene, { HeroWave } from '../ui/HeroScene';
import ContactModal from '../ui/ContactModal';
import Snow from '../ui/Snow';

export default function Hero() {
  const { t } = useLocale();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderWords = (text: string, offset = 0) =>
    text.split(' ').map((word, i) => (
      <Fragment key={i}>
        <span className="hero-word" style={{ '--i': i + offset } as CSSProperties}>{word}</span>{' '}
      </Fragment>
    ));

  // The windows in HeroScene lean towards the mouse
  const followPointer = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--px', (((e.clientX - left) / width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty('--py', (((e.clientY - top) / height) * 2 - 1).toFixed(3));
  };

  const resetPointer = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--px', '0');
    e.currentTarget.style.setProperty('--py', '0');
  };

  return (
    <>
      <section onPointerMove={followPointer} onPointerLeave={resetPointer} className="pt-32 pb-20 lg:pt-40 lg:pb-30 relative isolate bg-linear-to-b from-[#f7f8ff] to-white overflow-hidden">
        <HeroWave />
        <Snow />
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-xl">
              <h1 className="text-[clamp(2.5rem,4.2vw,3.75rem)] font-semibold text-neutral-900 leading-[1.05] mb-6">
                {renderWords(t.hero.headline)}
                <span className="block text-accent">{renderWords(t.hero.headlineAccent, t.hero.headline.split(' ').length)}</span>
              </h1>
              <p className="text-lg text-neutral-600 leading-relaxed mb-8">
                {t.hero.subheadline}
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <Button size="lg" onClick={() => setIsModalOpen(true)}>
                  {t.hero.cta1}
                </Button>
                <Button variant="outline" size="lg" onClick={scrollToWork}>
                  {t.hero.cta2}
                </Button>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-neutral-600">{t.hero.trust1}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-neutral-600">{t.hero.trust2}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-neutral-600">{t.hero.trust3}</span>
                </div>
              </div>
            </div>

            <div className="lg:-mr-6 xl:-mr-10">
              <HeroScene />
            </div>
          </div>
        </Container>
      </section>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
