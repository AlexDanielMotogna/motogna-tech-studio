'use client';

import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { useLocale } from '@/lib/locale-context';
import Header from '../Header';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Modal from '../ui/Modal';
import ProgressBar from './ProgressBar';
import {
  bookingOptions,
  compatibleFeatures,
  designOptions,
  emptyQuote,
  formatPrice,
  isScopeComplete,
  isWebsite,
  MAX_LANGUAGES,
  MAX_OTHER_PAGES,
  mobileOptions,
  pageOptions,
  paymentOptions,
  projectTypes,
  serviceOptions,
  shopOptions,
  startingPrices,
  type ProjectType,
  type PublicEstimate,
  type QuoteState,
} from '@/lib/quote-options';

const TOTAL_STEPS = 5;
const label = 'mb-2 block text-sm font-semibold text-neutral-900';
const field = 'w-full border border-[#b9c2dc] bg-white px-4 py-3 outline-none transition-colors placeholder:text-neutral-500 focus:border-accent focus:ring-4 focus:ring-accent/15';

const icons: Record<ProjectType, { d: string; tile: string }> = {
  landing: { d: 'M4 5h16v14H4zM4 9h16', tile: 'bg-accent' },
  corporate: { d: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3', tile: 'bg-[#1c2a7a]' },
  blog: { d: 'M4 20l1-4L16 5l3 3L8 19zM13 20h7', tile: 'bg-[#c2410c]' },
  ecommerce: { d: 'M6 8h12l1 12H5zM9 8V7a3 3 0 016 0v1', tile: 'bg-[#0b8f5a]' },
  webapp: { d: 'M9 8l-4 4 4 4M15 8l4 4-4 4', tile: 'bg-[#0e7490]' },
  mobile: { d: 'M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2', tile: 'bg-[#7a4df0]' },
  webmobile: { d: 'M13 17H4V5h16v4M8 21h5M16 12h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7a1 1 0 011-1z', tile: 'bg-[#be185d]' },
  software: { d: 'M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0zM4 6c0 4 16 4 16 0M4 12c0 4 16 4 16 0', tile: 'bg-ink' },
};

function Line({ d, className }: { d: string; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors ${on ? 'bg-accent text-white' : 'bg-white ring-1 ring-[#b9c2dc]'}`}>
      {on && <Line d="M5 13l4 4L19 7" className="h-3.5 w-3.5" />}
    </span>
  );
}

const card = (selected: boolean) =>
  `rounded-2xl transition-all ${selected ? 'bg-[#e9eeff] ring-2 ring-accent' : 'bg-white ring-1 ring-[#dde4fa] hover:ring-2 hover:ring-[#a9b8f5]'}`;

function Option({ selected, onClick, className = '', children }: { selected: boolean; onClick: () => void; className?: string; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick} className={`cursor-pointer rounded-2xl text-left ${card(selected)} ${className}`}>
      {children}
    </button>
  );
}

function Step({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-2 text-2xl font-semibold text-neutral-900 lg:text-4xl">{title}</h1>
      <p className="mb-8 text-neutral-600">{intro}</p>
      {children}
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10 last:mb-0">
      <h2 className="mb-4 text-lg font-semibold text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}

function Counter({ name, hint, value, min, max, onChange, fewer, more }: {
  name: string; hint?: string; value: number; min: number; max: number; onChange: (value: number) => void; fewer: string; more: string;
}) {
  const button = 'flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[#e9eeff] text-accent transition-colors hover:bg-[#d9e0ff] disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 ring-1 ring-[#dde4fa]">
      <span className="min-w-0">
        <span className="block font-medium text-neutral-900">{name}</span>
        {hint && <span className="block text-sm text-neutral-600">{hint}</span>}
      </span>
      <span className="flex shrink-0 items-center gap-1">
        <button type="button" className={button} aria-label={`${fewer}: ${name}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Line d="M6 12h12" className="h-4 w-4" /></button>
        <span className="w-9 text-center font-semibold tabular-nums text-neutral-900" aria-live="polite">{value}</span>
        <button type="button" className={button} aria-label={`${more}: ${name}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Line d="M6 12h12M12 6v12" className="h-4 w-4" /></button>
      </span>
    </div>
  );
}

const toggle = <T extends string>(list: T[], id: T) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export default function QuoteWizard() {
  const { t, ui, locale } = useLocale();
  const q = t.quote;
  const [step, setStep] = useState(1);
  const [quote, setQuote] = useState<QuoteState>(emptyQuote);
  const [answer, setAnswer] = useState<{ key: string; estimate: PublicEstimate | null } | null>(null);
  const [contact, setContact] = useState({ name: '', email: '', phone: '', notes: '' });
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const key = JSON.stringify(quote);
  const started = quote.project !== null;
  useEffect(() => {
    if (!started) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch('/api/quote/estimate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: key, signal: controller.signal });
        const estimate: PublicEstimate | null = response.ok ? await response.json() : null;
        if (!controller.signal.aborted) setAnswer({ key, estimate });
      } catch {
        if (!controller.signal.aborted) setAnswer({ key, estimate: null });
      }
    }, 120);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [key, started]);

  const update = (change: Partial<QuoteState>) => {
    setQuote({ ...quote, ...change });
    setIsSent(false);
  };
  const text = (group: object, id: string) => (group as Record<string, string>)[id];
  const money = (value: number) => formatPrice(value, locale);

  const website = isWebsite(quote.project);
  const estimate = answer?.estimate ?? null;
  const isCurrent = answer?.key === key;
  const isFrom = estimate !== null && estimate.max === null;
  const price = !estimate ? '–' : estimate.max === null ? `${t.pricing.startingFrom} ${money(estimate.min)}` : `${money(estimate.min)} – ${money(estimate.max)}`;
  const packageName = estimate?.package ? t.pricing.packages[estimate.package].title : '';
  const notice = estimate?.notice ? q.notices[estimate.notice].replace('{package}', packageName) : '';
  const canProceed = step === 1 ? started : step !== 2 || isScopeComplete(quote);
  const cta = isFrom ? q.summary.consult : q.summary.sendQuote;

  const goTo = (next: number) => {
    setStep(next);
    window.scrollTo(0, 0);
  };

  const close = () => {
    setIsOpen(false);
    setFailed(false);
  };

  const send = async (e: FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setFailed(false);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quote, ...contact }),
      });
      if (!response.ok) throw new Error('Request failed');
      setIsSent(true);
      setIsOpen(false);
    } catch {
      setFailed(true);
    } finally {
      setIsSending(false);
    }
  };

  const chosen = Object.entries(estimate?.features ?? {});
  const summary: [string, ReactNode][] = [];
  if (quote.project) summary.push([q.summary.projectType, text(q.project, quote.project)]);
  if (packageName) summary.push([q.summary.package, packageName]);
  if (website) {
    const other = quote.otherPages > 0 ? [q.summary.otherPages.replace('{count}', String(quote.otherPages))] : [];
    summary.push([q.summary.pages, [...quote.pages.map((id) => text(q.pages, id)), ...other].join(', ')]);
    if (quote.design) summary.push([q.summary.design, text(q.design, quote.design)]);
  }
  if (quote.project === 'ecommerce') summary.push([q.summary.type, text(q.shop, quote.shop)]);
  if (quote.project === 'mobile' && quote.mobile) summary.push([q.summary.type, text(q.app, quote.mobile)]);
  summary.push([q.summary.languages, quote.languages]);
  if (chosen.length > 0) {
    summary.push([
      q.summary.features,
      <ul key="features" className="space-y-1">
        {chosen.map(([id, status]) => (
          <li key={id}>{text(q.features, id)} <span className="text-sm font-normal text-neutral-600">({text(q.status, status)})</span></li>
        ))}
      </ul>,
    ]);
  }
  if (quote.services.length > 0) summary.push([q.summary.services, quote.services.map((id) => text(q.services, id)).join(', ')]);

  const noticeBox = notice && (
    <p role="status" className="mt-6 flex items-start gap-3 rounded-2xl bg-[#e4f8ee] p-4 text-neutral-900">
      <Line d="M12 16v-4m0-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="mt-0.5 h-5 w-5 shrink-0 text-[#0b8f5a]" />
      {notice}
    </p>
  );

  const choices = <T extends string>(options: readonly T[], group: object, value: T | null, onChoose: (id: T) => void) => (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((id) => (
        <Option key={id} selected={value === id} onClick={() => onChoose(id)} className="flex flex-col p-5">
          <span className="font-medium text-neutral-900">{text(group, id)}</span>
          <span className="mt-1 text-sm text-neutral-600">{text(group, `${id}Desc`)}</span>
        </Option>
      ))}
    </div>
  );

  const variants = <T extends string>(name: string, options: readonly T[], group: object, value: T, onChoose: (id: T) => void) => (
    <fieldset className="space-y-2 px-5 pb-5 pl-13">
      <legend className="sr-only">{text(q.features, name)}</legend>
      {options.map((id) => (
        <label key={id} className="flex cursor-pointer items-center gap-2.5 text-sm text-neutral-900">
          <input type="radio" name={name} checked={value === id} onChange={() => onChoose(id)} className="h-4 w-4 accent-[#3045ff]" />
          {text(group, id)}
        </label>
      ))}
    </fieldset>
  );

  return (
    <div className="min-h-screen pb-24">
      <Header />

      <div className="border-b border-[#dde4fa] bg-white pt-16 lg:pt-20">
        <Container>
          <ProgressBar currentStep={step} totalSteps={TOTAL_STEPS} />
        </Container>
      </div>

      <Container>
        <div className="py-8 lg:py-14">
          {step === 1 && (
            <Step title={q.project.title} intro={q.project.subtitle}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {projectTypes.map((id) => (
                  <Option key={id} selected={quote.project === id} onClick={() => update({ project: id })} className="flex items-start gap-4 p-5">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${icons[id].tile}`}>
                      <Line d={icons[id].d} className="h-5 w-5" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col self-stretch">
                      <span className="font-semibold text-neutral-900">{text(q.project, id)}</span>
                      <span className="mb-3 mt-0.5 text-sm text-neutral-600">{text(q.project, `${id}Desc`)}</span>
                      <span className="mt-auto text-sm text-neutral-600">
                        {t.pricing.startingFrom} <span className="text-lg font-semibold text-neutral-900">{money(startingPrices[id])}</span> {t.pricing.vat}
                      </span>
                    </span>
                  </Option>
                ))}
              </div>
            </Step>
          )}

          {step === 2 && (
            <Step title={q.scope.title} intro={website ? q.scope.subtitle : q.scope.subtitleApp}>
              {website && (
                <Group title={q.scope.pages}>
                  <div className="mb-3 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:grid-cols-3">
                    {pageOptions.map((id) => {
                      const on = quote.pages.includes(id);
                      return (
                        <Option key={id} selected={on} onClick={() => update({ pages: toggle(quote.pages, id) })} className="flex items-center gap-3 p-4">
                          <Check on={on} />
                          <span className="min-w-0 font-medium text-neutral-900">{text(q.pages, id)}</span>
                        </Option>
                      );
                    })}
                  </div>
                  <Counter name={q.scope.otherPages} value={quote.otherPages} min={0} max={MAX_OTHER_PAGES} onChange={(otherPages) => update({ otherPages })} fewer={q.scope.fewer} more={q.scope.more} />
                </Group>
              )}
              {website && <Group title={q.scope.design}>{choices(designOptions, q.design, quote.design, (design) => update({ design }))}</Group>}
              {quote.project === 'ecommerce' && <Group title={q.scope.shop}>{choices(shopOptions, q.shop, quote.shop, (shop) => update({ shop }))}</Group>}
              {quote.project === 'mobile' && <Group title={q.scope.app}>{choices(mobileOptions, q.app, quote.mobile, (mobile) => update({ mobile }))}</Group>}
              <Counter name={q.scope.languages} hint={q.scope.languagesHint} value={quote.languages} min={1} max={MAX_LANGUAGES} onChange={(languages) => update({ languages })} fewer={q.scope.fewer} more={q.scope.more} />
              {noticeBox}
            </Step>
          )}

          {step === 3 && (
            <Step title={q.features.title} intro={q.features.subtitle}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                {compatibleFeatures(quote.project).map((id) => {
                  const status = estimate?.features[id];
                  const on = quote.features.includes(id);
                  return (
                    <div key={id} className={card(on)}>
                      <button type="button" aria-pressed={on} onClick={() => update({ features: toggle(quote.features, id) })} className="flex w-full cursor-pointer items-start gap-3 rounded-2xl p-5 text-left">
                        <span className="mt-0.5"><Check on={on} /></span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-3">
                            <span className="font-medium text-neutral-900">{text(q.features, id)}</span>
                            {status && <span className={`shrink-0 text-sm font-medium ${status === 'included' ? 'text-[#0a7a4d]' : 'text-accent'}`}>{q.status[status]}</span>}
                          </span>
                          <span className="mt-1 block text-sm text-neutral-600">{text(q.features, `${id}Desc`)}</span>
                        </span>
                      </button>
                      {on && id === 'payments' && variants(id, paymentOptions, q.payments, quote.payments, (payments) => update({ payments }))}
                      {on && id === 'booking' && variants(id, bookingOptions, q.booking, quote.booking, (booking) => update({ booking }))}
                    </div>
                  );
                })}
              </div>
              {noticeBox}
            </Step>
          )}

          {step === 4 && (
            <Step title={q.services.title} intro={q.services.subtitle}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {serviceOptions.map((id) => {
                  const on = quote.services.includes(id);
                  return (
                    <Option key={id} selected={on} onClick={() => update({ services: toggle(quote.services, id) })} className="flex items-start gap-3 p-5">
                      <span className="mt-0.5"><Check on={on} /></span>
                      <span className="min-w-0">
                        <span className="block font-medium text-neutral-900">{text(q.services, id)}</span>
                        <span className="mt-1 block text-sm text-neutral-600">{text(q.services, `${id}Desc`)}</span>
                      </span>
                    </Option>
                  );
                })}
              </div>
            </Step>
          )}

          {step === 5 && (
            <Step title={q.summary.title} intro={q.summary.subtitle}>
              <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_rgba(40,60,140,0.13)] ring-1 ring-[#dde4fa]">
                <dl className="divide-y divide-[#dde4fa] px-6 sm:px-8">
                  {summary.map(([name, value]) => (
                    <div key={name} className="flex justify-between gap-6 py-4">
                      <dt className="text-neutral-600">{name}</dt>
                      <dd className="max-w-[60%] text-right font-medium text-neutral-900">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="bg-[#e9eeff] p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <span className="text-lg font-semibold text-neutral-900">{q.summary.estimatedPrice} <span className="text-sm font-normal text-neutral-600">{t.pricing.vat}</span></span>
                    <span className="text-2xl font-semibold text-neutral-900 sm:text-3xl">{price}</span>
                  </div>
                  <p className="mt-2 text-sm text-neutral-600">{isFrom ? q.summary.fromNote : q.summary.disclaimer} {q.summary.excluded}</p>
                </div>
              </div>
              {noticeBox}

              {isSent ? (
                <div role="status" className="mt-8 rounded-2xl bg-[#e4f8ee] p-8 text-center">
                  <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#0b8f5a] text-white">
                    <Line d="M5 13l4 4L19 7" className="h-7 w-7" />
                  </span>
                  <h2 className="mb-1 text-xl font-semibold text-neutral-900">{q.summary.sentTitle}</h2>
                  <p className="text-neutral-600">{ui.sentBody}</p>
                </div>
              ) : (
                <div className="bg-brand mt-8 rounded-2xl p-8 text-center text-white">
                  <h2 className="mb-2 text-xl font-semibold">{q.summary.ctaTitle}</h2>
                  <p className="mb-5 text-white/90">{q.summary.ctaSubtitle}</p>
                  <Button variant="inverse" size="lg" onClick={() => setIsOpen(true)}>{cta}</Button>
                </div>
              )}
            </Step>
          )}
        </div>
      </Container>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-[#dde4fa] bg-white">
        <Container>
          <div className="flex items-center justify-between gap-3 py-4">
            <Button variant="secondary" onClick={() => goTo(step - 1)} disabled={step === 1}>{q.back}</Button>
            <div className="text-center" aria-live="polite">
              <div className="text-xs text-neutral-600">{q.summary.estimatedPrice}, {t.pricing.vat}</div>
              <div className={`text-sm font-semibold text-neutral-900 transition-opacity sm:text-lg ${isCurrent || !started ? '' : 'opacity-50'}`}>{price}</div>
            </div>
            {step < TOTAL_STEPS ? (
              <Button onClick={() => goTo(step + 1)} disabled={!canProceed}>{q.next}</Button>
            ) : (
              <Button onClick={() => setIsOpen(true)} disabled={isSent}>{isSent ? q.summary.sentTitle : cta}</Button>
            )}
          </div>
        </Container>
      </div>

      {isOpen && (
        <Modal title={q.summary.contactTitle} onClose={close}>
          <form onSubmit={send} className="space-y-4 p-6 sm:p-8">
            <p className="text-neutral-600">{q.summary.contactIntro}</p>
            <div>
              <label htmlFor="quote-name" className={label}>{q.summary.name}</label>
              <input id="quote-name" required autoComplete="name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className={field} />
            </div>
            <div>
              <label htmlFor="quote-email" className={label}>{ui.email}</label>
              <input id="quote-email" type="email" required autoComplete="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={field} />
            </div>
            <div>
              <label htmlFor="quote-phone" className={label}>{q.summary.phone}</label>
              <input id="quote-phone" type="tel" autoComplete="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={field} />
            </div>
            <div>
              <label htmlFor="quote-notes" className={label}>{q.summary.notes}</label>
              <textarea id="quote-notes" rows={3} value={contact.notes} onChange={(e) => setContact({ ...contact, notes: e.target.value })} className={`${field} resize-none`} />
            </div>
            {failed && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-error">{ui.error}</p>}
            <Button type="submit" size="lg" className="w-full" disabled={isSending}>{isSending ? ui.sending : q.summary.sendQuote}</Button>
          </form>
        </Modal>
      )}
    </div>
  );
}
