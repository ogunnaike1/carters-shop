"use client";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { SORTS } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/utils/formatPrice";

type Facets = { types: [string, number][]; rooms: [string, number][]; colours: { name: string; hex: string }[]; maxPrice: number };

/** Write filter state into the URL (single source of truth). Any filter change resets pagination. */
function useUrlState() {
  const router = useRouter(); const pathname = usePathname(); const sp = useSearchParams();
  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(sp.toString());
    Object.entries(patch).forEach(([k, v]) => (v == null || v === "" ? next.delete(k) : next.set(k, v)));
    next.delete("page");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  return { sp, set, clear: () => router.replace(pathname, { scroll: false }) };
}

const group = "border-b border-line py-6";
const h = "meta-label mb-4 text-muted";

function PriceFilter({ lo, hi, maxPrice, set }: { lo?: string; hi?: string; maxPrice: number; set: (p: Record<string, string | null>) => void }) {
  const [min, setMin] = useState(lo ? String(Number(lo) / 100) : "");
  const [max, setMax] = useState(hi ? String(Number(hi) / 100) : "");
  const apply = () => set({ price: min || max ? `${min ? Math.round(Number(min) * 100) : ""}-${max ? Math.round(Number(max) * 100) : ""}` : null });
  return (
    <div className={group}>
      <p className={h}>Price</p>
      <div className="flex items-center gap-3">
        <label className="flex-1"><span className="sr-only">Minimum price</span><input inputMode="numeric" placeholder="Min" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} onBlur={apply} onKeyDown={(e) => e.key === "Enter" && apply()} className="h-11 w-full border border-line bg-white px-3 text-sm" /></label>
        <span aria-hidden className="text-muted">–</span>
        <label className="flex-1"><span className="sr-only">Maximum price</span><input inputMode="numeric" placeholder={String(Math.round(maxPrice / 100))} value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} onBlur={apply} onKeyDown={(e) => e.key === "Enter" && apply()} className="h-11 w-full border border-line bg-white px-3 text-sm" /></label>
      </div>
      <p className="meta mt-2 text-muted">Up to {formatPrice(maxPrice)}</p>
    </div>
  );
}

function Filters({ facets }: { facets: Facets }) {
  const { sp, set } = useUrlState();
  const type = sp.get("type"), room = sp.get("room"), colour = sp.get("colour");
  const [lo, hi] = (sp.get("price") ?? "").split("-");
  const opt = (active: boolean) => `flex min-h-9 w-full items-center justify-between text-left text-[15px] transition-opacity hover:opacity-65 ${active ? "font-medium text-burgundy" : ""}`;
  return (
    <div>
      <div className={group}><p className={h}>Category</p><ul>{facets.types.map(([t, n]) => <li key={t}><button type="button" aria-pressed={type === t} onClick={() => set({ type: type === t ? null : t })} className={opt(type === t)}>{t}<span className="meta text-muted">{n}</span></button></li>)}</ul></div>
      <div className={group}><p className={h}>Room</p><ul>{facets.rooms.map(([r, n]) => <li key={r}><button type="button" aria-pressed={room === r} onClick={() => set({ room: room === r ? null : r })} className={opt(room === r)}>{r}<span className="meta text-muted">{n}</span></button></li>)}</ul></div>
      <PriceFilter key={`${lo}-${hi}`} lo={lo} hi={hi} maxPrice={facets.maxPrice} set={set} />
      <div className={group}>
        <p className={h}>Colour</p>
        <ul className="flex flex-wrap gap-2.5">{facets.colours.map((c) => (
          <li key={c.name}><button type="button" title={c.name} aria-label={c.name} aria-pressed={colour === c.name} onClick={() => set({ colour: colour === c.name ? null : c.name })}
            className={`flex h-11 w-11 items-center justify-center rounded-full ring-1 transition ${colour === c.name ? "ring-2 ring-bucktrout" : "ring-transparent hover:ring-seaside"}`}><span className="h-7 w-7 rounded-full ring-1 ring-tile/50" style={{ background: c.hex }} /></button></li>
        ))}</ul>
      </div>
      <div className="py-6">
        <p className={h}>Availability</p>
        <label className="flex min-h-9 cursor-pointer items-center gap-3 text-[15px]"><input type="checkbox" checked={sp.get("stock") === "all"} onChange={(e) => set({ stock: e.target.checked ? "all" : null })} className="h-4 w-4 accent-[#66151C]" />Include out of stock</label>
      </div>
    </div>
  );
}

export function FilterPanel({ facets }: { facets: Facets }) {
  return <div className="sticky top-24 hidden lg:block"><Filters facets={facets} /></div>;
}

export function MobileFilters({ facets, count }: { facets: Facets; count: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", key);
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", key); };
  }, [open]);
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setOpen(true)} className="flex h-12 items-center gap-2 border border-bucktrout px-5 text-[15px]"><SlidersHorizontal strokeWidth={1.4} className="h-4 w-4" />Filters</button>
      <AnimatePresence>
        {open && (
          <>
            <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[60] bg-bucktrout/40" />
            <motion.div ref={ref} role="dialog" aria-modal="true" aria-label="Filters" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} data-lenis-prevent
              className="fixed inset-x-0 bottom-0 z-[61] flex max-h-[88dvh] flex-col bg-pearl">
              <div className="flex items-center justify-between border-b border-line px-5 py-4"><h2 className="font-display text-3xl">Filters</h2><button aria-label="Close filters" onClick={() => setOpen(false)} className="-mr-2 flex h-11 w-11 items-center justify-center"><X strokeWidth={1.4} className="h-6 w-6" /></button></div>
              <div className="flex-1 overflow-y-auto px-5"><Filters facets={facets} /></div>
              <div className="border-t border-line p-5"><button onClick={() => setOpen(false)} className="h-12 w-full bg-burgundy text-[15px] font-medium text-white">Show {count} {count === 1 ? "product" : "products"}</button></div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SortSelect() {
  const { sp, set } = useUrlState();
  return (
    <label className="flex items-center gap-3 text-sm"><span className="meta text-muted">Sort</span>
      <select value={sp.get("sort") ?? "newest"} onChange={(e) => set({ sort: e.target.value === "newest" ? null : e.target.value })} className="h-12 border border-line bg-white px-3 text-[15px]">
        {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
    </label>
  );
}

export function ActiveFilters({ children }: { children?: ReactNode }) {
  const { sp, set, clear } = useUrlState();
  const chips: { label: string; patch: Record<string, string | null> }[] = [];
  const v = (k: string) => sp.get(k);
  if (v("q")) chips.push({ label: `“${v("q")}”`, patch: { q: null } });
  if (v("type")) chips.push({ label: v("type")!, patch: { type: null } });
  if (v("room")) chips.push({ label: v("room")!, patch: { room: null } });
  if (v("colour")) chips.push({ label: v("colour")!, patch: { colour: null } });
  if (v("price")) { const [a, b] = v("price")!.split("-"); chips.push({ label: `${a ? formatPrice(+a) : "Any"} – ${b ? formatPrice(+b) : "Any"}`, patch: { price: null } }); }
  if (v("stock") === "all") chips.push({ label: "Including out of stock", patch: { stock: null } });
  if (!chips.length) return <>{children}</>;
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((c) => <button key={c.label} onClick={() => set(c.patch)} className="meta flex min-h-9 items-center gap-2 border border-bucktrout px-3 text-[13px] hover:bg-bucktrout hover:text-pearl">{c.label}<X strokeWidth={1.5} className="h-3.5 w-3.5" aria-label="Remove filter" /></button>)}
      <button onClick={clear} className="link-draw ml-2 text-sm">Clear all</button>
    </div>
  );
}
