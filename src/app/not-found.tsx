import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Page not found | MOTOGNA Tech Studio',
  icons: { icon: '/favicon.svg' },
};

export default function NotFound() {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="flex min-h-screen flex-col items-center justify-center gap-10 px-6 text-center">
          <div>
            <h1 className="text-3xl font-semibold text-neutral-900">Page not found</h1>
            <Link href="/" className="mt-3 inline-block text-accent hover:underline">Go to the home page</Link>
          </div>
          <div lang="de">
            <p className="text-3xl font-semibold text-neutral-900">Seite nicht gefunden</p>
            <Link href="/de" className="mt-3 inline-block text-accent hover:underline">Zur Startseite</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
