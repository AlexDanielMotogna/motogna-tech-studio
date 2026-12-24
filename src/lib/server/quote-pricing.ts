import {
  bookingOptions,
  compatibleFeatures,
  designOptions,
  featureOptions,
  isWebsite,
  MAX_LANGUAGES,
  MAX_OTHER_PAGES,
  mobileOptions,
  packagePrices,
  pageCount,
  pageOptions,
  paymentOptions,
  projectTypes,
  serviceOptions,
  shopOptions,
  startingPrices,
  type Design,
  type Feature,
  type MobileOption,
  type PackageName,
  type PublicEstimate,
  type QuoteState,
  type ShopOption,
} from '../quote-options.ts';

const websiteFeatures: Feature[] = ['cms', 'newsletter', 'seo'];
const packages: { name: PackageName; pages: number; maxPages: number; languages: number; features: Feature[]; designs: Design[]; margin: number }[] = [
  { name: 'basic', pages: 3, maxPages: 5, languages: 1, features: [], designs: ['template', 'provided'], margin: 20 },
  { name: 'standard', pages: 7, maxPages: 10, languages: 1, features: websiteFeatures, designs: ['template', 'provided', 'adapted'], margin: 25 },
  { name: 'premium', pages: 15, maxPages: 25, languages: 2, features: websiteFeatures, designs: [...designOptions], margin: 25 },
];
const MAX_PAGES = 25;

const shops: Record<ShopOption, { price: number; features: Feature[] }> = {
  standard: { price: startingPrices.ecommerce, features: ['shop', 'payments', 'accounts', 'admin'] },
  advanced: { price: 7990, features: ['shop', 'payments', 'accounts', 'admin', 'integrations'] },
};
const SHOP_MARGIN = 30;

const mobileApps: Record<MobileOption, number> = { pwa: startingPrices.mobile, single: 5990, cross: 7990, native: 12990 };

const EXTRA_PAGE = 120;
const featurePrices: Record<Exclude<Feature, 'shop' | 'custom' | 'payments' | 'booking'>, number> = {
  cms: 450,
  accounts: 450,
  admin: 900,
  newsletter: 200,
  chat: 150,
  integrations: 500,
  seo: 350,
};
const paymentPrices = { link: 0, checkout: 650 };
const bookingPrices = { widget: 350, own: 1500 };

export interface Line {
  id: 'pages' | 'languages' | Feature;
  /** 0 when included, null when it needs its own offer */
  cost: number | null;
}

export interface Estimate {
  category: 'website' | 'shop' | 'software';
  package: PackageName | null;
  base: number;
  lines: Line[];
  min: number;
  max: number | null;
  notice: PublicEstimate['notice'];
}

/** Real costs of a project. Without them the estimate has no profitability floor. */
export interface ProjectCosts {
  hours: number;
  hourlyCost: number;
  collaborators: number;
  otherDirect: number;
  overheadRate: number;
  targetMargin: number;
}

export function profitabilityFloor(costs: ProjectCosts): number {
  const direct = costs.hours * costs.hourlyCost + costs.collaborators + costs.otherDirect;
  return Math.ceil((direct * (1 + costs.overheadRate)) / (1 - costs.targetMargin));
}

const withMargin = (min: number, percent: number) => Math.ceil((min * (100 + percent)) / 5000) * 50;
const sum = (lines: Line[]) => lines.reduce((total, line) => total + (line.cost ?? 0), 0);

function featurePrice(quote: QuoteState, feature: Feature): number | null {
  if (feature === 'shop' || feature === 'custom') return null;
  if (feature === 'payments') return paymentPrices[quote.payments];
  if (feature === 'booking') return bookingPrices[quote.booking];
  return featurePrices[feature];
}

const featureLines = (quote: QuoteState, features: Feature[], included: Feature[]): Line[] =>
  features.map((id) => ({ id, cost: included.includes(id) ? 0 : featurePrice(quote, id) }));

function websiteLanguage(quote: QuoteState, name: PackageName): number | null {
  const pages = pageCount(quote);
  if (name === 'basic') return 350;
  if (pages <= 7) return 500;
  return pages <= 15 ? 750 : null;
}

function websitePackage(quote: QuoteState, features: Feature[]) {
  const pages = pageCount(quote);
  const candidates = packages
    .filter((pkg) => pkg.name !== 'basic' || quote.project === 'landing')
    .filter((pkg) => (pages <= pkg.maxPages || pkg.maxPages === MAX_PAGES) && (!quote.design || pkg.designs.includes(quote.design)))
    .map((pkg) => {
      const extraPages = Math.max(0, Math.min(pages, MAX_PAGES) - pkg.pages);
      const extraLanguages = Math.max(0, quote.languages - pkg.languages);
      const language = extraLanguages > 0 ? websiteLanguage(quote, pkg.name) : 0;
      const lines: Line[] = [
        { id: 'pages', cost: extraPages * EXTRA_PAGE },
        { id: 'languages', cost: language && language * extraLanguages },
        ...featureLines(quote, features, pkg.features),
      ];
      return { pkg, base: packagePrices[pkg.name], lines, subtotal: packagePrices[pkg.name] + sum(lines) };
    });
  return candidates.reduce((best, candidate) => (candidate.subtotal < best.subtotal ? candidate : best));
}

export function estimate(quote: QuoteState, costs: ProjectCosts | null = null): Estimate | null {
  const { project } = quote;
  if (!project) return null;

  const website = isWebsite(project);
  const allowed = compatibleFeatures(project);
  const selected = new Set(quote.features.filter((f) => allowed.includes(f)));
  const ownBooking = selected.has('booking') && quote.booking === 'own';
  const needsSoftware = selected.has('accounts') || selected.has('admin') || ownBooking;

  let category: Estimate['category'] = 'software';
  if (project === 'ecommerce' || (website && selected.has('shop'))) category = 'shop';
  else if (website && !needsSoftware) category = 'website';

  // A dashboard of its own needs people to log in
  if (category === 'software' && selected.has('admin')) selected.add('accounts');
  const features = featureOptions.filter((f) => selected.has(f));
  const floor = costs ? profitabilityFloor(costs) : 0;

  if (category === 'website') {
    const { pkg, base, lines, subtotal } = websitePackage(quote, features);
    const min = Math.max(subtotal, floor);
    const open = pageCount(quote) > MAX_PAGES || selected.has('integrations') || lines.some((line) => line.cost === null);
    return {
      category,
      package: pkg.name,
      base,
      lines,
      min,
      max: open ? null : withMargin(min, pkg.margin),
      notice: pkg.name === (project === 'landing' ? 'basic' : 'standard') ? null : 'package',
    };
  }

  let base = startingPrices[project];
  let language = 900;
  let included: Feature[] = [];
  let notice: Estimate['notice'] = null;

  if (category === 'shop') {
    const shop = shops[website ? 'standard' : quote.shop];
    base = shop.price;
    included = shop.features;
    if (website) notice = 'shop';
  } else if (website || (project === 'mobile' && quote.mobile === 'pwa' && (needsSoftware || selected.has('shop')))) {
    base = startingPrices.webapp;
    notice = 'webapp';
  } else if (project === 'mobile') {
    base = mobileApps[quote.mobile ?? 'pwa'];
    language = 750;
  } else if (project === 'webmobile') {
    language = 1500;
  }

  const lines: Line[] = [{ id: 'languages', cost: (quote.languages - 1) * language }, ...featureLines(quote, features, included)];
  let subtotal = base + sum(lines);
  if (website) {
    // Moving up a category never makes the same website cheaper
    const content = features.filter((f) => f !== 'shop' && f !== 'accounts' && f !== 'admin' && !(f === 'booking' && ownBooking));
    subtotal = Math.max(subtotal, websitePackage(quote, content).subtotal);
  }

  const min = Math.max(subtotal, floor);
  const settled =
    category === 'shop' &&
    (website || quote.shop === 'standard') &&
    quote.languages === 1 &&
    !ownBooking &&
    !selected.has('integrations') &&
    !selected.has('custom') &&
    !(website && (quote.design === 'custom' || pageCount(quote) > 15));

  return { category, package: null, base, lines, min, max: settled ? withMargin(min, SHOP_MARGIN) : null, notice };
}

/** What the browser may see: totals and what is included, never single prices */
export function publicEstimate(quote: QuoteState): PublicEstimate | null {
  const result = estimate(quote);
  if (!result) return null;
  const { min, max, notice, lines } = result;
  const features: PublicEstimate['features'] = {};
  for (const { id, cost } of lines) {
    if (id !== 'pages' && id !== 'languages') features[id] = cost === null ? 'request' : cost === 0 ? 'included' : 'added';
  }
  return { min, max, notice, package: result.package, features };
}

const oneOf = <T extends string>(options: readonly T[], value: unknown): value is T => options.includes(value as T);
const listOf = <T extends string>(options: readonly T[], value: unknown): value is T[] =>
  Array.isArray(value) && value.every((item) => oneOf(options, item)) && new Set(value).size === value.length;
const inRange = (value: unknown, min: number, max: number): value is number =>
  Number.isInteger(value) && (value as number) >= min && (value as number) <= max;

/** The choices sent by the browser, or null if any of them is not valid */
export function parseQuote(input: unknown): QuoteState | null {
  if (typeof input !== 'object' || input === null) return null;
  const { project, pages, otherPages, languages, design, shop, mobile, features, payments, booking, services } = input as Record<string, unknown>;
  if (
    !oneOf(projectTypes, project) ||
    !listOf(pageOptions, pages) ||
    !inRange(otherPages, 0, MAX_OTHER_PAGES) ||
    !inRange(languages, 1, MAX_LANGUAGES) ||
    !(design === null || oneOf(designOptions, design)) ||
    !oneOf(shopOptions, shop) ||
    !(mobile === null || oneOf(mobileOptions, mobile)) ||
    !listOf(featureOptions, features) ||
    !oneOf(paymentOptions, payments) ||
    !oneOf(bookingOptions, booking) ||
    !listOf(serviceOptions, services)
  ) return null;
  return { project, pages, otherPages, languages, design, shop, mobile, features, payments, booking, services };
}
