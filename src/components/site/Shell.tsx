import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { useResortStore } from "@/lib/resort-store";
import { ADDRESS, INSTA, MAIL, MAP, NAV, PHONE, TEL, WA } from "@/data/site";
import { Form } from "./Form";

export function Shell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const on = () => setScrolled(window.scrollY > 120); on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on); }, []);
  const { drawerOpen, setDrawer, selected, toggle } = useResortStore();
  const [pack, setPack] = useState("3N/4D Meal-Included Package");
  useEffect(() => { void useResortStore.persist.rehydrate(); }, []);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setDrawer(false); setMenu(false); } };
    window.addEventListener("keydown", esc);
    document.body.style.overflow = drawerOpen || menu ? "hidden" : "";
    return () => window.removeEventListener("keydown", esc);
  }, [drawerOpen, menu, setDrawer]);
  const link = "flex min-h-11 items-center";
  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-[#FAF6EE] pb-20 text-[#10201B] md:pb-0">
      <motion.header initial={{ y: -80 }} animate={{ y: 0 }} className={`fixed z-40 flex items-center justify-between gap-2 border border-white/40 px-4 py-1 backdrop-blur transition-all duration-500 ${scrolled ? "inset-x-3 top-3 mx-auto max-w-5xl rounded-full bg-[#FFFDF8]/85 shadow-xl" : "inset-x-0 top-0 bg-[#FFFDF8]/95"}`}>
        <Link to="/" className={link}><img src="/images/brand/seashore-logo.png" alt="Seashore Beach Resort logo" width={56} height={48} className="h-12 w-auto" /></Link>
        <nav className="hidden gap-4 lg:flex">{NAV.map(([to, t]) => <Link key={to} to={to} className={link}>{t}</Link>)}</nav>
        <div className="flex gap-2"><button onClick={() => setDrawer(true)} className="min-h-11 rounded-full bg-[#D97706] px-4 text-sm font-bold">Check Availability</button><button aria-expanded={menu} onClick={() => setMenu(true)} className="min-h-11 px-2 lg:hidden">Menu</button></div>
      </motion.header>
      {menu && <div role="dialog" aria-label="Menu" className="fixed inset-0 z-50 overflow-y-auto bg-[#06231E] p-8 text-white"><button autoFocus className={link} onClick={() => setMenu(false)}>Close</button>{NAV.map(([to, t]) => <Link key={to} to={to} onClick={() => setMenu(false)} className="block py-3 font-display text-4xl uppercase">{t}</Link>)}<a href={TEL} className={link}>Call {PHONE}</a><a href={WA} className={link}>WhatsApp</a></div>}
      {children}
      <footer className="bg-[#06231E] px-6 py-14 text-white">
        <img src="/images/brand/seashore-logo.png" alt="Seashore Beach Resort logo" width={140} height={120} className="mb-6 w-36 rounded-3xl bg-[#FFFDF8] p-3" />
        <p className="font-display text-[14vw] uppercase leading-none opacity-20">Seashore</p>
        <p>Beachfront cottage and resort-style homestay in Agatti Island, Lakshadweep. Meal-included island stays with permit assistance.</p>
        <p className="mt-3">{ADDRESS}</p>
        <div className="mt-3 flex flex-wrap gap-x-5"><a className={link} href={TEL}>{PHONE}</a><a className={link} href={`mailto:${MAIL}`}>{MAIL}</a><a className={link} href={INSTA}>Instagram</a><a className={link} href={MAP}>Directions</a>
          {([["/travel-agents", "Travel Agents"], ["/privacy-policy", "Privacy"], ["/terms", "Terms"], ["/refund-policy", "Refund"]] as const).map(([to, t]) => <Link key={to} to={to} className={link}>{t}</Link>)}</div>
        <p className="mt-4 text-sm">Grievance Officer: Nisar Rahman P, {PHONE}, {MAIL}. Monday to Saturday, 9 AM to 6 PM IST.</p>
      </footer>
      {!drawerOpen && <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 bg-[#FFFDF8] pb-[env(safe-area-inset-bottom)] text-center text-sm font-bold shadow-lg md:hidden"><a href={TEL} className="py-4">Call</a><a href={WA} className="py-4">WhatsApp</a><button onClick={() => setDrawer(true)} className="bg-[#D97706]">Availability</button></div>}
      <AnimatePresence>{drawerOpen && <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.35 }} role="dialog" aria-modal="true" aria-label="Plan your island stay" className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto bg-[#FFFDF8] p-6 shadow-2xl">
        <button autoFocus className={link} onClick={() => setDrawer(false)}>Close</button>
        <h2 className="font-display text-3xl uppercase">Plan your island stay</h2>
        <p className="my-2 text-sm">Seasonal tariff and availability will be confirmed on WhatsApp. This enquiry is not a confirmed booking.</p>
        <label className="text-sm font-semibold">Package<select value={pack} onChange={(e) => setPack(e.target.value)} className="my-2 block min-h-11 w-full rounded-xl border px-3"><option>3N/4D Meal-Included Package</option><option>Custom Meal-Included Stay</option></select></label>
        {selected.map((s) => <button key={s} onClick={() => toggle(s)} className="mr-2 mb-2 min-h-11 rounded-full border px-3 text-sm">Remove {s}</button>)}
        <Form fields={[["Name", "text", true], ["Arrival", "date"], ["Departure", "date"], ["Adults", "number"], ["Children", "number"], ["Child ages", "text", true]]} head={["Hi Seashore Beach Resort,", "I would like to enquire about a meal-included stay in Agatti Island."]} extra={[["Package", pack], ["Interested Activities", selected.join(", ") || "None selected"]]} tail={["Please share availability, seasonal tariff and permit guidance."]} cta="Send Enquiry on WhatsApp" />
      </motion.div>}</AnimatePresence>
    </div>
    </MotionConfig>
  );
}
