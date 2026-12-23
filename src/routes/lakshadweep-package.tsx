import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section, Days, Faq, Menu, Experiences, Gallery } from "@/components/site/sections";
export const Route = createFileRoute("/lakshadweep-package")({ head: () => routeMeta("3N/4D Lakshadweep Package | Seashore Beach Resort", "Meal-included 3N/4D Agatti package. Seasonal tariff on request.", "/lakshadweep-package"), component: Page });
function Page() { return <main><Section top dark id="package-timeline" title="3N/4D meal-included Lakshadweep package."><Days /></Section><Section id="package-notes" title="Included and not included"><p>Included: room stay, all meals, airport transfer, permit assistance. Airfare not included. Permit approval is not guaranteed. Activity inclusion or charges are confirmed during enquiry.</p></Section></main>; }
