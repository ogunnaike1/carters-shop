import manifest from "@/data/image-manifest.json";
import type { ImageEntry } from "@/data/types";

const images = manifest.images as Record<string, ImageEntry>;
export function getImage(slot: string): ImageEntry | undefined { return images[slot]; }
