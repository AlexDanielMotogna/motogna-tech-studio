'use client';

import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { useCurrentMonth } from '@/lib/today';
import Container from './ui/Container';
import Logo from './ui/Logo';
import Snow from './ui/Snow';

export default function Footer() {
  const { t, ui, path } = useLocale();
  const currentYear = useCurrentMonth().slice(0, 4);

  return (
    <footer className="relative isolate overflow-hidden bg-night text-white py-16">
      <Snow color="#ffffff" />
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo className="w-48" variant="light" />
            </div>
            <p className="text-[#b4bcdf] text-sm max-w-md mb-6">
              {t.footer.tagline}
            </p>
            <p className="text-[#b4bcdf] text-sm">
              {t.footer.copyright.replace('{year}', currentYear)}
            </p>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-4 text-neutral-300">{ui.navigation}</h4>
            <ul className="space-y-3">
              <li>
                <Link href={path('/#services')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href={path('/#work')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.nav.work}
                </Link>
              </li>
              <li>
                <Link href={path('/#process')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.nav.process}
                </Link>
              </li>
              <li>
                <Link href={path('/#pricing')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href={path('/#contact')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link href={path('/about')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href={path('/team')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.nav.team}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-4 text-neutral-300">{ui.legal}</h4>
            <ul className="space-y-3">
              <li>
                <Link href={path('/impressum')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.footer.impressum}
                </Link>
              </li>
              <li>
                <Link href={path('/datenschutz')} className="text-sm text-[#b4bcdf] hover:text-white transition-colors">
                  {t.footer.datenschutz}
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-[#b4bcdf]">{t.contact.location}</p>
              <p className="text-sm text-[#b4bcdf]">{t.contact.languages}</p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
