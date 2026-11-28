import type { MetadataRoute } from 'next';
import { guideBySlug } from '@/lib/guides';
import { allRoutes } from '@/lib/routes';
import { absolute, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().map((r) => ({ url: absolute(r.path), lastModified: guideBySlug[r.path.replace(/^\/guides\//, '')]?.updated ?? site.updated, changeFrequency: r.section === 'Legal' ? 'yearly' : 'monthly', priority: r.priority }));
}
