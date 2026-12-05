"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const rooms = ["Living Room", "Bedroom", "Dining & Kitchen", "Lighting", "Wall & Art"];
const types = ["Vases", "Mirrors", "Table Lamps", "Trays", "Decorative Bowls", "Planters", "Sculptures", "Rugs", "Throw Pillows", "Tableware", "Blankets & Throws", "Clocks"];
const featured = [
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "Best Sellers", href: "/shop?sort=popularity" },
  { label: "Under $100", href: "/shop?price=0-10000" },
  { label: "All products", href: "/shop" },
];
const collections = [
  { name: "The Quiet Living Collection", href: "/collections/quiet-living", tone: "#6E5A50" },
  { name: "Objects of Interest", href: "/collections/objects-of-interest", tone: "#3A2420" },
  { name: "The Soft Living Edit", href: "/collections/soft-living", tone: "#7B4F3F" },
  { name: "Everyday Elegance", href: "/collections/everyday-elegance", tone: "#66151C" },
];
const h = "meta-label mb-5 text-muted";
const link = "transition-opacity hover:opacity-60";

export function MegaMenu({ kind, onClose }: { kind: "shop" | "collections"; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      role="region" aria-label={kind === "shop" ? "Shop menu" : "Collections menu"} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) onClose(); }}
      className="absolute inset-x-0 top-full z-10 hidden border-t border-line bg-pearl text-bucktrout lg:block">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 px-16 pb-14 pt-12">
        {kind === "shop" ? (
          <>
            <div className="col-span-2"><p className={h}>By room</p><ul className="flex flex-col gap-3 text-base">{rooms.map((r) => <li key={r}><Link className={link} href={`/shop?room=${encodeURIComponent(r)}`}>{r}</Link></li>)}</ul></div>
            <div className="col-span-3"><p className={h}>By type</p><ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-base">{types.map((t) => <li key={t}><Link className={link} href={`/shop?type=${encodeURIComponent(t)}`}>{t}</Link></li>)}</ul></div>
            <div className="col-span-2"><p className={h}>Featured</p><ul className="flex flex-col gap-3 text-base">{featured.map((f) => <li key={f.label}><Link className={link} href={f.href}>{f.label}</Link></li>)}</ul></div>
            <Link href="/collections/soft-living" className="relative col-span-5 flex h-[260px] items-end overflow-hidden bg-[#7B4F3F] p-6 text-pearl">
              <div className="absolute inset-y-0 right-0 w-[38%] bg-pearl/[0.12]" />
              <div className="relative"><p className="meta-label mb-2 text-[11px]">The Soft Living Edit</p><p className="font-display text-[34px] leading-[1.05]">Linen, wool and quiet layers</p></div>
            </Link>
          </>
        ) : (
          collections.map((c) => (
            <Link key={c.href} href={c.href} className="relative col-span-3 flex h-[260px] items-end overflow-hidden p-6 text-pearl" style={{ background: c.tone }}>
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-bucktrout/25" />
              <p className="relative font-display text-[28px] leading-[1.05]">{c.name}</p>
            </Link>
          ))
        )}
      </div>
    </motion.div>
  );
}
