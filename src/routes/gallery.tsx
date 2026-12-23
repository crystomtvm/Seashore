import { createFileRoute } from '@tanstack/react-router';
import { GalleryPage } from '@/components/site/Pages';
import { routeMeta } from '@/lib/seo';
export const Route = createFileRoute('/gallery')({
  head: () => routeMeta('Photo Gallery — Seashore Beach Resort', 'Beachfront, room, bathroom and dining photos from Seashore Beach Resort, Agatti Island.', '/gallery'),
  component: GalleryPage,
});
