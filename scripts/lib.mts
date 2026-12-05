import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { ImageEntry } from "../data/types";
import { slotById } from "../data/image-slots";

export const root = path.resolve(import.meta.dirname, "..");
export const manifestPath = path.join(root, "data/image-manifest.json");

export async function readManifest(): Promise<{ _readme?: string; images: Record<string, ImageEntry> }> {
  return JSON.parse(await fs.readFile(manifestPath, "utf8"));
}
export async function writeManifest(m: Awaited<ReturnType<typeof readManifest>>) {
  m.images = Object.fromEntries(Object.entries(m.images).sort(([a], [b]) => a.localeCompare(b)));
  await fs.writeFile(manifestPath, JSON.stringify(m, null, 2) + "\n");
  await writeCredits(m);
}

/** Process a source buffer into public/images/<dir>/<slot>.jpg and register it in the manifest. */
export async function registerImage(slotId: string, input: Buffer, meta: { alt: string; photographer?: string; source?: string; photoUrl?: string; focal?: { x: number; y: number } }) {
  const slot = slotById(slotId);
  if (!slot) throw new Error(`Unknown slot "${slotId}". See data/image-slots.ts`);
  const img = sharp(input).rotate();
  const info = await img.metadata();
  if ((info.width ?? 0) < slot.minWidth) console.warn(`  ! ${slotId}: ${info.width}px wide, wanted ≥ ${slot.minWidth}px`);
  const out = path.join(root, "public/images", slot.dir, `${slotId}.jpg`);
  await fs.mkdir(path.dirname(out), { recursive: true });
  const { data, info: o } = await img.resize({ width: Math.min(info.width ?? 2400, 2800), withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toBuffer({ resolveWithObject: true });
  await fs.writeFile(out, data);
  const blur = await sharp(data).resize(16).jpeg({ quality: 50 }).toBuffer();
  const m = await readManifest();
  m.images[slotId] = { src: `/images/${slot.dir}/${slotId}.jpg`, alt: meta.alt, width: o.width, height: o.height, blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`, focal: meta.focal, source: meta.source, photographer: meta.photographer, photoUrl: meta.photoUrl };
  await writeManifest(m);
  console.log(`  ✓ ${slotId} → ${m.images[slotId].src} (${o.width}×${o.height})`);
}

async function writeCredits(m: Awaited<ReturnType<typeof readManifest>>) {
  const rows = Object.entries(m.images).map(([slot, e]) => `| ${slot} | ${e.photographer ?? "n/a"} | ${e.source ?? "n/a"} | ${e.photoUrl ?? ""} |`);
  const body = `# Image credits\n\nStock photographs standing in for real inventory photography. The manifest (data/image-manifest.json) is the single place to swap in the brand's own photos.\n\n| Slot | Photographer | Source | Link |\n|---|---|---|---|\n${rows.join("\n")}\n`;
  await fs.mkdir(path.join(root, "docs"), { recursive: true });
  await fs.writeFile(path.join(root, "docs/IMAGE-CREDITS.md"), body);
}
