import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section } from "@/components/site/sections";
export const Route = createFileRoute("/privacy-policy")({ head: () => routeMeta("Privacy Policy | Seashore Beach Resort", "Privacy Policy for Seashore Beach Resort.", "/privacy-policy"), component: Page });
function Page() { return <main><Section top id="privacy-policy" title="Privacy Policy"><p className="max-w-2xl">Enquiry and B2B details you type are placed in a WhatsApp message that you choose to send. This site does not store them on a server. Selected activities are saved in your browser. No analytics are active. We keep enquiry messages only as long as needed to respond and meet legal duties, in line with the DPDP Act 2023. Contact the Grievance Officer listed below to access, correct or erase your data.</p></Section></main>; }
