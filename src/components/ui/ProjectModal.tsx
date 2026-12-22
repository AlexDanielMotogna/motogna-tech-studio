'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale } from '@/lib/locale-context';
import { ProjectMeta, projectGradient } from '@/lib/projects';
import GalleryModal from './GalleryModal';

interface ProjectModalProps {
  project: ProjectMeta;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t, ui } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const data = t.work.projects[project.key];
  const images = project.gallery ?? [];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  const textClass = project.darkText ? 'text-neutral-900' : 'text-white';

  return (
    <dialog
      ref={dialogRef}
      aria-label={data.title}
      onKeyDown={(e) => {
        // Escape closes only the enlarged screenshot (GalleryModal handles it), not the project
        if (e.key === 'Escape' && isZoomed) e.preventDefault();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[calc(100%-1.5rem)] max-w-6xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl bg-white p-0 backdrop:bg-ink/70"
    >
      <div className={`p-5 sm:p-8 ${textClass}`} style={{ backgroundImage: projectGradient(project) }}>
        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <h3 className="text-2xl lg:text-3xl font-semibold">{data.title}</h3>
            <p className="mt-1">{data.industry}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.close}
            className="shrink-0 rounded-full bg-white p-2.5 text-neutral-900 hover:bg-neutral-200 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {images.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => setIsZoomed(true)}
              aria-label={`${t.work.viewGallery}: ${data.title}`}
              className="relative block w-full aspect-[2/1] overflow-hidden rounded-xl bg-white cursor-zoom-in"
            >
              <Image key={images[index]} src={images[index]} alt="" fill quality={90} sizes="(max-width: 1152px) 100vw, 1088px" className="object-cover object-top" />
            </button>
            {images.length > 1 && (
              <div className="mt-4 flex gap-2.5 overflow-x-auto p-1">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`${ui.gallery} ${i + 1}`}
                    aria-pressed={i === index}
                    className={`relative h-14 w-28 shrink-0 overflow-hidden rounded-lg bg-white transition-opacity ${
                      i === index ? 'ring-2 ring-current' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={src} alt="" fill sizes="112px" className="object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-5 lg:gap-12">
        <div className="lg:col-span-3">
          <p className="text-lg leading-relaxed text-neutral-800">{data.description}</p>
          <p className="mt-5 leading-relaxed text-neutral-600">
            <span className="font-semibold text-neutral-900">{t.work.result}:</span> {data.outcome}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">{tech}</li>
            ))}
          </ul>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-lg btn-brand px-6 py-3 text-sm font-medium text-white"
            >
              {t.work.visitSite}
            </a>
          )}
        </div>
        <div className="lg:col-span-2">
          <h4 className="font-semibold text-neutral-900">{t.work.keyFeatures}</h4>
          <ul className="mt-3 space-y-2.5">
            {data.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-neutral-700">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {isZoomed && <GalleryModal images={images} initialIndex={index} title={data.title} onClose={() => setIsZoomed(false)} />}
    </dialog>
  );
}
