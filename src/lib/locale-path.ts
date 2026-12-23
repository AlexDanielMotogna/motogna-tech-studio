import { defaultLocale, locales, type Locale } from './i18n';

export const siteUrl = 'https://motogna.tech';

// English lives at the root, every other language under its own prefix
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;
  return `/${locale}${path === '/' || path.startsWith('/#') ? path.slice(1) : path}`;
}

export function stripLocale(pathname: string) {
  const [, first, ...rest] = pathname.split('/');
  return locales.includes(first as Locale) ? `/${rest.join('/')}` : pathname;
}
