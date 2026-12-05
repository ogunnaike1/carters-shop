// Every photography slot on the site. `query` drives the Unsplash search; `minWidth` is enforced by verify-images.
export type Slot = { id: string; dir: string; query: string; orientation: "landscape" | "portrait" | "squarish"; minWidth: number; note: string };

const hero = (n: number, query: string, note: string): Slot => ({ id: `hero-${n}`, dir: "hero", query, orientation: "landscape", minWidth: 1920, note });
const prod = (id: string, query: string): Slot[] => [
  { id: `product-${id}-1`, dir: "products", query: `${query} white background studio`, orientation: "portrait", minWidth: 1000, note: "primary, neutral ground" },
  { id: `product-${id}-2`, dir: "products", query: `${query} close up detail`, orientation: "portrait", minWidth: 1000, note: "detail / hover image" },
  { id: `product-${id}-3`, dir: "products", query: `${query} styled interior`, orientation: "portrait", minWidth: 1000, note: "lifestyle" },
];

export const slots: Slot[] = [
  hero(1, "minimal living room oak linen morning light warm neutral", "hero slide 1, centred text, keep centre calm"),
  hero(2, "console table ceramics styled soft shadows warm neutral", "hero slide 2"),
  hero(3, "travertine table lamp stone bowl close up warm", "hero slide 3"),
  hero(4, "bedroom linen bedding wool throw warm neutral", "hero slide 4"),
  { id: "room-living-room", dir: "categories", query: "living room sofa oak table travertine neutral", orientation: "landscape", minWidth: 1600, note: "7-col tall tile" },
  { id: "room-bedroom", dir: "categories", query: "bedroom linen bed wool throw neutral", orientation: "landscape", minWidth: 1600, note: "5-col tile" },
  { id: "room-dining-kitchen", dir: "categories", query: "ceramic tableware oak dining table neutral", orientation: "portrait", minWidth: 1200, note: "5-col tile" },
  { id: "room-lighting", dir: "categories", query: "table lamp warm glow interior", orientation: "portrait", minWidth: 1200, note: "3-col tall tile" },
  { id: "room-decorative-objects", dir: "categories", query: "vases bowls shelf styled neutral", orientation: "portrait", minWidth: 1200, note: "4-col tile" },
  { id: "room-wall-art", dir: "categories", query: "framed prints gallery wall neutral", orientation: "landscape", minWidth: 1600, note: "full-width strip" },
  { id: "banner", dir: "collections", query: "styled shelf travertine oak late afternoon light", orientation: "landscape", minWidth: 1920, note: "editorial banner, text on left" },
  { id: "story-1", dir: "about", query: "studio shelf hands arranging ceramics", orientation: "portrait", minWidth: 1200, note: "brand story main" },
  { id: "story-2", dir: "about", query: "ceramic detail terracotta warm", orientation: "squarish", minWidth: 800, note: "brand story small overlap" },
  { id: "collection-quiet-living", dir: "collections", query: "stone pale oak still life minimal", orientation: "landscape", minWidth: 1600, note: "7-col" },
  { id: "collection-objects-of-interest", dir: "collections", query: "sculptural objects shadow play", orientation: "portrait", minWidth: 1200, note: "5-col" },
  { id: "collection-soft-living", dir: "collections", query: "linen wool boucle texture neutral", orientation: "portrait", minWidth: 1200, note: "5-col" },
  { id: "collection-everyday-elegance", dir: "collections", query: "tableware trays daily ritual neutral", orientation: "landscape", minWidth: 1600, note: "7-col" },
  { id: "journal-style-your-living-room-with-decorative-objects", dir: "journal", query: "living room vignette objects oak sideboard", orientation: "landscape", minWidth: 1600, note: "feature" },
  { id: "journal-the-art-of-a-warm-and-inviting-home", dir: "journal", query: "bedroom linen wool warm", orientation: "landscape", minWidth: 1200, note: "secondary" },
  { id: "journal-small-details-that-make-a-big-difference", dir: "journal", query: "ceramic vase stone tray close up", orientation: "landscape", minWidth: 1200, note: "secondary" },
  { id: "about-hero", dir: "about", query: "workshop studio interior", orientation: "landscape", minWidth: 1600, note: "about page hero band" },
  { id: "about-craft", dir: "about", query: "potter hands clay", orientation: "landscape", minWidth: 1200, note: "about page craft section" },
  { id: "journal-choosing-the-right-lamp", dir: "journal", query: "table lamp interior", orientation: "landscape", minWidth: 1200, note: "article" },
  { id: "journal-layering-textiles-without-overdoing-it", dir: "journal", query: "wool blanket linen textile", orientation: "landscape", minWidth: 1200, note: "article" },
  { id: "journal-setting-a-table-that-feels-like-an-occasion", dir: "journal", query: "dining table ceramics candles", orientation: "landscape", minWidth: 1200, note: "article" },
  ...prod("ume", "espresso cup ceramic"),
  ...prod("pebble", "polished stones"),
  ...prod("lune", "round wall mirror"),
  ...prod("fen", "glass vase fluted"),
  ...prod("brio", "ceramic table lamp"),
  ...prod("ash", "taper candle holder"),
  ...prod("sable", "ceramic planter small"),
  ...prod("cove", "boucle cushion"),
  ...prod("dusk", "abstract art print framed"),
  ...prod("mesa", "stone serving tray"),
  ...prod("sora", "ceramic vase"), ...prod("nilo", "stoneware bowl"), ...prod("tessa", "linen cushion"), ...prod("oren", "arched mirror oak"),
  ...prod("alba", "travertine table lamp"), ...prod("terra", "terracotta planter"), ...prod("marlow", "wool throw blanket"), ...prod("hearth", "ceramic serving bowl"),
  ...prod("form3", "alabaster stone sculpture"), ...prod("kiln", "walnut serving tray"), ...prod("vela", "brass candle holder"), ...prod("dune", "wool rug neutral"),
  ...prod("basket", "woven storage basket"), ...prod("arc", "oak wall clock"), ...prod("study", "framed abstract print oak frame"),
];
export const slotById = (id: string) => slots.find((s) => s.id === id);
