import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section } from "@/components/site/sections";
import { Form } from "@/components/site/Form";
export const Route = createFileRoute("/travel-agents")({ head: () => routeMeta("Travel Agents | Seashore Beach Resort", "B2B enquiries for meal-included Agatti packages.", "/travel-agents"), component: Page });
function Page() { return <main><Section top id="b2b-form" title="Partner with Seashore."><p className="mb-4">Partner terms are shared privately after enquiry.</p><div className="max-w-md"><Form head={["B2B Enquiry"]} fields={[["Agency name","text"],["City","text"],["Contact person","text"],["WhatsApp number","tel"],["Email","email"],["Travel dates","text"],["Number of guests","number"],["Package interest","text"],["Expected volume","text"]]} cta="Send B2B Enquiry on WhatsApp" /></div></Section></main>; }
