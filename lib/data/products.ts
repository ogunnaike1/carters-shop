// Provider switch: seed data now; Supabase when configured (Phase 4).
import { products } from "@/data/seed/products";
import type { Product } from "@/data/types";

export function getAllProducts(): Product[] { return products; }
export function getProductById(id: string) { return products.find((x) => x.id === id); }
export function getProductBySlug(slug: string) { return products.find((x) => x.slug === slug); }
export function getProductsByIds(ids: readonly string[]) { return ids.map(getProductById).filter((x): x is Product => !!x); }
