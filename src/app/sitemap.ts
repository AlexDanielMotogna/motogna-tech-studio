import type { MetadataRoute } from 'next';

const paths = ['', '/about', '/team', '/demos', '/impressum', '/datenschutz'];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `https://motogna.tech${path}` }));
}
