import type { CollectionSlug } from "../types";

// SAMPLE editorial copy: replace with the brand's own.
export const collectionIntros: Record<CollectionSlug, { eyebrow: string; lead: string; body: string[] }> = {
  "quiet-living": {
    eyebrow: "Stone, pale oak, still silhouettes",
    lead: "A room that lets you exhale.",
    body: ["The Quiet Living Collection is built on restraint: pale oak, travertine, unglazed stoneware and shapes that hold still. Nothing here competes for attention, which is exactly why a room full of it feels calm.", "Start with one anchor, a lamp or a mirror, and let the rest follow slowly. These pieces are meant to be moved around, added to and left alone."],
  },
  "objects-of-interest": {
    eyebrow: "Sculptural pieces that start the conversation",
    lead: "The one thing people ask about.",
    body: ["Every home benefits from a few objects with a point of view. Carved alabaster, weighty brass, forms that cast a good shadow: these are the pieces you place deliberately and then notice every day.", "Give them room. One considered object on a bare shelf says more than five crowded together."],
  },
  "soft-living": {
    eyebrow: "Linen, wool and bouclé layered for comfort",
    lead: "Texture first, colour second.",
    body: ["The Soft Living Edit is about what a room feels like before it is about what it looks like. Washed linen, brushed wool and dense, hand-tufted rugs layered in close tones.", "Keep the palette narrow and vary the surface. A room in three shades of oat can still feel rich if every shade has a different weave."],
  },
  "everyday-elegance": {
    eyebrow: "Tableware and trays that elevate the daily ritual",
    lead: "Beautiful things, used daily.",
    body: ["Elegance is mostly repetition: the same bowl every morning, the same tray carrying the same teapot. This collection is made for use, so everything is sturdy, dishwasher-friendly where it can be, and better for being handled.", "Choose pieces you will reach for without thinking. They are the ones that make an ordinary day feel considered."],
  },
};
