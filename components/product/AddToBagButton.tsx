"use client";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

export function AddToBagButton({ productId, variant = "" }: { productId: string; variant?: string }) {
  const add = useCart((s) => s.add);
  const open = useUI((s) => s.openDrawer);
  return (
    <button type="button" onClick={() => { add(productId, variant); open(); }}
      className="h-12 bg-burgundy px-7 text-sm font-medium text-white transition-colors hover:bg-burgundy-hover active:scale-[0.98]">Add to bag</button>
  );
}
