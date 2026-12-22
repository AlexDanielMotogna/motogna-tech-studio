import type { Metadata } from 'next';
import { Archivo, Figtree, Schibsted_Grotesk, Young_Serif } from 'next/font/google';
import './demos.css';

// Fonts available to every demo. Each theme picks which one to use
// for display / body via the --font-display / --font-body vars.
const youngSerif = Young_Serif({ subsets: ['latin'], weight: '400', variable: '--demo-young-serif', display: 'swap' });
const figtree = Figtree({ subsets: ['latin'], variable: '--demo-figtree', display: 'swap' });
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--demo-archivo', display: 'swap' });
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--demo-schibsted', display: 'swap' });

export const metadata: Metadata = {
  title: 'Style Demos — MOTOGNA Tech Studio',
  description:
    'Live style demos built by MOTOGNA Tech Studio to show the range of websites we can build for your business.',
};

export default function DemosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${youngSerif.variable} ${figtree.variable} ${archivo.variable} ${schibsted.variable}`}>
      {children}
    </div>
  );
}
