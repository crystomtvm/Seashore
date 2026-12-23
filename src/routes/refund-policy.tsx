import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section } from "@/components/site/sections";
export const Route = createFileRoute("/refund-policy")({ head: () => routeMeta("Refund Policy | Seashore Beach Resort", "Refund Policy for Seashore Beach Resort.", "/refund-policy"), component: Page });
function Page() { return <main><Section top id="refund-policy" title="Refund Policy"><p className="max-w-2xl">Weather or permit problems can affect travel. Cancellation and refund terms are shared and confirmed during the booking enquiry, before you book.</p></Section></main>; }
