'use client';

import { useLocale } from '@/lib/locale-context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import { AndroidArt, GrowthArt, LaptopArt, SwatchArt } from '@/components/ui/TeamArt';
import { careerStart, useYearsSince } from '@/lib/experience';

function Bio({ text, start }: { text: string; start: string }) {
  return text.replace('{years}', String(useYearsSince(start)));
}

const members = [
  { key: 'alex', art: <LaptopArt /> },
  { key: 'paul', art: <AndroidArt /> },
  { key: 'madalina', art: <SwatchArt /> },
  { key: 'denis', art: <GrowthArt /> },
] as const;

export default function Team() {
  const { t } = useLocale();
  const { hero, founder, external } = t.team;

  return (
    <>
      <Header />
      <main>
        <PageHero
          label={t.nav.team}
          title={hero.title}
          titleAccent={hero.titleAccent}
          subtitle={hero.subtitle}
          image="/images/team-desk.jpg"
          imageClass="object-[70%_100%]"
        />

        <section className="relative isolate overflow-hidden bg-linear-to-b from-white to-[#eef3ff] pb-32 pt-12 lg:pb-44 lg:pt-16">
          <Container>
            <ul className="grid gap-6 xl:grid-cols-2">
              {members.map(({ key, art }) => {
                const member = t.team.members[key];
                const isFounder = key === 'alex';
                return (
                  <li
                    key={key}
                    className="relative flex flex-col gap-5 rounded-2xl border border-[#dfe6fb] bg-white p-6 shadow-[0_10px_30px_rgba(48,69,255,0.07)] sm:flex-row sm:gap-6 sm:p-7"
                  >
                    <div className="w-32 shrink-0">{art}</div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="text-2xl text-neutral-900">{member.name}</h2>
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-medium max-sm:absolute max-sm:right-6 max-sm:top-6 ${
                            isFounder ? 'bg-accent text-white' : 'bg-accent-soft text-accent-dark'
                          }`}
                        >
                          {isFounder ? founder : external}
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-neutral-700">{member.role}</p>
                      <p className="mb-5 mt-3 text-pretty text-neutral-600">
                        <Bio text={member.bio} start={careerStart[key]} />
                      </p>
                      <ul className="mt-auto flex flex-wrap gap-1.5 border-t border-neutral-200 pt-5">
                        {member.skills.map((skill) => (
                          <li key={skill} className="rounded-full bg-neutral-100 px-2.5 py-1 text-[13px] text-neutral-800">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Container>
          <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-20 w-full lg:h-28">
            <path d="M0 90C260 30 470 110 760 84S1220 0 1440 14V120H0Z" fill="#d5e0ff" />
            <path d="M0 112C300 70 560 126 860 104S1290 46 1440 52V120H0Z" fill="#b3c5ff" />
          </svg>
        </section>
      </main>
      <Footer />
    </>
  );
}
