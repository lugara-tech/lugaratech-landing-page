import type { MetadataRoute } from 'next';
import { isPreviewBuild, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreviewBuild) {
    return [];
  }

  return [
    {
      url: `${site.url}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
