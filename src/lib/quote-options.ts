// Choices and public prices of the configurator. The full price list stays in server/quote-pricing.ts.

export const projectTypes = ['landing', 'corporate', 'blog', 'ecommerce', 'webapp', 'mobile', 'webmobile', 'software'] as const;
export const pageOptions = ['home', 'about', 'services', 'contact', 'blog', 'portfolio', 'faq', 'pricing', 'team', 'testimonials'] as const;
export const designOptions = ['template', 'adapted', 'custom', 'provided'] as const;
export const shopOptions = ['standard', 'advanced'] as const;
export const mobileOptions = ['pwa', 'single', 'cross', 'native'] as const;
export const featureOptions = ['cms', 'shop', 'payments', 'booking', 'accounts', 'admin', 'newsletter', 'chat', 'integrations', 'seo', 'custom'] as const;
export const paymentOptions = ['link', 'checkout'] as const;
export const bookingOptions = ['widget', 'own'] as const;
export const serviceOptions = ['texts', 'translation', 'photos', 'branding', 'hosting', 'maintenance'] as const;

export type ProjectType = (typeof projectTypes)[number];
export type Page = (typeof pageOptions)[number];
export type Design = (typeof designOptions)[number];
export type ShopOption = (typeof shopOptions)[number];
export type MobileOption = (typeof mobileOptions)[number];
export type Feature = (typeof featureOptions)[number];
export type Service = (typeof serviceOptions)[number];
export type PackageName = 'basic' | 'standard' | 'premium';

export const MAX_OTHER_PAGES = 40;
export const MAX_LANGUAGES = 10;

/** Net starting prices in EUR, shown on the pricing cards and in the first step */
export const packagePrices: Record<PackageName, number> = { basic: 890, standard: 1990, premium: 4490 };
export const startingPrices: Record<ProjectType, number> = {
  landing: packagePrices.basic,
  corporate: packagePrices.standard,
  blog: packagePrices.standard,
  ecommerce: 4490,
  webapp: 6990,
  mobile: 2990,
  webmobile: 14990,
  software: 12990,
};

export interface QuoteState {
  project: ProjectType | null;
  pages: Page[];
  otherPages: number;
  languages: number;
  design: Design | null;
  shop: ShopOption;
  mobile: MobileOption | null;
  features: Feature[];
  payments: (typeof paymentOptions)[number];
  booking: (typeof bookingOptions)[number];
  services: Service[];
}

export const emptyQuote: QuoteState = {
  project: null,
  pages: ['home'],
  otherPages: 0,
  languages: 1,
  design: null,
  shop: 'standard',
  mobile: null,
  features: [],
  payments: 'link',
  booking: 'widget',
  services: [],
};

export type FeatureStatus = 'included' | 'added' | 'request';

export interface PublicEstimate {
  min: number;
  /** null when only a starting price can be given */
  max: number | null;
  package: PackageName | null;
  notice: 'package' | 'shop' | 'webapp' | null;
  features: Partial<Record<Feature, FeatureStatus>>;
}

export const isWebsite = (project: ProjectType | null) => project === 'landing' || project === 'corporate' || project === 'blog';

export const pageCount = (quote: QuoteState) => quote.pages.length + quote.otherPages;

export function compatibleFeatures(project: ProjectType | null): Feature[] {
  if (project === 'ecommerce') return featureOptions.filter((f) => f !== 'shop');
  if (project === 'mobile') return featureOptions.filter((f) => f !== 'seo' && f !== 'newsletter');
  return [...featureOptions];
}

export function isScopeComplete(quote: QuoteState): boolean {
  if (isWebsite(quote.project)) return pageCount(quote) > 0 && quote.design !== null;
  return quote.project !== null && (quote.project !== 'mobile' || quote.mobile !== null);
}

export function formatPrice(price: number, locale: string): string {
  return `€${price.toLocaleString(locale === 'en' ? 'en-US' : 'de-DE')}`;
}
