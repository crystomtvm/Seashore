import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section, Days, Faq, Menu, Experiences, Gallery } from "@/components/site/sections";
export const Route = createFileRoute("/experiences")({ head: () => routeMeta("Agatti Experiences | Seashore Beach Resort", "Lagoon, island and water experiences, subject to permission and weather.", "/experiences"), component: Page });
function Page() { return <main><Section top id="experiences-list" title="Lagoon, island and underwater days."><Experiences /></Section></main>; }
