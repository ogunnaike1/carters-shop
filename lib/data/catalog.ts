import Fuse from "fuse.js";
import type { Product } from "@/data/types";
import { getAllProducts } from "./products";

export const PAGE_SIZE = 12;
export const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "popularity", label: "Popularity" },
] as const;
export type SortValue = (typeof SORTS)[number]["value"];

export type ShopQuery = { type?: string; room?: string; colour?: string; min?: number; max?: number; all?: boolean; sort: SortValue; q?: string; page: number };
type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

/** Parse URL search params. Price is `price=min-max` in minor units; `stock=all` includes out-of-stock. */
export function parseShopQuery(sp: SP): ShopQuery {
  const [min, max] = (one(sp.price) ?? "").split("-").map((n) => (n === "" || Number.isNaN(Number(n)) ? undefined : Number(n)));
  const sort = SORTS.find((s) => s.value === one(sp.sort))?.value ?? "newest";
  return { type: one(sp.type), room: one(sp.room), colour: one(sp.colour), min, max, all: one(sp.stock) === "all", sort, q: one(sp.q)?.trim() || undefined, page: Math.max(1, Number(one(sp.page)) || 1) };
}

export function queryProducts(q: ShopQuery, pool: Product[] = getAllProducts()) {
  let list = pool;
  if (q.q) list = new Fuse(list, { keys: [{ name: "name", weight: 3 }, "type", "rooms", "shortDescription", "description", "colours.name"], threshold: 0.35, ignoreLocation: true }).search(q.q).map((r) => r.item);
  if (q.type) list = list.filter((p) => p.type === q.type);
  if (q.room) list = list.filter((p) => p.rooms.includes(q.room as never));
  if (q.colour) list = list.filter((p) => p.colours.some((c) => c.name.toLowerCase() === q.colour!.toLowerCase()));
  if (q.min != null) list = list.filter((p) => p.price >= q.min!);
  if (q.max != null) list = list.filter((p) => p.price <= q.max!);
  if (!q.all) list = list.filter((p) => p.stock > 0);
  if (!q.q || q.sort !== "newest") {
    const s = [...list];
    if (q.sort === "price-asc") s.sort((a, b) => a.price - b.price);
    else if (q.sort === "price-desc") s.sort((a, b) => b.price - a.price);
    else if (q.sort === "popularity") s.sort((a, b) => b.popularity - a.popularity);
    else s.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    list = s;
  }
  return { total: list.length, items: list.slice(0, q.page * PAGE_SIZE) };
}

export function getFacets(pool: Product[] = getAllProducts()) {
  const count = (arr: string[]) => Object.entries(arr.reduce<Record<string, number>>((m, k) => ((m[k] = (m[k] ?? 0) + 1), m), {})).sort(([a], [b]) => a.localeCompare(b));
  const colours = new Map<string, string>();
  pool.forEach((p) => p.colours.forEach((c) => colours.has(c.name) || colours.set(c.name, c.hex)));
  return {
    types: count(pool.map((p) => p.type)),
    rooms: count(pool.flatMap((p) => p.rooms)),
    colours: [...colours].map(([name, hex]) => ({ name, hex })).sort((a, b) => a.name.localeCompare(b.name)),
    maxPrice: Math.max(...pool.map((p) => p.price)),
  };
}
