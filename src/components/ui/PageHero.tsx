import type { ReactNode } from 'react';
import Image from 'next/image';
import Container from './Container';
import Label from './Label';
import Snow from './Snow';

interface PageHeroProps {
  label: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  image: string;
  imageClass: string;
  children?: ReactNode;
}

/** Page opening with a photo that fades into the text on its left. */
export default function PageHero({ label, title, titleAccent, subtitle, image, imageClass, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-l from-[#dce7ff] to-white to-70% pt-32 lg:pb-36 lg:pt-44">
      <Container>
        <div className="max-w-xl">
          <Label>{label}</Label>
          <h1 className="mt-6 text-[2.6rem] text-neutral-900 sm:text-5xl lg:text-6xl">
            {title} <span className="block text-accent">{titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-md text-pretty text-lg text-neutral-600">{subtitle}</p>
          {children}
        </div>
      </Container>
      <div className="relative -z-10 mt-4 aspect-[4/3] [mask-image:linear-gradient(to_bottom,transparent,#000_12%)] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[60%] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,#000_38%),linear-gradient(to_bottom,transparent_4rem,#000_7.5rem)]">
        <Image
          src={image}
          alt=""
          fill
          priority
          quality={90}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className={`object-cover ${imageClass}`}
        />
      </div>
      <Snow />
    </section>
  );
}
