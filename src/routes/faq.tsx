import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section, Days, Faq, Menu, Experiences, Gallery } from "@/components/site/sections";
export const Route = createFileRoute("/faq")({ head: () => routeMeta("FAQ | Seashore Beach Resort", "Meals, tariff, permit and transfer answers.", "/faq"), component: Page });
function Page() { return <main><Section top id="faq-list" title="Before you pack for Agatti."><Faq /></Section></main>; }
