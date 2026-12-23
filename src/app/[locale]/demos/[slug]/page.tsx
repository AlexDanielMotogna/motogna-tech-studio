import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { DEMOS, getDemo } from '@/lib/demos';
import DemoFrame from '@/components/demo/DemoFrame';
import RestaurantDemo from '@/components/demos/RestaurantDemo';
import FitnessDemo from '@/components/demos/FitnessDemo';
import ServicesDemo from '@/components/demos/ServicesDemo';
import HotelDemo from '@/components/demos/HotelDemo';
import ClubDemo from '@/components/demos/ClubDemo';
import ArchitectureDemo from '@/components/demos/ArchitectureDemo';
import GelatoDemo from '@/components/demos/GelatoDemo';
import OpticsDemo from '@/components/demos/OpticsDemo';
import FloristDemo from '@/components/demos/FloristDemo';

const COMPOSITIONS: Record<string, React.ComponentType> = {
  restaurant: RestaurantDemo,
  fitness: FitnessDemo,
  services: ServicesDemo,
  hotel: HotelDemo,
  club: ClubDemo,
  architecture: ArchitectureDemo,
  gelato: GelatoDemo,
  optics: OpticsDemo,
  florist: FloristDemo,
};

export function generateStaticParams() {
  return DEMOS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return {};
  return {
    title: `${demo.brandName} — Demo by MOTOGNA`,
    description: demo.tagline,
    robots: { index: false },
  };
}

function ComingSoon({ name }: { name: string }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 text-center">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
          {name}
        </p>
        <h1 className="text-3xl font-bold text-[var(--ink)] [font-family:var(--font-display)]">
          Demo in Vorbereitung
        </h1>
        <p className="mt-3 text-[var(--muted)]">Diese Demo wird gerade gebaut.</p>
      </div>
    </div>
  );
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();

  const Composition = COMPOSITIONS[slug];

  return (
    <DemoFrame demo={demo}>
      {Composition ? <Composition /> : <ComingSoon name={demo.industry} />}
    </DemoFrame>
  );
}
