"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Search, User, Heart } from "lucide-react";
import { useUI } from "@/store/ui";
import { collections as cols } from "@/data/seed/content";

const rooms = ["Living Room", "Bedroom", "Dining & Kitchen", "Lighting", "Wall & Art"];
const ease = [0.22, 1, 0.36, 1] as const;

export function MobileMenu() {
  const { menuOpen, closeMenu } = useUI();
  const pathname = usePathname();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const [acc, setAcc] = useState<string | null>(null);

  useEffect(() => { closeMenu(); }, [pathname, closeMenu]);
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    const root = ref.current;
    document.body.style.overflow = "hidden";
    root?.querySelector<HTMLElement>("button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
      if (e.key !== "Tab" || !root) return;
      const f = Array.from(root.querySelectorAll<HTMLElement>("a,button,input")).filter((x) => !x.hasAttribute("disabled"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", key); prev?.focus?.(); };
  }, [menuOpen, closeMenu]);

  const big = "block py-2.5 font-display text-[40px] leading-none";
  const item = (i: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0, transition: { delay: 0.12 + i * 0.05, duration: 0.5, ease } } });

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div ref={ref} role="dialog" aria-modal="true" aria-label="Menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-pearl text-bucktrout lg:hidden" data-lenis-prevent>
          <div className="flex h-[68px] shrink-0 items-center justify-between px-5">
            <span className="font-display text-[23px] font-medium tracking-[0.14em]">CARTER&apos;S SHOP</span>
            <button aria-label="Close menu" onClick={closeMenu} className="-mr-2.5 flex h-11 w-11 items-center justify-center"><X strokeWidth={1.35} className="h-6 w-6" /></button>
          </div>
          <div className="flex flex-1 flex-col px-5 pb-10 pt-4">
            <motion.form {...item(0)} onSubmit={(e) => { e.preventDefault(); const q = new FormData(e.currentTarget).get("q"); router.push(`/search?q=${encodeURIComponent(String(q ?? ""))}`); }} role="search" className="relative mb-6">
              <label htmlFor="m-search" className="sr-only">Search</label>
              <input id="m-search" name="q" type="search" placeholder="Search" className="h-12 w-full border border-line bg-white pl-11 pr-4 text-[15px]" />
              <Search strokeWidth={1.35} className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-muted" />
            </motion.form>
            <nav aria-label="Mobile">
              <motion.div {...item(1)}><Link href="/" className={big}>Home</Link></motion.div>
              {[{ key: "shop", label: "Shop", href: "/shop", links: [{ l: "All products", h: "/shop" }, ...rooms.map((r) => ({ l: r, h: `/shop?room=${encodeURIComponent(r)}` }))] },
                { key: "collections", label: "Collections", href: "/collections", links: cols.map((c) => ({ l: c.name, h: `/collections/${c.slug}` })) }].map((a, i) => (
                <motion.div key={a.key} {...item(2 + i)}>
                  <button aria-expanded={acc === a.key} onClick={() => setAcc(acc === a.key ? null : a.key)} className={`${big} flex w-full items-center justify-between text-left`}>
                    {a.label}<Plus strokeWidth={1.25} className={`h-6 w-6 transition-transform duration-300 ${acc === a.key ? "rotate-45" : ""}`} />
                  </button>
                  <div hidden={acc !== a.key} className="flex flex-col gap-1 pb-3 pl-1">
                    {a.links.map((x) => <Link key={x.h} href={x.h} className="flex min-h-11 items-center text-[17px] text-body">{x.l}</Link>)}
                  </div>
                </motion.div>
              ))}
              <motion.div {...item(4)}><Link href="/about" className={big}>About</Link></motion.div>
              <motion.div {...item(5)}><Link href="/journal" className={big}>Journal</Link></motion.div>
            </nav>
            <motion.div {...item(6)} className="mt-auto flex gap-8 border-t border-line pt-6 text-[15px]">
              <Link href="/account" className="flex min-h-11 items-center gap-2"><User strokeWidth={1.35} className="h-5 w-5" />Account</Link>
              <Link href="/wishlist" className="flex min-h-11 items-center gap-2"><Heart strokeWidth={1.35} className="h-5 w-5" />Wishlist</Link>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
