import type { MetadataRoute } from 'next';
import { getCourses } from '@/lib/data';
import { SITE_URL } from '@/lib/env';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await getCourses();
  const now = new Date();
  const pages = ['', '/about', '/courses', '/register', '/consultancy', '/projects', '/contact'].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...courses.map((c) => ({ url: `${SITE_URL}/courses/${c.slug}`, lastModified: new Date(c.updated_at), changeFrequency: 'weekly' as const, priority: 0.9 })),
  ];
}
