import type { MetadataRoute } from 'next';
import { allRoutes } from '@/lib/routes';
import { absolute } from '@/lib/site';
import { updatedFor } from '@/lib/updated';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().map((r) => ({ url: absolute(r.path), lastModified: updatedFor(r.path), changeFrequency: r.section === 'Legal' ? 'yearly' : 'monthly', priority: r.priority }));
}
