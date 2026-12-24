import type { Metadata } from 'next';
import QuoteWizard from '@/components/quote/QuoteWizard';
import { getTranslation, type Locale } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getTranslation(locale as Locale).quote.title, robots: { index: false } };
}

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <QuoteWizard />
    </main>
  );
}
