import { LegalPage } from '@/components/ui/legal';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Professional & Regulatory Disclosure',
  description: 'Information about Shiel Accountants’ professional status, qualifications, recruitment approach and scope of services in Ireland and the UK.',
  path: '/professional-disclosure',
});

export default function Page() {
  return <LegalPage kind="disclosure" path="/professional-disclosure" />;
}
