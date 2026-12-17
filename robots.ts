import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/portal', '/auth', '/update-password'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
