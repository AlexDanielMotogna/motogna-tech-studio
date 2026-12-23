'use client';

import { ReactNode, useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import { useLocale } from '@/lib/locale-context';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function Icon({ children, className = 'h-5 w-5' }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true" {...stroke}>
      {children}
    </svg>
  );
}

function Dialog({ onClose }: { onClose: () => void }) {
  const { t, ui } = useLocale();
  const ref = useRef<HTMLDialogElement>(null);

  // Runs before the dialog leaves the page, so closing it hands focus back to the button
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      dialog?.close();
    };
  }, []);

  const options = [
    {
      href: 'tel:+436601759059',
      title: t.modal.callDirectly,
      detail: '+43 660 175 9059',
      tile: 'bg-[#e9eeff] hover:bg-[#dbe3ff]',
      badge: 'bg-accent',
      icon: <Icon><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></Icon>,
    },
    {
      href: 'mailto:alex@motogna.tech?subject=Project%20Inquiry',
      title: t.modal.sendEmail,
      detail: 'alex@motogna.tech',
      tile: 'bg-[#f1ecff] hover:bg-[#e6ddff]',
      badge: 'bg-[#7a4df0]',
      icon: <Icon><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></Icon>,
    },
    {
      href: 'https://wa.me/436601759059?text=Hi%2C%20I%27m%20interested%20in%20discussing%20a%20project',
      title: 'WhatsApp',
      detail: t.modal.quickResponse,
      tile: 'bg-[#e4f8ee] hover:bg-[#d2f2e1]',
      badge: 'bg-[#0b8f5a]',
      icon: <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>,
    },
  ];

  return (
    <dialog
      ref={ref}
      aria-labelledby="contact-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="contact-modal m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-3xl bg-white p-0 text-left shadow-[0_30px_80px_rgba(16,21,50,0.35)]"
    >
      <div className="relative overflow-hidden bg-linear-to-r from-[#eef2ff] to-[#c9d7ff] py-8 pl-6 pr-40 sm:py-12 sm:pl-8">
        <h2 id="contact-modal-title" className="text-2xl text-neutral-900 sm:text-[1.7rem]">{t.nav.bookCall}</h2>
        <p className="mt-1.5 text-neutral-600">MOTOGNA Tech Studio</p>
        <Image src="/images/Alex.png" alt="" width={400} height={400} quality={90} className="absolute bottom-0 right-0 h-[92%] w-40 object-contain object-right-bottom" />
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.close}
          className="absolute right-3 top-3 cursor-pointer rounded-full bg-white p-2 text-neutral-900 transition-colors hover:bg-accent hover:text-white"
        >
          <Icon className="h-4 w-4"><path d="M6 18L18 6M6 6l12 12" /></Icon>
        </button>
      </div>

      <div className="space-y-3 p-6 sm:p-8">
        {options.map(({ href, title, detail, tile, badge, icon }) => (
          <a
            key={href}
            href={href}
            {...(href.startsWith('https') && { target: '_blank', rel: 'noopener noreferrer' })}
            className={`group flex items-center gap-4 rounded-2xl p-4 transition-colors ${tile}`}
          >
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white transition-transform group-hover:-rotate-6 ${badge}`}>{icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-neutral-900">{title}</span>
              <span className="block text-sm text-neutral-600">{detail}</span>
            </span>
            <Icon className="h-5 w-5 text-neutral-700 transition-transform group-hover:translate-x-1"><path d="M4 12h16m-6-6l6 6-6 6" /></Icon>
          </a>
        ))}

        <div className="space-y-2.5 pt-4 text-sm text-neutral-600">
          <p className="flex items-center gap-3">
            <Icon className="h-5 w-5 text-accent"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></Icon>
            {t.modal.responseTime}
          </p>
          <p className="flex items-center gap-3">
            <Icon className="h-5 w-5 text-accent"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></Icon>
            {t.modal.location}
          </p>
        </div>
      </div>
    </dialog>
  );
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  return isOpen ? <Dialog onClose={onClose} /> : null;
}
