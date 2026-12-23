export type ProductType =
  | "Vases" | "Table Lamps" | "Decorative Bowls" | "Wall Art" | "Sculptures" | "Throw Pillows"
  | "Blankets & Throws" | "Ceramics" | "Mirrors" | "Trays" | "Candle Holders" | "Planters"
  | "Candles" | "Gift Sets" | "Glassware" | "Pendant Lights" | "Kitchen Faucets" | "Kitchen Tools" | "Rugs" | "Tableware" | "Storage" | "Clocks" | "Decorative Objects";
export type Room = "Living Room" | "Bedroom" | "Dining & Kitchen" | "Lighting" | "Decorative Objects" | "Wall & Art";
export type CollectionSlug = "quiet-living" | "objects-of-interest" | "soft-living" | "everyday-elegance";

/** Placeholder product art, used only until verified photography exists in the manifest. */
export type ArtKind = "vase" | "bowl" | "lamp" | "pillow" | "mirror" | "tray" | "rug" | "clock";

export type Product = {
  id: string; slug: string; name: string;
  type: ProductType; rooms: Room[]; collections: CollectionSlug[];
  price: number; compareAtPrice?: number; // minor units
  shortDescription: string; description: string;
  images: { src: string; alt: string; width: number; height: number }[];
  colours: { name: string; hex: string; imageIndex?: number }[];
  sizes?: { label: string; priceDelta?: number }[];
  specs: { label: string; value: string }[];
  stock: number; badges?: ("New" | "Bestseller" | "Limited")[];
  rating?: number; popularity: number; createdAt: string; relatedIds?: string[];
  art: { kind: ArtKind; c1: string; c2: string };
};

export type ImageEntry = {
  src: string; alt: string; width: number; height: number;
  blurDataURL?: string; focal?: { x: number; y: number };
  source?: string; photographer?: string; photoUrl?: string;
};
