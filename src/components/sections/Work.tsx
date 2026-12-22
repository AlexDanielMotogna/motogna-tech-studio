'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';
import { useLocale } from '@/lib/locale-context';
import { FilterType, ProjectKey, ProjectMeta, onFilterWork, projectGradient, projectsMeta } from '@/lib/projects';
import { prefersReducedMotion } from '@/lib/motion';
import Container from '../ui/Container';
import ProjectModal from '../ui/ProjectModal';

const WIDE = 'lg:col-span-4';
const HALF = 'lg:col-span-3';
const THIRD = 'lg:col-span-2';

// Card widths on the 6-column grid; every row adds up to 6
const layouts: Record<number, string[]> = {
  2: [HALF, HALF],
  3: [THIRD, THIRD, THIRD],
  4: [WIDE, THIRD, THIRD, WIDE],
  8: [WIDE, THIRD, THIRD, WIDE, HALF, HALF, THIRD, WIDE],
};

const icons: Record<ProjectKey, string> = {
  rhinos: 'M7 4h10v6a5 5 0 01-10 0zM7 6H4v1a4 4 0 003.5 4M17 6h3v1a4 4 0 01-3.5 4M12 15v5M8 20h8',
  tradefighters: 'M3 15l5-5 4 3 8-8M15 5h5v5M3 20h18',
  filipbonat: 'M12 3l8 3v6c0 4.5-3.2 7.5-8 9-4.8-1.5-8-4.5-8-9V6z',
  teamtrainer: 'M9 12h6M6 6h3v12H6zM15 6h3v12h-3zM3 9h3v6H3zM18 9h3v6h-3z',
  restaurantedel: 'M4 3v5a3 3 0 006 0V3M7 3v18M17 21v-7M17 14c-2.5 0-3-2-3-5s1.5-6 3-6z',
  azmoldovan: 'M3 18h18M5 18v-3a7 7 0 0114 0v3M10 8V5h4v3M10 8v5M14 8v5',
  l2pcontrol: 'M12 3l9 4.5-9 4.5-9-4.500zM3 12l9 4.5 9-4.500M3 16.500L12 21l9-4.5',
  schrattererdbau: 'M5 17H2V6h12v11H9M14 10h4l4 4v3h-3M14 17h1M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z',
};

function ProjectCard({ project, span, onOpen }: { project: ProjectMeta; span: string; onOpen: () => void }) {
  const { t, ui } = useLocale();
  const data = t.work.projects[project.key];
  const shots = project.gallery.slice(0, 5);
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
      className={`group relative isolate flex h-[21rem] flex-col overflow-hidden rounded-2xl text-left ring-2 ring-white shadow-[0_10px_30px_rgba(40,60,140,0.14)] cursor-pointer transition-transform duration-250 hover:-translate-y-1.5 focus-visible:outline-accent ${
        project.darkText ? 'text-neutral-900' : 'text-white'
      } ${span}`}
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(118deg,transparent_44%,rgba(255,255,255,0.16)_56%,transparent_78%),radial-gradient(circle_at_0%_100%,rgba(255,255,255,0.12),transparent_45%)]" />
      <span className="flex w-full items-start gap-3.5 px-6 pt-6">
        <svg className="mt-0.5 h-8 w-8 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={icons[project.key]} />
        </svg>
        <span className="min-w-0 flex-1">
          <span className="block text-xl lg:max-xl:text-lg font-semibold leading-tight hyphens-auto break-words">{data.title}</span>
          <span className="mt-1 block text-sm">{data.industry}</span>
        </span>
        {project.isLive && (
          <span className="flex shrink-0 items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-900">
            <span className="h-2 w-2 rounded-full bg-[#087f5b] live-dot" />
            {ui.live}
          </span>
        )}
      </span>

      <span className="relative -mb-12 ml-[11%] mr-[13%] mt-7 block flex-1 self-stretch overflow-hidden rounded-xl bg-[#e8ecfa] shadow-[7px_2px_0_#b9c1dc,0_24px_40px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out [transform:skew(-6deg,-4deg)] group-hover:[transform:none] group-focus-visible:[transform:none] motion-reduce:transition-none">
        <span className="flex h-6 items-center gap-1.5 px-3.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a3acc9]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#a3acc9]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#a3acc9]" />
        </span>
        <span className="absolute inset-x-0 bottom-0 top-6">
          {(hasPlayed ? shots : shots.slice(0, 1)).map((src, i) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              quality={90}
              sizes="(max-width: 1024px) 100vw, 800px"
              onLoad={() => loaded.current.add(i)}
              style={{ objectPosition: project.focus ?? '50% 0' }}
              className={`object-cover transition-opacity duration-250 ${i === 0 || i === shot ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </span>
      </span>

      <span aria-hidden="true" className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg bg-ink/45 text-white ring-1 ring-white/45 backdrop-blur-sm transition-colors group-hover:bg-ink/70">
        <svg className="h-5 w-5 transition-transform duration-250 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12h16m-6-6l6 6-6 6" />
        </svg>
      </span>
    </button>
  );
}

export default function Work() {
  const { t } = useLocale();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [openProject, setOpenProject] = useState<ProjectMeta | null>(null);

  useEffect(() => onFilterWork(setActiveFilter), []);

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

  // Every row fills six columns
  const visible = projectsMeta
    .filter((p) => activeFilter === 'all' || p.category === activeFilter);
  const spans = layouts[visible.length] ?? visible.map(() => HALF);

  return (
    <section id="work" className="bg-linear-to-bl from-[#dde6ff] via-[#f6f8ff] via-30% to-[#f6f8ff] py-20 lg:py-30">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <p className="mb-5 flex items-center gap-3 text-sm font-medium uppercase tracking-wide text-neutral-800">
              <span className="h-[3px] w-9 bg-accent" />
              {t.work.title}
            </p>
            <h2 className="text-[2rem] lg:text-5xl font-semibold text-neutral-900 mb-4">
              {t.work.headline} <span className="text-accent">{t.work.headlineAccent}</span>
            </h2>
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

        <p className="mt-12 border-t border-[#d5ddf5] pt-6 text-center text-sm text-neutral-600">{t.work.ndaNote}</p>
      </Container>

      {openProject && <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />}
    </section>
  );
}
