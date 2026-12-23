import Demos from '@/components/pages/Demos';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('demos');

export default function Page() {
  return <Demos />;
}
