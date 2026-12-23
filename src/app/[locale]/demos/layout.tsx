import {
  Archivo,
  Atkinson_Hyperlegible,
  Bagel_Fat_One,
  Big_Shoulders,
  Caprasimo,
  Familjen_Grotesk,
  Figtree,
  Marcellus,
  Schibsted_Grotesk,
  Young_Serif,
} from 'next/font/google';
import './demos.css';

// Fonts available to every demo. Each theme picks which one to use
// for display / body via the --font-display / --font-body vars.
const youngSerif = Young_Serif({ subsets: ['latin'], weight: '400', variable: '--demo-young-serif', display: 'swap' });
const figtree = Figtree({ subsets: ['latin'], variable: '--demo-figtree', display: 'swap' });
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--demo-archivo', display: 'swap' });
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--demo-schibsted', display: 'swap' });

// Used by one demo each, so they are not preloaded on the others
const marcellus = Marcellus({ subsets: ['latin'], weight: '400', variable: '--demo-marcellus', display: 'swap', preload: false });
const bigShoulders = Big_Shoulders({ subsets: ['latin'], variable: '--demo-big-shoulders', display: 'swap', preload: false });
const familjen = Familjen_Grotesk({ subsets: ['latin'], variable: '--demo-familjen', display: 'swap', preload: false });
const bagel = Bagel_Fat_One({ subsets: ['latin'], weight: '400', variable: '--demo-bagel', display: 'swap', preload: false });
const atkinson = Atkinson_Hyperlegible({ subsets: ['latin'], weight: ['400', '700'], variable: '--demo-atkinson', display: 'swap', preload: false });
const caprasimo = Caprasimo({ subsets: ['latin'], weight: '400', variable: '--demo-caprasimo', display: 'swap', preload: false });

const fonts = [youngSerif, figtree, archivo, schibsted, marcellus, bigShoulders, familjen, bagel, atkinson, caprasimo];

export default function DemosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={fonts.map((font) => font.variable).join(' ')}>
      {children}
    </div>
  );
}
