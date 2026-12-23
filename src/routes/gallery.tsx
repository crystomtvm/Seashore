import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section, Days, Faq, Menu, Experiences, Gallery } from "@/components/site/sections";
export const Route = createFileRoute("/gallery")({ head: () => routeMeta("Gallery | Seashore Beach Resort", "Owner photos of the stay, rooms and shore.", "/gallery"), component: Page });
function Page() { return <main><Section top id="gallery-grid" title="Agatti in frames."><Gallery filters /></Section></main>; }
