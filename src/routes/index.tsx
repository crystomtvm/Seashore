import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/site/Home";
import { routeMeta } from "@/lib/seo";

const TITLE = "Seashore Beach Resort — Beachfront Stays on Agatti Island, Lakshadweep";
const DESC = "Beachfront AC cottage and 4-day island package enquiries on Airport Road, Agatti. Confirm Seasonal Tariff, travel arrangements and availability on WhatsApp.";
const JSONLD = { "@context": "https://schema.org", "@type": "LodgingBusiness", name: "Seashore Beach Resort", slogan: "Steps from the sea, miles from stress.",
  address: { "@type": "PostalAddress", streetAddress: "Airport Road, Agatti Island", addressLocality: "Agatti Island", addressRegion: "Lakshadweep", postalCode: "682553", addressCountry: "IN" },
  telephone: "+91-83685-40965",
  sameAs: ["https://www.instagram.com/seashorebeach_resort/"] };

export const Route = createFileRoute("/")({
  head: () => ({
    ...routeMeta(TITLE, DESC, "/"),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSONLD) }],
  }),
  component: Home,
});

