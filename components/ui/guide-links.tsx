import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { guideBySlug } from '@/lib/guides';

// Compact links to guides, for the end of service and country pages.
export function GuideLinks({ slugs, title = 'Guides on this' }: { slugs: string[]; title?: string }) {
  if (!slugs.length) return null;
  return (
    <div className="mt-8">
      <h3 className="text-lg">{title}</h3>
      <ul className="mt-3 grid gap-2">
        {slugs.map((slug) => {
          const g = guideBySlug[slug];
          return (
            <li key={slug}>
              <Link href={`/guides/${slug}`} className="card card-hover group flex items-center gap-3 p-3.5">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{g.title}</span>
                  <span className="block text-xs text-muted">
                    {g.readMinutes} min read
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
