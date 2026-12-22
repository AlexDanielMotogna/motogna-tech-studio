'use client';

import { CSSProperties } from 'react';
import { useLocale } from '@/lib/locale-context';
import Container from '../ui/Container';
import Button from '../ui/Button';
import InView from '../ui/InView';

export default function Pricing() {
  const { t } = useLocale();

  const packages = [
    {
      key: 'basic' as const,
      data: t.pricing.packages.basic,
      highlighted: false,
    },
    {
      key: 'standard' as const,
      data: t.pricing.packages.standard,
      highlighted: true,
    },
    {
      key: 'premium' as const,
      data: t.pricing.packages.premium,
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 lg:py-30 bg-neutral-50">
      <Container>
        <div className="max-w-2xl mb-12 lg:mb-16">
          <h2 className="text-[2rem] lg:text-5xl font-semibold text-neutral-900 mb-4">
            {t.pricing.title}
          </h2>
          <p className="text-lg text-neutral-600">
            {t.pricing.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 items-stretch">
          {packages.map((pkg) => (
            <InView
              key={pkg.key}
              className={`relative flex flex-col p-8 transition-all duration-200 ${
                pkg.highlighted
                  ? 'bg-brand bg-brand-live text-white rounded-2xl shadow-xl shadow-[#3045ff]/30 lg:-translate-y-3'
                  : 'bg-white rounded-2xl ring-1 ring-neutral-200 hover:ring-2 hover:ring-accent text-neutral-900'
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute top-7 right-8 rounded-full px-3 py-1 bg-white text-accent text-xs font-semibold">
                  {t.pricing.popular}
                </div>
              )}

              <h3 className={`text-lg font-semibold mb-4 ${pkg.highlighted ? 'text-white' : 'text-neutral-900'}`}>
                {pkg.data.title}
              </h3>

              <div className="flex items-baseline gap-2 mb-2">
                <span className={`text-sm ${pkg.highlighted ? 'text-white/80' : 'text-neutral-500'}`}>
                  {t.pricing.startingFrom}
                </span>
                <span className={`text-4xl font-semibold ${pkg.highlighted ? 'text-white' : 'text-neutral-900'}`}>
                  {pkg.data.price}
                </span>
              </div>

              <div className={`text-sm mb-5 ${pkg.highlighted ? 'text-white/80' : 'text-neutral-500'}`}>
                {pkg.data.duration}
              </div>

              <p className={`text-sm mb-6 ${pkg.highlighted ? 'text-white' : 'text-neutral-600'}`}>
                {pkg.data.description}
              </p>

              <ul className="space-y-3 mb-6 flex-1">
                {pkg.data.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <svg
                      style={{ '--i': i } as CSSProperties}
                      className={`tick w-5 h-5 flex-shrink-0 mt-0.5 ${pkg.highlighted ? 'text-white' : 'text-accent'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path pathLength={1} strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={pkg.highlighted ? 'text-white' : 'text-neutral-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div
                className={`mb-4 pt-4 border-t ${
                  pkg.highlighted ? 'border-white/25' : 'border-neutral-200'
                }`}
              >
                <div className="flex items-baseline gap-1">
                  <span className={`text-xs font-semibold ${pkg.highlighted ? 'text-white' : 'text-neutral-900'}`}>
                    + {pkg.data.monthlyPrice}
                  </span>
                  <span className={`text-[13px] ${pkg.highlighted ? 'text-white/80' : 'text-neutral-500'}`}>
                    {t.pricing.monthlyPer}
                  </span>
                </div>
                <div className={`text-[13px] ${pkg.highlighted ? 'text-white/80' : 'text-neutral-500'}`}>
                  {t.pricing.monthlyRequired}
                </div>
              </div>

              <Button
                variant={pkg.highlighted ? 'inverse' : 'secondary'}
                className="w-full"
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {t.pricing.cta}
              </Button>
            </InView>
          ))}
        </div>

        <div className="pt-8 border-t border-neutral-200 space-y-3">
          <p className="text-sm text-neutral-600 text-center max-w-2xl mx-auto">
            {t.pricing.monthlyNote}
          </p>
          <p className="text-sm text-neutral-500 text-center max-w-2xl mx-auto">
            {t.pricing.note}
          </p>
        </div>
      </Container>
    </section>
  );
}
