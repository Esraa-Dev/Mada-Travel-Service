import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/content/site';

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/ar/compare', '/en/compare', '/fr/compare'] }], sitemap: `${siteConfig.url}/sitemap.xml` };
}
