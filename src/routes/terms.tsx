import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section } from "@/components/site/sections";
export const Route = createFileRoute("/terms")({ head: () => routeMeta("Terms | Seashore Beach Resort", "Terms for Seashore Beach Resort.", "/terms"), component: Page });
function Page() { return <main><Section top id="terms" title="Terms"><p className="max-w-2xl">An enquiry is not a confirmed booking. A booking is confirmed only after the owner confirms in writing. Permit approval is not guaranteed. Activities depend on permission, weather, safety and availability. Tariff is seasonal and quoted case by case. Guests must verify travel documents and flight schedules.</p></Section></main>; }
