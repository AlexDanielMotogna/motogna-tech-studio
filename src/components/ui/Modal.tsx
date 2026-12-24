'use client';

import { ReactNode, useId, useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import { useLocale } from '@/lib/locale-context';

interface ModalProps {
  title: string;
  onClose: () => void;
  photo?: string;
  children: ReactNode;
}

export default function Modal({ title, onClose, photo, children }: ModalProps) {
  const { ui } = useLocale();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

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

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className="contact-modal m-auto w-[calc(100%-2rem)] max-w-md overflow-y-auto overflow-x-hidden rounded-3xl bg-white p-0 text-left shadow-[0_30px_80px_rgba(16,21,50,0.35)]"
    >
      <div className={`relative flex items-center overflow-hidden bg-linear-to-r from-[#eef2ff] to-[#c9d7ff] pl-6 sm:pl-8 ${photo ? 'h-40 pr-32' : 'h-24 pr-16'}`}>
        <h2 id={titleId} className="text-2xl text-neutral-900 sm:text-[1.7rem]">{title}</h2>
        {photo && (
          <Image src={photo} alt="" width={400} height={400} quality={90} className="absolute bottom-0 right-0 h-[92%] w-40 object-contain object-right-bottom" />
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.close}
          className="absolute right-3 top-3 cursor-pointer rounded-full bg-white p-2 text-neutral-900 transition-colors hover:bg-accent hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      {children}
    </dialog>
  );
}
