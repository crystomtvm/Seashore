import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PHOTOS } from "@/data/gallery";
import { DAYS, EXPERIENCES, FAQ, MENU, SPRITE } from "@/data/site";
import { useResortStore } from "@/lib/resort-store";

export const Section = ({ id, title, dark, children, top }: { id: string; title: string; dark?: boolean; top?: boolean; children?: ReactNode }) => {
  const H = top ? "h1" : "h2";
  return <section id={id} data-section={id} className={`px-6 ${top ? "pt-32 pb-16" : "py-16"} ${dark ? "bg-[#06231E] text-white" : ""}`}><motion.div initial={{ y: 40 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 0.6, ease: "easeOut" }}><H className="mb-8 max-w-4xl font-display text-[clamp(2.4rem,6vw,5rem)] uppercase leading-none">{title}</H>{children}</motion.div></section>;
};
const card = "rounded-[28px] border border-black/10 bg-[#FFFDF8] p-6 text-[#10201B]";
export const Days = () => <ol className="grid gap-4 md:grid-cols-4">{DAYS.map(([t, d], i) => <li key={t} className={card}><b>Day {i + 1}: {t}</b><p className="mt-2">{d}</p></li>)}</ol>;
export const Faq = ({ count = FAQ.length }) => <div className="max-w-3xl">{FAQ.slice(0, count).map(([q, a]) => <details key={q} className="border-b border-black/10 py-3"><summary className="min-h-11 cursor-pointer font-semibold">{q}</summary><p>{a}</p></details>)}</div>;
export function Menu() {
  const [tab, setTab] = useState("Breakfast");
  return <><div className="mb-6 flex gap-2">{Object.keys(MENU).map((k) => <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)} className={`min-h-11 rounded-full border px-5 ${tab === k ? "bg-[#065F46] text-white" : ""}`}>{k}</button>)}</div><AnimatePresence mode="wait"><motion.ul key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-2 gap-3 md:grid-cols-4">{MENU[tab]!.map((d) => { const at = SPRITE[d]; return <motion.li key={d} whileHover={{ y: -6 }} className={`${card} !p-4 text-center font-semibold`}>{at && <div aria-hidden className="mb-2 aspect-square bg-[url('/images/dining/food-sprite.webp')] bg-[length:400%_400%]" style={{ backgroundPosition: `${at[0] * 33.333}% ${at[1] * 33.333}%` }} />}{d}</motion.li>; })}</motion.ul></AnimatePresence><p className="mt-4">Menu rotates daily. Dish images are illustrative.</p></>;
}
export function Experiences() {
  const { selected, toggle, setDrawer } = useResortStore();
  return <><div className="grid gap-4 md:grid-cols-3">{EXPERIENCES.map(([t, n]) => <motion.article key={t} whileHover={{ y: -6 }} className={card}><h3 className="font-display text-2xl uppercase">{t}</h3><p className="my-3">{n}</p><button aria-pressed={selected.includes(t!)} onClick={() => toggle(t!)} className={`min-h-11 rounded-full border px-4 ${selected.includes(t!) ? "bg-[#065F46] text-white" : ""}`}>{selected.includes(t!) ? "✓ Added to Enquiry" : "Add to Enquiry"}</button></motion.article>)}</div>{selected.length > 0 && <button onClick={() => setDrawer(true)} className="sticky bottom-20 mt-6 min-h-11 rounded-full bg-[#D97706] px-6 font-bold text-[#10201B]">{selected.length} selected: Continue Enquiry</button>}</>;
}
export function Gallery({ filters = false, limit = 99 }) {
  const [cat, setCat] = useState("All");
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const list = PHOTOS.filter((p) => cat === "All" || p.category === cat).slice(0, limit);
  const step = (n: number) => setAt((i) => (i + n + list.length) % list.length);
  const btn = "min-h-11 min-w-11 rounded-full border px-5";
  return <>{filters && <div className="mb-6 flex flex-wrap gap-2">{["All", "Island", "Stay", "Dining"].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`${btn} aria-pressed:bg-[#065F46] aria-pressed:text-white`}>{c}</button>)}</div>}
    <div className="columns-2 gap-3 md:columns-4">{list.map((p, i) => <motion.button key={p.src} whileHover={{ scale: 1.03 }} onClick={() => { setAt(i); box.current?.showModal(); }} className="mb-3 block w-full overflow-hidden rounded-2xl"><img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" className="h-auto w-full" /></motion.button>)}</div>
    <dialog ref={box} aria-label="Photo viewer" onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }} className="m-auto w-[95vw] max-w-5xl rounded-3xl bg-[#06231E] p-4 text-white backdrop:bg-black/80">
      {list[at] && <img src={list[at].src} alt={list[at].alt} className="max-h-[75svh] w-full object-contain" />}
      <div className="mt-3 flex justify-between"><button className={btn} onClick={() => step(-1)}>Prev</button><button className={btn} onClick={() => box.current?.close()}>Close</button><button className={btn} onClick={() => step(1)}>Next</button></div>
    </dialog></>;
}
export function RoomTour() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    const io = new IntersectionObserver(([e]) => { if (!e?.isIntersecting) v.pause(); });
    io.observe(v); return () => io.disconnect();
  }, []);
  return <video ref={ref} controls muted playsInline preload="metadata" poster="/videos/room-tour-poster.jpg" aria-label="Room and beach tour video" className="mx-auto aspect-[9/16] w-full max-w-[360px] rounded-[32px] shadow-2xl"><source src="/videos/seashore-beach-resort-agatti-ac-room-tour.mp4" type="video/mp4" /></video>;
}
