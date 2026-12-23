import { useState } from "react";
import { enquiryId, lines } from "@/lib/whatsapp";
import { WA } from "@/data/site";
export type Field = [label: string, type: string, optional?: boolean];
export function Form({ fields, head, extra = [], tail = [], cta }: { fields: Field[]; head: string[]; extra?: [string, string][]; tail?: string[]; cta: string }) {
  const [v, setV] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  return (
    <form className="grid gap-3 text-[#10201B]" onSubmit={(e) => {
      e.preventDefault();
      if (v["Departure"] && v["Departure"] <= (v["Arrival"] ?? "")) return setMsg("Departure must be after arrival.");
      const text = lines(head, [["Enquiry ID", enquiryId(new Date().toLocaleDateString("en-CA"))], ...fields.map(([k]) => [k, v[k] ?? ""] as [string, string]), ...extra], tail);
      setMsg(text); window.open(`${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }}>
      {fields.map(([k, type, optional]) => (
        <label key={k} className="text-sm font-semibold">{k}{optional && " (optional)"}
          <input type={type} required={!optional} min={type === "date" ? new Date().toLocaleDateString("en-CA") : k === "Adults" ? 1 : type === "number" ? 0 : undefined} value={v[k] ?? ""} onChange={(e) => setV({ ...v, [k]: e.target.value })} className="mt-1 block min-h-11 w-full rounded-xl border border-black/20 bg-white px-3 text-base" />
        </label>
      ))}
      <button className="min-h-11 rounded-full bg-[#065F46] px-5 font-bold text-white">{cta}</button>
      {msg && <div role="status" className="text-sm"><p className="whitespace-pre-line">{msg}</p><button type="button" className="min-h-11 underline" onClick={() => void navigator.clipboard.writeText(msg)}>Copy message</button></div>}
    </form>
  );
}
