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
  {
    slug: 'hotel',
    brandName: 'Hochlicht',
    industry: 'Hotel',
    tagline: 'One day passes, from sunrise to stars, as you scroll.',
    style: 'Alpine · Calm · Changing light',
    cover: '/images/demos/hotel-cover.jpg',
    card: { background: 'linear-gradient(160deg, #2b3468 20%, #f7a088)', dark: false },
    theme: {
      brand: '#ffc861',
      brandInk: '#14204a',
      bg: '#e9f0f7',
      surface: '#ffffff',
      surfaceAlt: '#dbe6f1',
      ink: '#0d1838',
      muted: '#4c5a78',
      border: '#c3d0e0',
      radius: '999px',
      fontDisplay: 'var(--demo-marcellus)',
      fontBody: 'var(--demo-figtree)',
    },
  },
  {
    slug: 'club',
    brandName: 'STROM',
    industry: 'Music & Nightlife',
    tagline: 'A drum machine on the front page that really plays.',
    style: 'Red · Heavy · Loud',
    cover: '/images/demos/club-cover.jpg',
    card: { background: 'linear-gradient(160deg, #ff3b20 40%, #c81e08)', dark: true },
    theme: {
      brand: '#140604',
      brandInk: '#ff3b20',
      bg: '#ff3b20',
      surface: '#ffffff',
      surfaceAlt: '#e5351b',
      ink: '#140604',
      muted: '#3d0d05',
      border: '#140604',
      radius: '0px',
      fontDisplay: 'var(--demo-big-shoulders)',
      fontBody: 'var(--demo-archivo)',
    },
  },
  {
    slug: 'architecture',
    brandName: 'Atelier Kante',
    industry: 'Architecture',
    tagline: 'A house in 3D to turn, open and look inside.',
    style: 'Axonometric · Pale blue · Timber',
    cover: '/images/demos/architecture-cover.jpg',
    card: { background: 'linear-gradient(160deg, #dbe5ea 30%, #c98d58)', dark: true },
    theme: {
      brand: '#b5551c',
      brandInk: '#ffffff',
      bg: '#dbe5ea',
      surface: '#ffffff',
      surfaceAlt: '#c9d7de',
      ink: '#14242c',
      muted: '#465962',
      border: '#b9c8d0',
      radius: '4px',
      fontDisplay: 'var(--demo-familjen)',
      fontBody: 'var(--demo-familjen)',
    },
  },
  {
    slug: 'gelato',
    brandName: 'Drei Kugeln',
    industry: 'Ice cream',
    tagline: 'Stack your own cone and the page changes flavour.',
    style: 'Round · Sweet · Playful',
    cover: '/images/demos/gelato-cover.jpg',
    card: { background: 'linear-gradient(160deg, #ffd0de 30%, #ffa53c)', dark: true },
    theme: {
      brand: '#ea3f6c',
      brandInk: '#2b0a12',
      bg: '#ffd0de',
      surface: '#ffffff',
      surfaceAlt: '#fff4d6',
      ink: '#3a1a14',
      muted: '#6e4a41',
      border: '#f0c9b0',
      radius: '999px',
      fontDisplay: 'var(--demo-bagel)',
      fontBody: 'var(--demo-figtree)',
    },
  },
  {
    slug: 'optics',
    brandName: 'Optik Seeliger',
    industry: 'Optician',
    tagline: 'A blurred page, and your cursor is the lens.',
    style: 'Black and white · Precise · Large type',
    cover: '/images/demos/optics-cover.jpg',
    card: { background: 'linear-gradient(160deg, #ffd84a 40%, #12b85a)', dark: true },
    theme: {
      brand: '#17181a',
      brandInk: '#ffffff',
      bg: '#ffffff',
      surface: '#ffffff',
      surfaceAlt: '#eceff1',
      ink: '#17181a',
      muted: '#50565b',
      border: '#d3d8db',
      radius: '999px',
      fontDisplay: 'var(--demo-atkinson)',
      fontBody: 'var(--demo-atkinson)',
    },
  },
  {
    slug: 'florist',
    brandName: 'Wildwuchs',
    industry: 'Florist',
    tagline: 'Tap the meadow, grow flowers and tie a bouquet.',
    style: 'Lilac · Lush · Hand-tied',
    cover: '/images/demos/florist-cover.jpg',
    card: { background: 'linear-gradient(160deg, #dccbff 30%, #ff6fa3)', dark: true },
    theme: {
      brand: '#c81e5b',
      brandInk: '#ffffff',
      bg: '#dccbff',
      surface: '#ffffff',
      surfaceAlt: '#ede4ff',
      ink: '#33103a',
      muted: '#6a4a70',
      border: '#c9b4ee',
      radius: '999px',
      fontDisplay: 'var(--demo-caprasimo)',
      fontBody: 'var(--demo-figtree)',
    },
  },
];

export function getDemo(slug: string): DemoMeta | undefined {
  return DEMOS.find((d) => d.slug === slug);
}
