// Every manifest entry must exist on disk, decode, and meet its slot's minimum width. Runs before `next build`.
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { readManifest, root } from "./lib.mts";
import { slotById } from "../data/image-slots";

const m = await readManifest();
let bad = 0;
for (const [id, e] of Object.entries(m.images)) {
  const slot = slotById(id);
  if (!slot) { console.error(`✗ ${id}: not a known slot`); bad++; continue; }
  try {
    const meta = await sharp(await fs.readFile(path.join(root, "public", e.src))).metadata();
    if ((meta.width ?? 0) < slot.minWidth) { console.error(`✗ ${id}: ${meta.width}px < ${slot.minWidth}px`); bad++; }
  } catch { console.error(`✗ ${id}: ${e.src} missing or not a decodable image`); bad++; }
}
console.log(`images: ${Object.keys(m.images).length} verified, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
