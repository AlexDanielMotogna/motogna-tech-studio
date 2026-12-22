'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';
import { useLocale } from '@/lib/locale-context';
import { FilterType, ProjectMeta, projectGradient, projectsMeta } from '@/lib/projects';
import { prefersReducedMotion } from '@/lib/motion';
import Container from '../ui/Container';
import LogoIcon from '../ui/LogoIcon';
import ProjectModal from '../ui/ProjectModal';

const WIDE = 'lg:col-span-4';
const HALF = 'lg:col-span-3';
const THIRD = 'lg:col-span-2';

// Card widths on the 6-column grid; every row adds up to 6
const layouts: Record<number, string[]> = {
  2: [HALF, HALF],
  3: [THIRD, THIRD, THIRD],
  4: [WIDE, THIRD, THIRD, WIDE],
  9: [WIDE, THIRD, THIRD, WIDE, THIRD, THIRD, THIRD, HALF, HALF],
};

function ProjectCard({ project, span, onOpen }: { project: ProjectMeta; span: string; onOpen: () => void }) {
  const { t, ui } = useLocale();
  const data = t.work.projects[project.key];
  const shots = project.gallery?.slice(0, 5) ?? [];
  const shotCount = shots.length;

  // The browser window flips through the project's screenshots while the card is
  // hovered or focused, or while it is mid-screen on touch devices
  const cardRef = useRef<HTMLButtonElement>(null);
  const loaded = useRef(new Set<number>());
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [shot, setShot] = useState(0);

  const play = () => {
    if (shotCount < 2 || prefersReducedMotion()) return;
    setHasPlayed(true);
    setIsPlaying(true);
  };
  const stop = () => {
    setIsPlaying(false);
    setShot(0);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setShot((current) => {
        const next = (current + 1) % shotCount;
        return next === 0 || loaded.current.has(next) ? next : current;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [isPlaying, shotCount]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || shotCount < 2 || prefersReducedMotion() || !window.matchMedia('(hover: none)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasPlayed(true);
        else setShot(0);
        setIsPlaying(entry.isIntersecting);
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, [shotCount]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onOpen}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') play(); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') stop(); }}
      onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) play(); }}
      onBlur={stop}
      style={{ backgroundImage: projectGradient(project), viewTransitionName: `project-${project.key}` }}
      className={`group relative flex h-[25rem] flex-col overflow-hidden rounded-2xl text-left cursor-pointer transition-transform duration-250 hover:-translate-y-1.5 focus-visible:outline-accent ${
        project.darkText ? 'text-neutral-900' : 'text-white'
      } ${span}`}
    >
      <span className="flex w-full items-start justify-between gap-4 p-6 lg:p-7">
        <span className="min-w-0">
          <span className="block text-xl sm:text-2xl font-semibold hyphens-auto break-words">{data.title}</span>
          <span className="mt-1 block text-sm">{data.industry}</span>
        </span>
        {project.isLive && (
          <span className="flex shrink-0 items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-900">
            <span className="h-2 w-2 rounded-full bg-[#087f5b] live-dot" />
            {ui.live}
          </span>
        )}
      </span>

      {shotCount > 0 ? (
        <span className="relative mx-6 lg:mx-7 mt-auto block h-[16.5rem] self-stretch overflow-hidden rounded-t-xl bg-white shadow-2xl translate-y-4 transition-transform duration-250 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
          <span className="flex h-7 items-center gap-1.5 bg-neutral-100 px-3" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
          </span>
          <span className="absolute inset-x-0 bottom-0 top-7">
            {(hasPlayed ? shots : shots.slice(0, 1)).map((src, i) => (
              <Image
                key={src}
                src={src}
                alt=""
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 800px"
                onLoad={() => loaded.current.add(i)}
                className={`object-cover object-top transition-opacity duration-250 ${i === 0 || i === shot ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </span>
        </span>
      ) : (
        <span className="mt-auto flex w-full items-end justify-between gap-6 p-6 lg:p-7">
          <span className="block max-w-md leading-relaxed">{data.description}</span>
          <LogoIcon variant="light" className="hidden sm:block w-28 shrink-0" />
        </span>
      )}
    </button>
  );
}

export default function Work() {
  const { t } = useLocale();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [openProject, setOpenProject] = useState<ProjectMeta | null>(null);

  const changeFilter = (filter: FilterType) => {
    if (!document.startViewTransition || prefersReducedMotion()) {
      setActiveFilter(filter);
      return;
    }
    // ready rejects when the browser skips the animation; the filter still applies
    document.startViewTransition(() => flushSync(() => setActiveFilter(filter))).ready.catch(() => {});
  };

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: t.work.filters.all },
    { key: 'platforms', label: t.work.filters.platforms },
    { key: 'software', label: t.work.filters.software },
    { key: 'websites', label: t.work.filters.websites },
  ];

  // Projects without screenshots go last
  const visible = projectsMeta
    .filter((p) => activeFilter === 'all' || p.category === activeFilter)
    .sort((a, b) => Number(!a.gallery) - Number(!b.gallery));
  const spans = layouts[visible.length] ?? visible.map(() => HALF);

  return (
    <section id="work" className="py-20 lg:py-30 bg-neutral-50">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <h2 className="text-[2rem] lg:text-5xl font-semibold text-neutral-900 mb-4">{t.work.title}</h2>
            <p className="text-lg text-neutral-600">{t.work.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-1 self-start lg:self-auto rounded-2xl bg-white ring-1 ring-neutral-200 p-1.5">
            {filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => changeFilter(filter.key)}
                aria-pressed={activeFilter === filter.key}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeFilter === filter.key ? 'btn-brand text-white' : 'text-neutral-700 hover:text-accent'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {visible.map((project, index) => (
            <ProjectCard key={project.key} project={project} span={spans[index]} onOpen={() => setOpenProject(project)} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-neutral-500">{t.work.ndaNote}</p>
      </Container>

      {openProject && <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />}
    </section>
  );
}
