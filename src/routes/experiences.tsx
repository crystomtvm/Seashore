import { createFileRoute } from '@tanstack/react-router';
import { ExperiencesPage } from '@/components/site/Pages';
import { routeMeta } from '@/lib/seo';
export const Route = createFileRoute('/experiences')({
  head: () => routeMeta('Island Experiences in Agatti — Seashore Beach Resort', 'Ask the resort about beach dinners, celebrations and Night Vibe activities on Agatti Island.', '/experiences'),
  component: ExperiencesPage,
});
