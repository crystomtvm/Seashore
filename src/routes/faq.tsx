import { createFileRoute } from '@tanstack/react-router';
import { FAQPage } from '@/components/site/Pages';
import { routeMeta } from '@/lib/seo';
export const Route = createFileRoute('/faq')({
  head: () => routeMeta('Agatti Stay FAQs — Seashore Beach Resort', 'Read practical questions to confirm with the resort about rooms, dates, arrival and current terms.', '/faq'),
  component: FAQPage,
});
