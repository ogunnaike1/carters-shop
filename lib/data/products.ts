// Provider switch: seed data now; Supabase when configured (Phase 4).
import { products as seed } from "@/data/seed/products";
import type { Product } from "@/data/types";
import { getImage } from "./images";

/** Attach verified photography from the manifest (slots product-<id>-1..3). Products without photos keep the placeholder art. */
const products: Product[] = seed.map((p) => ({
  ...p,
  images: [1, 2, 3].flatMap((n) => { const e = getImage(`product-${p.id}-${n}`); return e ? [{ src: e.src, alt: e.alt, width: e.width, height: e.height }] : []; }),
}));

export function getAllProducts(): Product[] { return products; }
export function getProductById(id: string) { return products.find((x) => x.id === id); }
export function getProductBySlug(slug: string) { return products.find((x) => x.slug === slug); }
export function getProductsByIds(ids: readonly string[]) { return ids.map(getProductById).filter((x): x is Product => !!x); }
