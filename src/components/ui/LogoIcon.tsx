/** The M monogram: symbol-primary.svg / symbol-white.svg in branding/. Minimum width 24px. */
export const SYMBOL_PATH =
  'M0 0 L50 31 L100 0 L100 94 L76 79 L76 43 L50 60 L0 29 Z M0 37 L25 53 L25 78 L0 94 Z';

export default function LogoIcon({ className = '', variant = 'dark' }: { className?: string; variant?: 'dark' | 'light' }) {
  return (
    <svg viewBox="0 0 100 94" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path fill={variant === 'dark' ? '#3045FF' : '#FFFFFF'} d={SYMBOL_PATH} />
    </svg>
  );
}
