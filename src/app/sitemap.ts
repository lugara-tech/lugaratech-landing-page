import type { MetadataRoute } from 'next';
import { isPreviewBuild, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreviewBuild) {
    return [];
  }

  const lastModified = new Date();

  return [
    {
      url: `${site.url}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${site.url}/politica-de-privacidade/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${site.url}/politica-de-cookies/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${site.url}/termos-de-uso/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];
}
