'use client';

import Image from 'next/image';
import { useLocale } from '@/lib/locale-context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/ui/Container';
import { tones } from '@/lib/tones';
import { careerStart, useYearsSince } from '@/lib/experience';

function Bio({ text, start }: { text: string; start: string }) {
  return text.replace('{years}', String(useYearsSince(start)));
}

function TeamContent() {
  const { t } = useLocale();

  const members = [
    {
      ...t.team.members.alex,
      start: careerStart.alex,
      initials: 'AM',
      photo: '/images/Alex.png',
    },
    {
      ...t.team.members.paul,
      start: careerStart.paul,
      initials: 'PC',
      photo: null,
    },
    {
      ...t.team.members.madalina,
      start: careerStart.madalina,
      initials: 'MM',
      photo: null,
    },
    {
      ...t.team.members.denis,
      start: careerStart.denis,
      initials: 'DK',
      photo: null,
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-20 lg:pt-24">
        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <Container>
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-5xl font-semibold text-neutral-900 mb-6">
                {t.team.hero.title}
              </h1>
              <p className="text-xl text-neutral-600">
                {t.team.hero.subtitle}
              </p>
            </div>
          </Container>
        </section>

        {/* Team Members Section */}
        <section className="py-16 lg:py-24 bg-neutral-50">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {members.map((member, index) => (
                <div key={index} className="bg-white rounded-2xl overflow-hidden transition-transform duration-250 hover:-translate-y-1.5">
                  {/* Avatar placeholder */}
                  <div className={`${tones[index].solid} relative overflow-hidden aspect-[4/3] flex items-center justify-center`}>
                    {member.photo ? (
                      <Image src={member.photo} alt="" fill sizes="(max-width: 768px) 100vw, 400px" className="object-contain object-right-bottom" />
                    ) : (
                      <span className="text-5xl font-semibold text-white" aria-hidden="true">{member.initials}</span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-neutral-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sm text-neutral-500 mb-4">
                      {member.role}
                    </p>
                    <p className="text-neutral-600 text-sm leading-relaxed mb-4">
                      <Bio text={member.bio} start={member.start} />
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="rounded-full px-2.5 py-1 bg-neutral-100 text-neutral-700 text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default function TeamPage() {
  return <TeamContent />;
}
