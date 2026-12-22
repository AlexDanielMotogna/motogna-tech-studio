import type { CSSProperties } from 'react';
import DemoBar from './DemoBar';
import { type DemoMeta, themeVars } from '@/lib/demos';

/**
 * Wraps a demo composition: injects the theme as scoped CSS variables
 * and renders the persistent MOTOGNA demo bar. Every block inside reads
 * the theme via Tailwind arbitrary values, e.g. bg-[var(--surface)].
 */
export default function DemoFrame({
  demo,
  children,
}: {
  demo: DemoMeta;
  children: React.ReactNode;
}) {
  const style = {
    ...themeVars(demo.theme),
    fontFamily: 'var(--font-body)',
  } as CSSProperties;

  return (
    <div data-demo={demo.slug} style={style} className="min-h-screen bg-[var(--bg)] text-[var(--ink)] antialiased">
      <DemoBar />
      {children}
    </div>
  );
}
