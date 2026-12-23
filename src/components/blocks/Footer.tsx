'use client';

import { useCurrentMonth } from '@/lib/today';

export type ContactInfo = {
  address?: string;
  phone?: string;
  email?: string;
  hours?: { label: string; value: string }[];
};

export default function Footer({
  brandName,
  blurb,
  contact,
  ctaLabel,
}: {
  brandName: string;
  blurb: string;
  contact: ContactInfo;
  ctaLabel: string;
}) {
  const year = useCurrentMonth().slice(0, 4);

  return (
    <footer id="contact" className="bg-[var(--ink)] text-[var(--bg)]">
      <div className="mx-auto max-w-[var(--shell,80rem)] px-5 pb-8 pt-20 sm:px-8 lg:pt-28">
        <div className="grid gap-12 text-lg md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="max-w-sm text-xl leading-relaxed">{blurb}</p>
            {contact.phone && (
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="mt-8 inline-block rounded-[var(--radius)] bg-[var(--brand)] px-7 py-3.5 font-semibold text-[var(--brand-ink)] transition-transform active:scale-95"
              >
                {ctaLabel}
              </a>
            )}
          </div>
          <address className="space-y-4 not-italic">
            {contact.address && <p className="whitespace-pre-line">{contact.address}</p>}
            <p>
              {contact.phone}
              <br />
              <span className="break-words">{contact.email}</span>
            </p>
          </address>
          {contact.hours && (
            <div>
              <h2 className="mb-3 font-semibold">Öffnungszeiten</h2>
              <dl className="space-y-1.5">
                {contact.hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4">
                    <dt>{h.label}</dt>
                    <dd className="text-right tabular-nums">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        <p className="mt-20 text-[clamp(2.25rem,9vw,8rem)] leading-none text-[var(--bg)] [font-family:var(--font-display)] [font-weight:var(--brand-weight,400)]">
          {brandName}
        </p>
        <p className="mt-10 text-sm opacity-80">
          © {year} {brandName}. Demo-Konzept, gebaut von MOTOGNA Tech Studio.
        </p>
      </div>
    </footer>
  );
}
