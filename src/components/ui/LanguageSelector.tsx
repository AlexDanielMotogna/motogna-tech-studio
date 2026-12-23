'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/lib/locale-context';
import { localePath, stripLocale } from '@/lib/locale-path';
import { Locale, locales, localeNames } from '@/lib/i18n';

export default function LanguageSelector() {
  const { locale } = useLocale();
  const page = stripLocale(usePathname());
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
        aria-expanded={isOpen}
      >
        {locale.toUpperCase()}
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 py-1 w-36 bg-white border border-neutral-200 shadow-lg z-50 overflow-hidden">
          {locales.map((loc: Locale) => (
            <Link
              key={loc}
              href={localePath(loc, page)}
              hrefLang={loc}
              lang={loc}
              scroll={false}
              aria-current={locale === loc ? 'page' : undefined}
              onClick={() => {
                localStorage.setItem('locale', loc);
                setIsOpen(false);
              }}
              className={`block w-full px-4 py-2 text-left text-sm hover:bg-neutral-50 transition-colors ${
                locale === loc ? 'text-neutral-900 font-medium bg-accent-soft' : 'text-neutral-600'
              }`}
            >
              {localeNames[loc]}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
