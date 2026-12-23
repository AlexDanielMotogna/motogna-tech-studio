import Impressum from '@/components/pages/Impressum';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('impressum');

export default function Page() {
  return <Impressum />;
}
