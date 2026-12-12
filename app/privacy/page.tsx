import { LegalPage } from '@/components/ui/legal';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMeta({ title: 'Privacy Policy', description: `How ${site.legalName}, trading as ${site.name}, collects, uses and protects personal information from website visitors and enquiries.`, path: '/privacy' });

export default function Page() {
  return <LegalPage kind="privacy" path="/privacy" />;
}
