// Unsplash API pipeline (HANDOFF §6). Needs UNSPLASH_ACCESS_KEY in .env.local.
//   npx tsx scripts/fetch-images.mts search [slotId…]   → downloads candidates + writes qa/contact-sheet.html
//   npx tsx scripts/fetch-images.mts pick slotId=N …    → downloads full-size pick N, registers it, triggers Unsplash's download endpoint
import { promises as fs } from "node:fs";
import path from "node:path";
import { slots, slotById } from "../data/image-slots.ts";
import { Q } from "./queries.mts";
import { registerImage, root } from "./lib.mts";

async function envVar(name: string) {
  for (const f of [".env.local", ".env"]) {
    const txt = await fs.readFile(path.join(root, f), "utf8").catch(() => "");
    const v = txt.match(new RegExp(`^\\s*(?:export\\s+)?${name}\\s*=\\s*(.*)$`, "m"))?.[1].trim().replace(/^["']|["']$/g, "").trim();
    if (v) return v;
  }
  return process.env[name]?.trim() ?? "";
}
const key = await envVar("UNSPLASH_ACCESS_KEY");
if (!key) { console.error("Set UNSPLASH_ACCESS_KEY in .env.local or .env (free at unsplash.com/developers)."); process.exit(1); }
const H = { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" };
const candFile = path.join(root, "qa/candidates.json");
type Cand = { id: string; alt: string; by: string; page: string; thumb: string; raw: string; dl: string; w: number };

const [cmd, ...args] = process.argv.slice(2);

if (cmd === "search") {
  const todo = args.length ? args.map((a) => slotById(a) ?? (() => { throw new Error(`Unknown slot ${a}`); })()) : slots;
  const all: Record<string, Cand[]> = JSON.parse(await fs.readFile(candFile, "utf8").catch(() => "{}"));
  for (const s of todo) {
    const r = await fetch(`https://api.unsplash.com/search/photos?${new URLSearchParams({ query: Q[s.id] ?? s.query, orientation: s.orientation, per_page: "10", content_filter: "high" })}`, { headers: H });
    if (!r.ok) { console.error(`${s.id}: ${r.status} ${await r.text()}`); if (r.status === 403) break; continue; }
    const j = await r.json();
    all[s.id] = (j.results as any[]).filter((p) => p.width >= s.minWidth).map((p) => ({ id: p.id, alt: p.alt_description ?? p.description ?? s.query, by: p.user.name, page: p.links.html, thumb: p.urls.small, raw: p.urls.raw, dl: p.links.download_location, w: p.width }));
    console.log(`${s.id}: ${all[s.id].length} candidates`);
  }
  await fs.mkdir(path.dirname(candFile), { recursive: true });
  await fs.writeFile(candFile, JSON.stringify(all, null, 2));
  const html = `<!doctype html><meta charset=utf-8><title>Image candidates</title><body style="font:14px system-ui;background:#E9E5E2;padding:24px"><h1>Candidates</h1><p>Pick with: <code>npx tsx scripts/fetch-images.mts pick slot=N</code> (N is the number under the thumbnail).</p>${Object.entries(all).map(([slot, cs]) => `<h2>${slot} <small>${slotById(slot)?.note ?? ""}</small></h2><div style="display:flex;gap:12px;flex-wrap:wrap">${cs.map((c, i) => `<figure style="margin:0;width:220px"><img src="${c.thumb}" style="width:220px;height:220px;object-fit:cover"><figcaption><b>${i}</b> · ${c.by} · <a href="${c.page}">page</a></figcaption></figure>`).join("")}</div>`).join("")}`;
  await fs.writeFile(path.join(root, "qa/contact-sheet.html"), html);
  console.log("Open qa/contact-sheet.html, review every candidate (no faces, logos or colour casts), then run `pick`.");
} else if (cmd === "pick") {
  const all: Record<string, Cand[]> = JSON.parse(await fs.readFile(candFile, "utf8"));
  for (const a of args) {
    const [slot, n] = a.split("=");
    const c = all[slot]?.[Number(n)];
    if (!c) { console.error(`No candidate ${a}`); continue; }
    const s = slotById(slot)!;
    const url = `${c.raw}${c.raw.includes("?") ? "&" : "?"}w=${Math.max(s.minWidth, 1600)}&q=85&fm=jpg`;
    const r = await fetch(url);
    if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) { console.error(`${slot}: image fetch failed (${r.status})`); continue; }
    await registerImage(slot, Buffer.from(await r.arrayBuffer()), { alt: c.alt.charAt(0).toUpperCase() + c.alt.slice(1), photographer: c.by, source: "Unsplash", photoUrl: c.page });
    await fetch(c.dl, { headers: H }).catch(() => {}); // required by Unsplash API guidelines
  }
} else console.error("Usage: fetch-images.ts search [slot…] | pick slot=N …");
