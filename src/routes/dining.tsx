import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section, Days, Faq, Menu, Experiences, Gallery } from "@/components/site/sections";
export const Route = createFileRoute("/dining")({ head: () => routeMeta("Dining | Seashore Beach Resort", "Breakfast, lunch and dinner included with the stay.", "/dining"), component: Page });
function Page() { return <main><Section top id="dining-tabs" title="Breakfast, lunch and dinner, included."><Menu /></Section></main>; }
