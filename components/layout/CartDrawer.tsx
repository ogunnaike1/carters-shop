"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import { site } from "@/config/site";
import { useCart, cartTotals } from "@/store/cart";
import { useUI } from "@/store/ui";
import { useHydrated } from "@/store/useHydrated";
import { getProductById } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils/formatPrice";
import { ProductArt } from "@/components/product/ProductArt";

const ease = [0.22, 1, 0.36, 1] as const;

export function CartDrawer() {
  const { drawerOpen, closeDrawer } = useUI();
  const hydrated = useHydrated();
  const { lines, setQty, remove } = useCart();
  const ref = useRef<HTMLElement>(null);
  const { count, subtotal } = cartTotals(hydrated ? lines : []);
  const left = site.shipping.freeOver - subtotal;
  const pct = Math.min(100, (subtotal / site.shipping.freeOver) * 100);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    const root = ref.current;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => root?.querySelector<HTMLElement>("button")?.focus(), 50);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
      if (e.key !== "Tab" || !root) return;
      const f = Array.from(root.querySelectorAll<HTMLElement>("a,button")).filter((x) => !x.hasAttribute("disabled"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", key);
    return () => { clearTimeout(t); document.body.style.overflow = ""; document.removeEventListener("keydown", key); prev?.focus?.(); };
  }, [drawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div key="bg" aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} onClick={closeDrawer} className="fixed inset-0 z-[60] bg-bucktrout/40" />
          <motion.aside key="panel" ref={ref} role="dialog" aria-modal="true" aria-label="Shopping bag" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.45, ease }}
            className="fixed right-0 top-0 z-[61] flex h-dvh w-full flex-col bg-white shadow-[-12px_0_40px_rgba(24,13,9,0.12)] sm:w-[440px]" data-lenis-prevent>
            <div className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-8 sm:py-7">
              <h2 className="font-display text-[32px] leading-none">Your bag <span className="meta text-[13px] text-muted">({count})</span></h2>
              <button aria-label="Close bag" onClick={closeDrawer} className="-mr-2 flex h-11 w-11 items-center justify-center"><X strokeWidth={1.4} className="h-[22px] w-[22px]" /></button>
            </div>
            <div className="flex-1 overflow-auto px-6 py-2 sm:px-8" aria-live="polite">
              {(!hydrated || lines.length === 0) && <p className="py-10 text-[15px] text-muted">Your bag is empty.</p>}
              {hydrated && lines.map((l) => {
                const p = getProductById(l.productId); if (!p) return null;
                return (
                  <div key={l.productId + l.variantKey} className="flex gap-[18px] border-b border-line py-[22px]">
                    <div className="relative h-[104px] w-[84px] shrink-0 bg-card"><ProductArt art={p.art} /></div>
                    <div className="flex-1">
                      <p className="meta mb-1 text-muted">{p.type}</p>
                      <p className="mb-1 text-[15px] font-medium"><Link href={`/products/${p.slug}`} onClick={closeDrawer}>{p.name}</Link></p>
                      {l.variantKey && <p className="meta mb-2 text-muted">{l.variantKey}</p>}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center border border-line">
                          <button aria-label={`Decrease quantity of ${p.name}`} disabled={l.qty <= 1} onClick={() => setQty(l.productId, l.variantKey, l.qty - 1)} className="flex h-9 w-9 items-center justify-center disabled:opacity-40"><Minus className="h-3.5 w-3.5" strokeWidth={1.5} /></button>
                          <span className="meta w-7 text-center text-[13px]" aria-label={`Quantity ${l.qty}`}>{l.qty}</span>
                          <button aria-label={`Increase quantity of ${p.name}`} disabled={l.qty >= p.stock} onClick={() => setQty(l.productId, l.variantKey, l.qty + 1)} className="flex h-9 w-9 items-center justify-center disabled:opacity-40"><Plus className="h-3.5 w-3.5" strokeWidth={1.5} /></button>
                        </div>
                        <span className="meta text-sm">{formatPrice(p.price * l.qty)}</span>
                      </div>
                    </div>
                    <button aria-label={`Remove ${p.name}`} onClick={() => remove(l.productId, l.variantKey)} className="-mr-3 -mt-2.5 flex h-11 w-11 items-start justify-center self-start pt-2.5"><X strokeWidth={1.4} className="h-[18px] w-[18px] text-muted" /></button>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
              <p className="meta mb-3 text-muted">{subtotal === 0 ? `Free shipping on orders over ${formatPrice(site.shipping.freeOver)}` : left > 0 ? `You are ${formatPrice(left)} away from free shipping` : "Your order qualifies for free shipping"}</p>
              <div className="mb-5 h-px bg-line"><div className="h-px bg-burgundy transition-[width] duration-500" style={{ width: `${pct}%` }} /></div>
              <div className="mb-5 flex justify-between"><span className="text-[15px]">Subtotal</span><span className="meta text-base">{formatPrice(subtotal)}</span></div>
              <Link href="/checkout" onClick={closeDrawer} className="mb-3 flex h-[54px] items-center justify-center bg-burgundy text-[15px] font-medium text-white transition-colors hover:bg-burgundy-hover">Checkout</Link>
              <Link href="/cart" onClick={closeDrawer} className="flex h-[54px] items-center justify-center border border-bucktrout text-[15px] transition-colors hover:bg-burgundy hover:text-white">View bag</Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
