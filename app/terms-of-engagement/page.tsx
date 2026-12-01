import { LegalPage } from '@/components/ui/legal';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Terms of Engagement',
  description: 'General terms for accounting, bookkeeping, payroll and tax engagements with Shiel Accountants.',
  path: '/terms-of-engagement',
});

export default function Page() {
  return <LegalPage kind="engagement" path="/terms-of-engagement" />;
}
