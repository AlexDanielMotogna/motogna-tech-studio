import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Seite nicht gefunden | MOTOGNA Tech Studio',
  icons: { icon: '/favicon.svg' },
};

export default function NotFound() {
  return (
    <html lang="de">
      <body className="antialiased">
        <main className="flex min-h-screen flex-col items-center justify-center gap-10 px-6 text-center">
          <div>
            <h1 className="text-3xl font-semibold text-neutral-900">Seite nicht gefunden</h1>
            <Link href="/" className="mt-3 inline-block text-accent hover:underline">Zur Startseite</Link>
          </div>
          <div lang="en">
            <p className="text-3xl font-semibold text-neutral-900">Page not found</p>
            <Link href="/en" className="mt-3 inline-block text-accent hover:underline">Go to the home page</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
