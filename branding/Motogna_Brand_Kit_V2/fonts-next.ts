import { Inter, JetBrains_Mono } from 'next/font/google';

export const inter = Inter({ subsets: ['latin'], variable: '--font-inter-next', display: 'swap' });
export const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-next', display: 'swap' });
// Add `${inter.variable} ${jetbrains.variable}` to the root <html> className.
// Import tokens.css in your global stylesheet.
