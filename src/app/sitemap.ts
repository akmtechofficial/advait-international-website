import type { MetadataRoute } from 'next';
import { ORGANIZATION_INFO } from '@/config/site';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = ORGANIZATION_INFO.domain;
  const [services, courses, jobs, projects, articles] = await Promise.all([
    listCollection('services'),
    listCollection('courses'),
    listCollection('jobs'),
    listCollection('projects'),
    listCollection('articles'),
  ]);

  const staticRoutes = [
    '',
    '/about',
    '/expertise',
    '/training',
    '/projects',
    '/careers',
    '/employers',
    '/partners',
    '/insights',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    '/refund-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const dynamicRoutes = [
    ...services
      .filter((s) => s.status === 'published')
      .map((s) => ({ url: `${baseUrl}/expertise/${s.slug}`, lastModified: new Date(s.updatedAt) })),
    ...courses
      .filter((c) => c.status === 'published')
      .map((c) => ({ url: `${baseUrl}/training/${c.slug}`, lastModified: new Date(c.updatedAt) })),
    ...jobs
      .filter((j) => j.status === 'published')
      .map((j) => ({ url: `${baseUrl}/careers/${j.slug}`, lastModified: new Date(j.updatedAt) })),
    ...projects
      .filter((p) => p.status === 'published')
      .map((p) => ({ url: `${baseUrl}/projects/${p.slug}`, lastModified: new Date(p.updatedAt) })),
    ...articles
      .filter((a) => a.status === 'published')
      .map((a) => ({ url: `${baseUrl}/insights/${a.slug}`, lastModified: new Date(a.updatedAt) })),
  ];

  return [...staticRoutes, ...dynamicRoutes];
}
