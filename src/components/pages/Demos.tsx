'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/ui/Container';
import { DEMOS } from '@/lib/demos';

export default function DemosGallery() {
  const { ui, path } = useLocale();

  return (
    <>
      <Header />
      <main className="pt-36 pb-20 lg:pt-48 lg:pb-32">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-900">{ui.demosTitle}</h1>
            <p className="mt-6 text-xl text-neutral-600">{ui.demosIntro}</p>
          </div>

          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            {DEMOS.map((demo) => (
              <li key={demo.slug}>
                <Link
                  href={path(`/demos/${demo.slug}`)}
                  style={{ backgroundImage: demo.card.background }}
                  className={`group flex h-[34rem] flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1.5 ${
                    demo.card.dark ? 'text-neutral-900' : 'text-white'
                  }`}
                >
                  <div className="p-7">
                    <h2 className="text-2xl font-semibold tracking-tight">{demo.brandName}</h2>
                    <p className="mt-1 text-sm">{ui.demos[demo.slug].industry}</p>
                    <p className="mt-4 leading-relaxed">{ui.demos[demo.slug].tagline}</p>
                    <span className="mt-5 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-900">
                      {ui.viewDemo}
                    </span>
                  </div>
                  <div className="relative ml-7 mt-auto h-64 translate-y-3 overflow-hidden rounded-tl-xl bg-white shadow-2xl transition-transform duration-500 ease-out group-hover:translate-y-0">
                    <Image
                      src={demo.cover}
                      alt=""
                      fill
                      quality={90}
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-left-top"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <Footer />
    </>
  );
}
