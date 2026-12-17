import type { MetadataRoute } from 'next';
import { ORGANIZATION_INFO } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/careers/apply/'],
      },
    ],
    sitemap: `${ORGANIZATION_INFO.domain}/sitemap.xml`,
  };
}
