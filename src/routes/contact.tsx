import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/site/Pages';
import { routeMeta } from '@/lib/seo';
export const Route = createFileRoute('/contact')({
  head: () => routeMeta('Contact Seashore Beach Resort — Agatti Island', 'Find the resort address and call or WhatsApp Seashore Beach Resort in Agatti, Lakshadweep.', '/contact'),
  component: ContactPage,
});
