# MOTOGNA Tech Studio

Company website, available in English, German, Spanish, Italian and Romanian. Live at [motogna.tech](https://motogna.tech).

Built with Next.js, React, TypeScript and Tailwind CSS. Email is sent through Resend.

## Development

```bash
npm install
npm run dev
```

The site runs on [localhost:3000](http://localhost:3000). The contact and quote forms need `RESEND_API_KEY` in `.env`.

| Command | |
|---|---|
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Structure

| Path | |
|---|---|
| `src/app` | Pages and API routes |
| `src/components` | Page sections and shared UI |
| `src/lib/i18n.ts`, `src/lib/ui-copy.ts` | Copy in all five languages |
| `src/lib/seo.ts` | Page titles and descriptions per language |
| `src/lib/projects.ts` | Portfolio |
| `branding` | Brandbook v2.0, tokens and source files |
| `logos` | Logo and icon exports |
| `card` | Business card and email signature |

## Languages

English is served at `/`, the other languages at `/de`, `/es`, `/it` and `/ro`. All of them share the routes in `src/app/[locale]`. Internal links go through `path()` from `useLocale()`.

## Brand

Electric Blue `#3045FF`, Midnight `#101532`, Soft Gray `#F5F6FA`. Inter for text, JetBrains Mono for code. Colours and type are set in `src/app/globals.css`.

Pushing to `master` deploys to production on Vercel.
