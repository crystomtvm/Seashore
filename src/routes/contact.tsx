import { createFileRoute } from "@tanstack/react-router";
import { routeMeta } from "@/lib/seo";
import { Section } from "@/components/site/sections";
import { Link } from "@tanstack/react-router";
import { ADDRESS, INSTA, MAIL, MAP, PHONE, TEL, WA } from "@/data/site";
export const Route = createFileRoute("/contact")({ head: () => routeMeta("Contact | Seashore Beach Resort", "Call or WhatsApp the Seashore reservation manager.", "/contact"), component: Page });
function Page() { return <main><Section top id="contact-cards" title="Talk to the island team."><p>Reservation Manager: Mr. Nisarbinrahman</p>{[[TEL,`Call ${PHONE}`],[WA,"WhatsApp"],[`mailto:${MAIL}`,MAIL],[MAP,ADDRESS],[INSTA,"Instagram"]].map(([h,t])=><a key={h} href={h} className="block min-h-11 py-3 underline">{t}</a>)}<Link to="/travel-agents" className="block py-3 underline">Travel agents</Link></Section></main>; }
