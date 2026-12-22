'use client';

import { useState } from 'react';
import { useLocale } from '@/lib/locale-context';
import Container from '../ui/Container';
import Button from '../ui/Button';
import CornerWaves from '../ui/CornerWaves';

const MESSAGE_LIMIT = 1000;
const card = 'rounded-2xl bg-white p-6 ring-1 ring-[#dde4fa] shadow-[0_20px_60px_rgba(40,60,140,0.13)] sm:p-8';
const label = 'mb-2 block text-sm font-semibold text-neutral-900';
const field = 'w-full border border-[#b9c2dc] bg-white px-4 py-3 outline-none transition-colors placeholder:text-neutral-500 focus:border-accent focus:ring-4 focus:ring-accent/15';

export default function Contact() {
  const { t, ui } = useLocale();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        projectType: '',
        budget: '',
        message: '',
      });
    } catch {
      setError(ui.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[#f9faff] py-20 lg:py-30">
      <CornerWaves />
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-14">
          <div>
            <p className="mb-5 flex items-center gap-3 text-sm font-medium uppercase tracking-wide text-neutral-800">
              <span className="h-[3px] w-9 bg-accent" />
              {t.contact.title}
            </p>
            <h2 className="text-[2rem] lg:text-5xl font-semibold text-neutral-900 mb-4">
              {t.contact.headline} <span className="text-accent">{t.contact.headlineAccent}</span>
            </h2>
            <p className="mb-8 max-w-md text-pretty text-lg text-neutral-600">
              {t.contact.subtitle}
            </p>

            <div className="space-y-4 mb-8">
              <a
                href="mailto:alex@motogna.tech"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#e9eeff] hover:bg-[#dbe3ff] transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center text-white transition-transform group-hover:-rotate-6">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-neutral-900">alex@motogna.tech</div>
                  <div className="text-sm text-neutral-600">{ui.email}</div>
                </div>
              </a>

              <a
                href="tel:+436601759059"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#e9eeff] hover:bg-[#dbe3ff] transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center text-white transition-transform group-hover:-rotate-6">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-neutral-900">+43 660 175 9059</div>
                  <div className="text-sm text-neutral-600">{ui.phone}</div>
                </div>
              </a>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#ccd6f5]">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-neutral-600">{t.contact.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zM3.6 9h16.8M3.6 15h16.8M12 3c2.2 2.5 3.4 5.6 3.4 9s-1.2 6.5-3.4 9c-2.2-2.5-3.4-5.6-3.4-9S9.8 5.5 12 3z" />
                </svg>
                <span className="text-neutral-600">{t.contact.languages}</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-neutral-600">{ui.response}</span>
              </div>
            </div>
          </div>

          {isSubmitted ? (
            <div role="status" className={`flex min-h-[28rem] flex-col items-center justify-center text-center ${card}`}>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">{ui.sentTitle}</h3>
              <p className="text-neutral-600 mb-4">{ui.sentBody}</p>
              <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                {ui.sendAnother}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={`space-y-6 ${card}`}>
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#e9eeff] text-accent">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 4h10a3 3 0 013 3v7a3 3 0 01-3 3H9l-5 4V7a3 3 0 013-3z" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-neutral-900">{t.contact.form.title}</h3>
                  <p className="mt-1 text-sm text-neutral-600">{t.contact.form.hint}</p>
                </div>
              </div>

              {error && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-error">
                  {error}
                </div>
              )}

              <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>{t.contact.form.name}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder={t.contact.form.namePlaceholder}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={label}>{t.contact.form.email}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    placeholder={t.contact.form.emailPlaceholder}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="projectType" className={label}>{t.contact.form.projectType}</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className={`${field} select pr-11`}
                  >
                    <option value="">{ui.select}</option>
                    <option value="website">{t.contact.form.projectTypes.website}</option>
                    <option value="software">{t.contact.form.projectTypes.software}</option>
                    <option value="design">{t.contact.form.projectTypes.design}</option>
                    <option value="app">{t.contact.form.projectTypes.app}</option>
                    <option value="mobile">{t.contact.form.projectTypes.mobile}</option>
                    <option value="other">{t.contact.form.projectTypes.other}</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className={label}>{t.contact.form.budget}</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={`${field} select pr-11`}
                  >
                    <option value="">{ui.select}</option>
                    <option value="small">{t.contact.form.budgets.small}</option>
                    <option value="medium">{t.contact.form.budgets.medium}</option>
                    <option value="large">{t.contact.form.budgets.large}</option>
                    <option value="enterprise">{t.contact.form.budgets.enterprise}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className={label}>{t.contact.form.message}</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder={t.contact.form.messagePlaceholder}
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  maxLength={MESSAGE_LIMIT}
                  required
                  className={`${field} block resize-none`}
                />
                <p className="mt-2 text-right text-xs tabular-nums text-neutral-600">
                  {formData.message.length} / {MESSAGE_LIMIT}
                </p>
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                <span className="flex items-center justify-center gap-3">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
                  </svg>
                  {isSubmitting ? ui.sending : t.contact.form.submit}
                </span>
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
