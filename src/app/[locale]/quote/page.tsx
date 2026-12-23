import type { Metadata } from 'next';
import QuoteWizard from '@/components/quote/QuoteWizard';

export const metadata: Metadata = {
  title: 'MOTOGNA Tech Studio',
  robots: { index: false },
};

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <QuoteWizard />
    </main>
  );
}
