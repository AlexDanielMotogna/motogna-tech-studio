// ─────────────────────────────────────────────────────────────
// Demo registry + theme tokens.
// Each demo has its own layout in src/components/demos and shares the nav,
// footer and scoped CSS variables below. Adding a demo = add an entry here +
// a composition component switched on `slug` in app/demos/[slug]/page.tsx.
// Framework-agnostic: safe to import from server or client components.
// ─────────────────────────────────────────────────────────────

export type DemoTheme = {
  /** primary accent */
  brand: string;
  /** text/icon color that sits on top of `brand` */
  brandInk: string;
  /** page background */
  bg: string;
  /** card / panel background */
  surface: string;
  /** alternate band background */
  surfaceAlt: string;
  /** primary text */
  ink: string;
  /** secondary text */
  muted: string;
  /** hairline / border color */
  border: string;
  /** corner radius, e.g. "0px" | "4px" | "12px" */
  radius: string;
  /** headings font — references a --demo-* var loaded in demos/layout.tsx */
  fontDisplay: string;
  /** body font */
  fontBody: string;
};

export type DemoMeta = {
  slug: string;
  /** invented business name shown inside the demo */
  brandName: string;
  /** industry label for the gallery */
  industry: string;
  /** one-line pitch for the gallery card */
  tagline: string;
  /** short style descriptor for the gallery card */
  style: string;
  /** cover image for the gallery card */
  cover: string;
  /** gallery card colours; dark means dark text */
  card: { background: string; dark: boolean };
  theme: DemoTheme;
};

/** Map a theme to the CSS custom properties consumed by the blocks. */
export function themeVars(theme: DemoTheme): Record<string, string> {
  return {
    '--brand': theme.brand,
    '--brand-ink': theme.brandInk,
    '--bg': theme.bg,
    '--surface': theme.surface,
    '--surface-alt': theme.surfaceAlt,
    '--ink': theme.ink,
    '--muted': theme.muted,
    '--border': theme.border,
    '--radius': theme.radius,
    '--font-display': theme.fontDisplay,
    '--font-body': theme.fontBody,
  };
}

export const DEMOS: DemoMeta[] = [
  {
    slug: 'restaurant',
    brandName: 'Trattoria Verde',
    industry: 'Restaurant & Hospitality',
    tagline: 'Warm, editorial layout for a neighbourhood restaurant.',
    style: 'Green · Hearty · Serif',
    cover: '/images/demos/trattoria-verde-cover.jpg',
    card: { background: 'linear-gradient(140deg, #12352a 40%, #2f7a4f)', dark: false },
    theme: {
      brand: '#cf3420',
      brandInk: '#ffffff',
      bg: '#f5f7ee',
      surface: '#ffffff',
      surfaceAlt: '#dfe9cf',
      ink: '#12352a',
      muted: '#4a6257',
      border: '#c8d6ba',
      radius: '999px',
      fontDisplay: 'var(--demo-young-serif)',
      fontBody: 'var(--demo-figtree)',
    },
  },
  {
    slug: 'fitness',
    brandName: 'PULSE Athletic',
    industry: 'Fitness & Training',
    tagline: 'Bold, high-energy site for a training studio.',
    style: 'Lime · Loud · Expanded',
    cover: '/images/demos/pulse-athletic-cover.jpg',
    card: { background: 'linear-gradient(140deg, #c6ff3a 40%, #5fe08a)', dark: true },
    theme: {
      brand: '#c6ff3a',
      brandInk: '#101207',
      bg: '#ffffff',
      surface: '#ffffff',
      surfaceAlt: '#eceee7',
      ink: '#101207',
      muted: '#565b4c',
      border: '#d5d8cc',
      radius: '8px',
      fontDisplay: 'var(--demo-archivo)',
      fontBody: 'var(--demo-archivo)',
    },
  },
  {
    slug: 'services',
    brandName: 'Nordhaus Haustechnik',
    industry: 'Local Services & Trades',
    tagline: 'Clean, trustworthy site for a local service business.',
    style: 'Cold to warm · Clear · Rounded',
    cover: '/images/demos/nordhaus-cover.jpg',
    card: { background: 'linear-gradient(140deg, #bfe6f0 20%, #ffb27a)', dark: true },
    theme: {
      brand: '#00667f',
      brandInk: '#ffffff',
      bg: '#f4f9fa',
      surface: '#ffffff',
      surfaceAlt: '#dff0f3',
      ink: '#08303b',
      muted: '#456069',
      border: '#c9dfe4',
      radius: '14px',
      fontDisplay: 'var(--demo-schibsted)',
      fontBody: 'var(--demo-schibsted)',
    },
  },
];

export function getDemo(slug: string): DemoMeta | undefined {
  return DEMOS.find((d) => d.slug === slug);
}
