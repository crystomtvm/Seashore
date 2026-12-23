import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { PHOTOS } from "@/data/gallery";
import { useResortStore } from "@/lib/resort-store";
import { Link } from "@tanstack/react-router";
import { Days, Faq, Menu, Experiences, Gallery, Section, RoomTour } from "@/components/site/sections";
import { INSTA } from "@/data/site";
import { routeMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => routeMeta("Seashore Beach Resort, Agatti Island", "Meal-included beachfront stay on Agatti Island, Lakshadweep. Seasonal tariff on WhatsApp.", "/"),
  component: Home,
});

const find = (k: string) => PHOTOS.find((p) => p.src.includes(k))!;
const btn = "min-h-11 rounded-full bg-[#D97706] px-6 py-3 font-bold text-[#06231E]";

function Home() {
  const open = () => useResortStore.getState().setDrawer(true);
  const reduced = useReducedMotion();
  const hero = find("private-beach"), stay = find("outdoor-seating");
  return (
    <main className="overflow-x-clip bg-[#FAF6EE] text-[#10201B]">
      <section id="home-hero" data-section="home-hero" className="relative overflow-hidden flex min-h-svh items-end bg-[#06231E] text-white">
        <motion.img initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.2 }} src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-[#06231E]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06231E] via-[#06231E]/70 to-transparent" />
        <motion.div initial={reduced ? false : { y: 32 }} animate={{ y: 0 }} className="relative max-w-3xl px-6 pt-32 pb-24">
          <p className="tracking-[0.2em]">FIND YOUR ISLAND.</p>
          <h1 className="font-display text-[clamp(3.2rem,11vw,9.5rem)] uppercase leading-[0.92]">Wake up to the <span className="text-[#D97706]">lagoon.</span></h1>
          <p className="mt-4 text-lg">Beachfront cottage. All meals included. Slow island days in Agatti, Lakshadweep.</p>
          <p lang="ml" className="mt-2">കടലിനോട് ചേർന്ന്, സമ്മർദ്ദങ്ങളിൽ നിന്നകലെ</p>
          <div className="mt-6 flex flex-wrap gap-3"><button onClick={open} className={btn}>Check Availability</button><a href="#home-package" className="min-h-11 rounded-full border px-6 py-3">View 3N/4D Package</a></div>
        </motion.div>
      </section>
      <p data-section="home-trust" className="bg-[#065F46] p-4 text-center text-white">All Meals Included • Permit Assistance • Airport Transfer in Package</p>
      <div aria-hidden className="overflow-hidden bg-[#06231E] py-4 text-white"><motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, ease: "linear", repeat: Infinity }} className="flex w-max whitespace-nowrap font-display text-2xl uppercase">{[0, 1].map((i) => <span key={i} className="pr-6">Agatti Island • Lagoon Days • Kalpitty • Snorkelling • All Meals Included • Permit Assistance •</span>)}</motion.div></div>
      <Section id="home-explore" title="Four ways into island time."><div className="flex snap-x gap-4 overflow-x-auto">{([["/stay","Stay"],["/dining","Dining"],["/experiences","Kalpitty"],["/experiences","Watersports"]] as const).map(([to,t],i)=><Link key={t} to={to} className="min-w-[75%] snap-start rounded-[28px] bg-[#F3EAD8] p-8 font-display text-3xl uppercase md:min-w-0 md:flex-1">0{i+1} {t}</Link>)}</div></Section>
      <Section id="home-stay" title="Stay close to the sea."><p className="mb-6 max-w-2xl">Stays are meal-included packages: breakfast, lunch and dinner are part of the island plan. Rooms shown include air-conditioning, attached bathroom and in-room amenities. Amenities may vary by room, please confirm your room type on WhatsApp.</p><img src={stay.src} alt={stay.alt} width={stay.width} height={stay.height} loading="lazy" className="h-auto w-full rounded-[32px]" /><div className="mt-8"><RoomTour /></div></Section>
      <Section dark id="home-package" title="Four days. One slow island rhythm."><Days /><p className="mt-4">Permit approval is not guaranteed. Airfare not included.</p><button onClick={open} className={`${btn} mt-6`}>Request Seasonal Quote</button></Section>
      <Section id="home-dining" title="Island meals, served slow."><Menu /></Section>
      <Section id="home-experiences" title="Choose your lagoon days."><Experiences /></Section>
      <Section id="home-gallery" title="Agatti in frames."><Gallery limit={8} /></Section>
      <Section id="home-instagram" title="From the island feed."><a href={INSTA} className="underline">View @seashorebeach_resort on Instagram</a><p className="mt-3">Guest reviews will be linked here after the verified listing is confirmed.</p></Section>
      <Section id="home-faq" title="Good to know."><Faq count={5} /></Section>
      <Section dark id="home-final-cta" title="Your island days are waiting."><button onClick={open} className={btn}>Check Availability</button></Section>
    </main>
  );
}
