// Pexels API pipeline (free licence). Needs PEXELS_API_KEY in .env / .env.local.
//   npx tsx scripts/pexels.mts search <outDir> [slot…]   → candidates.json + thumbnails
//   npx tsx scripts/pexels.mts apply <outDir> <picks.json>   picks: { "slot": index }
import { promises as fs } from "node:fs";
import path from "node:path";
import { slots, slotById } from "../data/image-slots.ts";
import { registerImage, root } from "./lib.mts";
import { Q } from "./queries.mts";

async function envVar(name: string) {
  for (const f of [".env.local", ".env"]) {
    const txt = await fs.readFile(path.join(root, f), "utf8").catch(() => "");
    const m = txt.match(new RegExp(`^\\s*(?:export\\s+)?${name}\\s*=\\s*(.*)$`, "m"));
    const v = m?.[1].trim().replace(/^["']|["']$/g, "").trim();
    if (v) return v;
  }
  return process.env[name]?.trim() ?? "";
}
const key = await envVar("PEXELS_API_KEY");
if (!key) { console.error("Set PEXELS_API_KEY in .env"); process.exit(1); }
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const H = { Authorization: key, "User-Agent": "carters-shop/1.0" };
async function get(url: string, headers: Record<string, string> = H) {
  for (let a = 0; a < 5; a++) { try { const r = await fetch(url, { headers, signal: AbortSignal.timeout(30000) }); if (r.status !== 429 && r.status < 500) return r; await sleep(4000 * (a + 1)); } catch { await sleep(2000 * (a + 1)); } }
  return new Response(null, { status: 599 });
}
const [cmd, out, ...rest] = process.argv.slice(2);
const file = path.join(out, "candidates.json");
const all: Record<string, any[]> = JSON.parse(await fs.readFile(file, "utf8").catch(() => "{}"));

if (cmd === "search") {
  const todo = rest.length ? rest : slots.map((s) => s.id).filter((id) => Q[id]);
  for (const id of todo) {
    if ((all[id]?.length ?? 0) >= 4) continue;
    const s = slotById(id)!;
    const o = s.orientation === "squarish" ? "square" : s.orientation;
    const r = await get(`https://api.pexels.com/v1/search?${new URLSearchParams({ query: Q[id], orientation: o, size: "large", per_page: "12" })}`);
    if (!r.ok) { console.error(id, r.status); continue; }
    const j: any = await r.json();
    const list = (j.photos ?? []).filter((p: any) => Math.max(p.width, p.height) >= s.minWidth && (s.orientation === "portrait" ? p.height : p.width) >= s.minWidth).slice(0, 8)
      .map((p: any) => ({ id: p.id, alt: p.alt || Q[id], by: p.photographer, page: p.url, url: p.src.large2x, orig: p.src.original, thumb: p.src.medium, w: p.width, h: p.height }));
    all[id] = list;
    await fs.mkdir(path.join(out, id), { recursive: true });
    await Promise.all(list.map(async (c, n) => { const t = await get(c.thumb, {}); if (t.ok) await fs.writeFile(path.join(out, id, `${n}.jpg`), Buffer.from(await t.arrayBuffer())); }));
    await fs.writeFile(file, JSON.stringify(all, null, 1));
    console.log(id, list.length);
    await sleep(400);
  }
} else if (cmd === "apply") {
  const picks: Record<string, number> = JSON.parse(await fs.readFile(rest[0], "utf8"));
  for (const [id, n] of Object.entries(picks)) {
    const c = all[id]?.[n]; if (!c) { console.error("no candidate", id, n); continue; }
    const r = await get(c.url, {});
    if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) { console.error(id, "download failed", r.status); continue; }
    const alt = String(c.alt).replace(/\s+/g, " ").trim();
    await registerImage(id, Buffer.from(await r.arrayBuffer()), { alt: alt.charAt(0).toUpperCase() + alt.slice(1), photographer: c.by, source: "Pexels", photoUrl: c.page });
  }
}
