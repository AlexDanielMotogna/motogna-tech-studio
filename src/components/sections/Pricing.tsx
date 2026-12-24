'use client';

import { CSSProperties } from 'react';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { formatPrice, packagePrices, startingPrices } from '@/lib/quote-options';
import Container from '../ui/Container';
import { buttonStyles } from '../ui/Button';
import InView from '../ui/InView';

export default function Pricing() {
  const { t, path, locale } = useLocale();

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

              <div className="flex flex-wrap items-baseline gap-x-2 mb-2">
                <span className={`text-sm ${pkg.highlighted ? 'text-white/80' : 'text-neutral-500'}`}>
                  {t.pricing.startingFrom}
                </span>
                <span className={`text-4xl font-semibold ${pkg.highlighted ? 'text-white' : 'text-neutral-900'}`}>
                  {formatPrice(packagePrices[pkg.key], locale)}
                </span>
                <span className={`whitespace-nowrap text-sm ${pkg.highlighted ? 'text-white/80' : 'text-neutral-500'}`}>
                  {t.pricing.vat}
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

              <Link href={path('/quote')} className={buttonStyles(pkg.highlighted ? 'inverse' : 'secondary')}>
                {t.pricing.cta}
              </Link>
            </InView>
          ))}
        </div>

        <div className="pt-8 border-t border-neutral-200">
          <p className="text-sm text-neutral-500 text-center max-w-2xl mx-auto">
            {t.pricing.note
              .replace('{shop}', formatPrice(startingPrices.ecommerce, locale))
              .replace('{webapp}', formatPrice(startingPrices.webapp, locale))}{' '}
            <Link href={path('/quote')} className="font-medium text-accent hover:underline">{t.pricing.configure}</Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
