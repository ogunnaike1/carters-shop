// Usage: npx tsx scripts/add-image.mts <slot> <file> --alt "description" [--by "Photographer"] [--source "Unsplash"] [--url https://…] [--fx 50 --fy 40]
import { promises as fs } from "node:fs";
import { registerImage } from "./lib.mts";

const [slot, file, ...rest] = process.argv.slice(2);
const flag = (n: string) => { const i = rest.indexOf(`--${n}`); return i >= 0 ? rest[i + 1] : undefined; };
if (!slot || !file || !flag("alt")) { console.error('Usage: add-image.ts <slot> <file> --alt "…" [--by …] [--source …] [--url …] [--fx n --fy n]'); process.exit(1); }
const fx = flag("fx"), fy = flag("fy");
await registerImage(slot, await fs.readFile(file), { alt: flag("alt")!, photographer: flag("by"), source: flag("source"), photoUrl: flag("url"), focal: fx && fy ? { x: +fx, y: +fy } : undefined });
