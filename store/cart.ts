"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProductById } from "@/lib/data/products";

export type CartLine = { productId: string; variantKey: string; qty: number };
type State = {
  lines: CartLine[];
  add: (productId: string, variantKey?: string, qty?: number) => void;
  setQty: (productId: string, variantKey: string, qty: number) => void;
  remove: (productId: string, variantKey: string) => void;
  clear: () => void;
};
const clamp = (productId: string, qty: number) => Math.max(1, Math.min(qty, getProductById(productId)?.stock ?? qty));

export const useCart = create<State>()(
  persist(
    (set) => ({
      lines: [],
      add: (productId, variantKey = "", qty = 1) =>
        set((s) => {
          const f = s.lines.find((l) => l.productId === productId && l.variantKey === variantKey);
          if (f) return { lines: s.lines.map((l) => (l === f ? { ...l, qty: clamp(productId, l.qty + qty) } : l)) };
          return { lines: [...s.lines, { productId, variantKey, qty: clamp(productId, qty) }] };
        }),
      setQty: (productId, variantKey, qty) =>
        set((s) => ({ lines: s.lines.map((l) => (l.productId === productId && l.variantKey === variantKey ? { ...l, qty: clamp(productId, qty) } : l)) })),
      remove: (productId, variantKey) => set((s) => ({ lines: s.lines.filter((l) => !(l.productId === productId && l.variantKey === variantKey)) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "carters-cart", version: 1 },
  ),
);

/** Prices are derived from product data at render time; never persisted. */
export function cartTotals(lines: CartLine[]) {
  let count = 0, subtotal = 0;
  for (const l of lines) { const p = getProductById(l.productId); if (!p) continue; count += l.qty; subtotal += p.price * l.qty; }
  return { count, subtotal };
}
