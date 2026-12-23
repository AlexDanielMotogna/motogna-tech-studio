import Datenschutz from '@/components/pages/Datenschutz';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('datenschutz');

export default function Page() {
  return <Datenschutz />;
}
