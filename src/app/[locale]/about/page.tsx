import About from '@/components/pages/About';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('about');

export default function Page() {
  return <About />;
}
