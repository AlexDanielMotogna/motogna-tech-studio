'use client';

import { createContext, useContext, ReactNode } from 'react';
import { Locale, getTranslation } from './i18n';
import { localePath } from './locale-path';
import { uiCopy } from './ui-copy';

const LocaleContext = createContext<Locale | undefined>(undefined);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const locale = useContext(LocaleContext);
  if (!locale) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return {
    locale,
    t: getTranslation(locale),
    ui: uiCopy[locale],
    path: (path: string) => localePath(locale, path),
  };
}
