import Team from '@/components/pages/Team';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('team');

export default function Page() {
  return <Team />;
}
