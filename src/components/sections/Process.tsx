'use client';

import { CSSProperties } from 'react';
import { useLocale } from '@/lib/locale-context';
import { tones } from '@/lib/tones';
import Container from '../ui/Container';
import InView from '../ui/InView';

export default function Process() {
  const { t } = useLocale();

  const steps = [
    {
      number: '01',
      title: t.process.step1.title,
      description: t.process.step1.description,
    },
    {
      number: '02',
      title: t.process.step2.title,
      description: t.process.step2.description,
    },
    {
      number: '03',
      title: t.process.step3.title,
      description: t.process.step3.description,
    },
    {
      number: '04',
      title: t.process.step4.title,
      description: t.process.step4.description,
    },
  ];

  const deliverables = [
    t.process.deliverables.item1,
    t.process.deliverables.item2,
    t.process.deliverables.item3,
    t.process.deliverables.item4,
  ];

  return (
    <section id="process" className="py-20 lg:py-30 bg-white">
      <Container>
        <div className="max-w-2xl mb-12 lg:mb-16">
          <h2 className="text-[2rem] lg:text-5xl font-semibold text-neutral-900 mb-4">
            {t.process.title}
          </h2>
          <p className="text-lg text-neutral-600">
            {t.process.subtitle}
          </p>
        </div>

        <InView className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="step relative" style={{ '--i': index } as CSSProperties}>
              <div className={`text-5xl lg:text-6xl w-fit bg-clip-text font-mono font-medium tracking-tighter text-transparent mb-4 ${tones[index].solid}`}>
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">{step.title}</h3>
              <p className="text-neutral-600">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8">
                  <svg className="w-6 h-6 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </InView>

        <InView className="rounded-2xl bg-linear-to-r from-[#e4e8ff] via-[#f5f6fa] to-[#dfe4ff] p-8">
          <h4 className="text-lg font-semibold text-neutral-900 mb-6">
            {t.process.deliverables.title}
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {deliverables.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <svg style={{ '--i': index } as CSSProperties} className="tick w-6 h-6 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} pathLength={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-neutral-800">{item}</span>
              </div>
            ))}
          </div>
        </InView>
      </Container>
    </section>
  );
}
