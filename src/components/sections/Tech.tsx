'use client';

import { useEffect, useRef } from 'react';
import { useLocale } from '@/lib/locale-context';
import { careerStart, useYearsSince } from '@/lib/experience';
import Container from '../ui/Container';
import InView from '../ui/InView';
import { AlertScene, CodeScene, GrowthScene, PrivacyScene, SpeedScene, TestScene } from '../ui/PracticeScenes';
import CountUp from '../ui/CountUp';

export default function Tech() {
  const { t, ui } = useLocale();
  const teamYears = useYearsSince(careerStart.paul);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Scrolling pushes the logos along; they ease back to their normal pace
  useEffect(() => {
    let lastY = window.scrollY;
    let boost = 0;
    let frame = 0;

    const settle = () => {
      boost = boost < 0.05 ? 0 : boost * 0.94;
      marqueeRef.current?.querySelectorAll('.marquee-track').forEach((track) => {
        track.getAnimations().forEach((animation) => { animation.playbackRate = 1 + boost; });
      });
      frame = boost ? requestAnimationFrame(settle) : 0;
    };
    const onScroll = () => {
      boost = Math.min(boost + Math.abs(window.scrollY - lastY) / 60, 7);
      lastY = window.scrollY;
      if (!frame) frame = requestAnimationFrame(settle);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const technologies = [
    // Frontend
    { name: 'Next.js', logo: 'nextjs' },
    { name: 'React', logo: 'react' },
    { name: 'React Native', logo: 'react' },
    { name: 'Vue.js', logo: 'vue' },
    { name: 'Tailwind CSS', logo: 'tailwind' },
    { name: 'SCSS/CSS', logo: 'sass' },
    // Languages
    { name: 'TypeScript', logo: 'typescript' },
    { name: 'JavaScript', logo: 'javascript' },
    { name: 'Java', logo: 'java' },
    { name: 'Kotlin', logo: 'kotlin' },
    { name: 'Python', logo: 'python' },
    { name: 'PHP', logo: 'php' },
    // Backend
    { name: 'Node.js', logo: 'nodejs' },
    { name: 'Express', logo: 'express' },
    { name: 'Prisma', logo: 'prisma' },
    // CMS
    { name: 'WordPress', logo: 'wordpress' },
    { name: 'Sanity', logo: 'sanity' },
    { name: 'Strapi', logo: 'strapi' },
    // Database
    { name: 'PostgreSQL', logo: 'postgresql' },
    { name: 'MongoDB', logo: 'mongodb' },
    { name: 'MySQL', logo: 'mysql' },
    { name: 'Redis', logo: 'redis' },
    { name: 'Firebase', logo: 'firebase' },
    // Web3
    { name: 'Solana', logo: 'solana' },
    { name: 'Web3.js', logo: 'web3js' },
    { name: 'Smart Contracts', logo: 'solidity' },
    // Mobile
    { name: 'Flutter', logo: 'flutter' },
    { name: 'Android', logo: 'android' },
    { name: 'iOS (Swift)', logo: 'apple' },
    { name: 'Expo', logo: 'expo' },
    // DevOps & Cloud
    { name: 'Docker', logo: 'docker' },
    { name: 'AWS', logo: 'aws' },
    { name: 'Google Cloud', logo: 'googlecloud' },
    { name: 'Vercel', logo: 'vercel' },
    { name: 'Netlify', logo: 'netlify' },
    // Design
    { name: 'Figma', logo: 'figma' },
    { name: 'Adobe XD', logo: 'xd' },
    { name: 'Photoshop', logo: 'photoshop' },
    { name: 'Illustrator', logo: 'illustrator' },
    // Analytics & Tools
    { name: 'GA4', logo: 'googleanalytics' },
    { name: 'PostHog', logo: 'posthog' },
    { name: 'Sentry', logo: 'sentry' },
  ];

  const tiles = [
    { span: 'lg:col-span-4', color: 'bg-[#18181b]', scene: <SpeedScene /> },
    { span: 'lg:col-span-2', color: 'bg-[#18181b]', scene: <PrivacyScene /> },
    { span: 'lg:col-span-2', color: 'bg-[#18181b]', scene: <AlertScene alerts={ui.alerts} /> },
    { span: 'lg:col-span-4', color: 'bg-[#18181b]', scene: <CodeScene /> },
    { span: 'lg:col-span-3', color: 'bg-[#18181b]', scene: <TestScene /> },
    { span: 'lg:col-span-3', color: 'bg-accent', scene: <GrowthScene modules={ui.modules} /> },
  ];

  const metrics = [
    { value: `${teamYears}+`, label: t.tech.metrics.yearsExperience },
    { value: '25+', label: t.tech.metrics.projects },
    { value: '30+', label: t.tech.metrics.technologies },
  ];

  const half = Math.ceil(technologies.length / 2);
  const rows = [technologies.slice(0, half), technologies.slice(half)];

  return (
    <section id="tech" className="py-20 lg:py-30 bg-black text-white overflow-hidden">
      <Container>
        <div className="mb-12 max-w-4xl lg:mb-16">
          <h2 className="mb-5 text-[2.5rem] font-semibold leading-[1.05] lg:text-7xl">
            {t.tech.title}
          </h2>
          <p className="max-w-3xl text-pretty text-xl leading-normal text-[#a1a1aa] lg:text-2xl">
            {t.tech.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-6 lg:gap-5">
          {tiles.map((tile, index) => (
            <InView key={index} className={`flex flex-col overflow-hidden rounded-2xl ${tile.color} ${tile.span}`}>
              <p className={`max-w-2xl text-pretty px-8 pt-8 text-xl font-medium leading-snug tracking-[-0.025em] lg:px-10 lg:pt-10 lg:text-2xl ${tile.color === 'bg-accent' ? 'text-white/85' : 'text-[#a1a1aa]'}`}>
                <strong className="font-semibold text-white">{ui.practices[index].title}</strong>{' '}
                {ui.practices[index].description}
              </p>
              {tile.scene}
            </InView>
          ))}
        </div>

        <dl className="mt-24 grid grid-cols-1 gap-10 sm:grid-cols-3 lg:mt-32">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-lg text-[#a1a1aa]">{metric.label}</dt>
              <dd className="text-7xl font-semibold leading-none tracking-[-0.05em] lg:text-8xl"><CountUp key={metric.value} value={metric.value} /></dd>
            </div>
          ))}
        </dl>

        <h3 className="sr-only">{ui.stack}</h3>
        <div ref={marqueeRef} className="marquee mt-16 space-y-8 mx-[calc(50%-50vw)] lg:mt-20">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="overflow-hidden motion-reduce:overflow-x-auto">
              <div className={`marquee-track flex w-max ${rowIndex % 2 ? 'reverse' : ''}`}>
                {[false, true].map((isCopy) => (
                  <ul key={String(isCopy)} aria-hidden={isCopy} className="flex">
                    {row.map((tech) => (
                      <li key={tech.name} className="flex w-28 flex-col items-center gap-3 text-center text-[13px] text-[#a1a1aa]">
                        {/* White tile, so dark logos stay readable in their real colours */}
                        <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-[1.05rem] bg-white">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/images/tech/${tech.logo}.svg`} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
                        </span>
                        {tech.name}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t border-white/15 pt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">
                {ui.compliance}
              </h4>
              <ul className="space-y-2">
                <li className="text-sm text-[#a1a1aa]">GDPR Ready</li>
                <li className="text-sm text-[#a1a1aa]">{ui.wcagGoal}</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">
                {ui.integrations}
              </h4>
              <ul className="space-y-2">
                <li className="text-sm text-[#a1a1aa]">Stripe, PayPal</li>
                <li className="text-sm text-[#a1a1aa]">OAuth, SAML, SSO</li>
                <li className="text-sm text-[#a1a1aa]">REST, GraphQL</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">
                {ui.workflow}
              </h4>
              <ul className="space-y-2">
                <li className="text-sm text-[#a1a1aa]">Git, GitHub Actions</li>
                <li className="text-sm text-[#a1a1aa]">Figma, Storybook</li>
                <li className="text-sm text-[#a1a1aa]">Jira, Linear, Notion</li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
