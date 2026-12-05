// Find candidates on Openverse (StockSnap CC0 + Flickr CC) for every slot, download thumbnails, and later apply picks.
//   npx tsx scripts/find-images.mts search <outDir> [slot…]
//   npx tsx scripts/find-images.mts apply <outDir> <picks.json>      picks: { "slot": index, … }
import { promises as fs } from "node:fs";
import path from "node:path";
import { slots, slotById } from "../data/image-slots.ts";
import { registerImage } from "./lib.mts";

const UA = "carters-shop-image-sourcing/1.0";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function get(url: string, tries = 5): Promise<Response> {
  for (let a = 0; a < tries; a++) {
    try { const r = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30000) }); if (r.status !== 429 && r.status < 500) return r; await sleep(5000 * (a + 1)); } catch { await sleep(3000 * (a + 1)); }
  }
  return new Response(null, { status: 599 });
}
const Q: Record<string, string> = {
  "hero-1": "minimal living room interior neutral", "hero-2": "console table vase styled interior", "hero-3": "table lamp interior warm", "hero-4": "bedroom linen bedding neutral",
  "room-living-room": "living room sofa interior", "room-bedroom": "bedroom interior", "room-dining-kitchen": "dining table ceramic tableware", "room-lighting": "table lamp",
  "room-decorative-objects": "vases shelf decor", "room-wall-art": "gallery wall framed art", banner: "shelf vases decor interior",
  "story-1": "potter hands clay", "story-2": "terracotta ceramic detail", "collection-quiet-living": "minimalist interior wood", "collection-objects-of-interest": "sculpture stone minimal",
  "collection-soft-living": "linen wool blanket texture", "collection-everyday-elegance": "ceramic tableware tray", "journal-style-your-living-room-with-decorative-objects": "sideboard decor vases",
  "journal-the-art-of-a-warm-and-inviting-home": "cozy bedroom warm", "journal-small-details-that-make-a-big-difference": "ceramic vase close up", "journal-choosing-the-right-lamp": "lamp interior evening",
  "journal-layering-textiles-without-overdoing-it": "blanket cushions sofa", "journal-setting-a-table-that-feels-like-an-occasion": "dinner table candles", "about-hero": "pottery studio interior", "about-craft": "pottery wheel hands",
  "product-sora-1": "ceramic vase", "product-nilo-1": "ceramic bowl", "product-tessa-1": "linen cushion", "product-oren-1": "arched mirror", "product-alba-1": "table lamp", "product-terra-1": "terracotta planter",
  "product-marlow-1": "wool blanket", "product-hearth-1": "serving bowl", "product-form3-1": "stone sculpture", "product-kiln-1": "wooden tray", "product-vela-1": "candle holder", "product-dune-1": "wool rug",
  "product-basket-1": "woven basket", "product-arc-1": "wall clock", "product-study-1": "framed art print", "product-ume-1": "espresso cup", "product-pebble-1": "polished stones", "product-lune-1": "round mirror",
  "product-fen-1": "glass vase", "product-brio-1": "ceramic lamp", "product-ash-1": "candle holder", "product-sable-1": "ceramic planter", "product-cove-1": "boucle cushion", "product-dusk-1": "abstract art print", "product-mesa-1": "stone tray",
};
const ratioOk = (o: string, w: number, h: number) => (o === "landscape" ? w / h >= 1.2 : o === "portrait" ? h / w >= 1.1 : w / h > 0.85 && w / h < 1.2);

/** Flickr photos usually exist at larger suffixes; verify with HEAD before trusting one. */
async function bestUrl(c: any): Promise<{ url: string; w: number }> {
  if (c.source !== "flickr" || !/_b\.jpg$/.test(c.url)) return { url: c.url, w: c.width };
  for (const [suf, w] of [["k", 2048], ["h", 1600]] as const) {
    const u = c.url.replace(/_b\.jpg$/, `_${suf}.jpg`);
    const r = await fetch(u, { method: "HEAD", headers: { "User-Agent": UA } }).catch(() => null);
    if (r?.ok && r.headers.get("content-type")?.startsWith("image/") && Number(r.headers.get("content-length")) > 30000) return { url: u, w };
  }
  return { url: c.url, w: Math.max(c.width, c.height) === c.height ? Math.round((c.width / c.height) * 1024) : 1024 };
}

const [cmd, out, ...rest] = process.argv.slice(2);
const file = path.join(out, "candidates.json");
const all: Record<string, any[]> = JSON.parse(await fs.readFile(file, "utf8").catch(() => "{}"));
if (cmd === "search") {
  const todo = rest.length ? rest : slots.map((s) => s.id).filter((id) => Q[id]);
  for (const id of todo) {
    if ((all[id]?.length ?? 0) >= 4) continue;
    const s = slotById(id)!;
    const r = await get(`https://api.openverse.org/v1/images/?${new URLSearchParams({ q: Q[id], source: "stocksnap,flickr", license_type: "commercial", extension: "jpg", page_size: "30", mature: "false" })}`);
    if (!r.ok) { console.error(id, r.status); await sleep(4000); continue; }
    const j: any = await r.json();
    const list: any[] = [];
    for (const c of j.results ?? []) {
      if (!ratioOk(s.orientation, c.width, c.height)) continue;
      const b = await bestUrl(c);
      if (b.w < s.minWidth) continue;
      list.push({ title: c.title, url: b.url, w: b.w, source: c.source, lic: `${c.license}${c.license_version ? " " + c.license_version : ""}`.toUpperCase(), by: c.creator ?? "Unknown", page: c.foreign_landing_url, thumb: c.thumbnail ?? c.url });
      if (list.length >= 8) break;
    }
    all[id] = list;
    await fs.mkdir(path.join(out, id), { recursive: true });
    for (const [n, c] of list.entries()) { const t = await get(c.url.includes("flickr") ? c.url.replace(/_[kh]\.jpg$/, "_b.jpg") : c.url); if (t.ok) await fs.writeFile(path.join(out, id, `${n}.jpg`), Buffer.from(await t.arrayBuffer())); }
    await fs.writeFile(file, JSON.stringify(all, null, 1));
    console.log(id, list.length);
    await sleep(3500);
  }
} else if (cmd === "apply") {
  const picks: Record<string, number> = JSON.parse(await fs.readFile(rest[0], "utf8"));
  for (const [id, n] of Object.entries(picks)) {
    const c = all[id]?.[n]; if (!c) { console.error("no candidate", id, n); continue; }
    const r = await get(c.url);
    if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) { console.error(id, "download failed", r.status); continue; }
    const alt = String(c.title || id).replace(/\s+/g, " ").trim();
    await registerImage(id, Buffer.from(await r.arrayBuffer()), { alt: alt.charAt(0).toUpperCase() + alt.slice(1), photographer: String(c.by).replace(/<[^>]+>/g, ""), source: `${c.source === "stocksnap" ? "StockSnap" : "Flickr"} · ${c.lic}`, photoUrl: c.page });
  }
}
