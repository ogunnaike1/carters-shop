import { articles } from "./journal";

export const slides = [
  { id: "s1", h: "Make Room for Beautiful Living.", d: "Thoughtfully selected pieces that make every space feel more like home.", cta: "Explore the Collection", href: "/collections", wall: "#66151C", floor: "#3D0C11", label: "living room, oak and linen, morning light" },
  { id: "s2", h: "The Art of Living Beautifully.", d: "Discover details that bring warmth, character, and personality into your home.", cta: "Shop Home Accessories", href: "/shop", wall: "#8A5A48", floor: "#5E3A2E", label: "console styled with ceramics, soft shadows" },
  { id: "s3", h: "Little Details. Lasting Impressions.", d: "Find the finishing touches that transform ordinary spaces.", cta: "Discover More", href: "/shop?sort=newest", wall: "#3A2420", floor: "#1F1210", label: "travertine lamp and stone bowl, close crop" },
  { id: "s4", h: "Warmth, Layered.", d: "Textures that soften every room, from linen to wool.", cta: "Shop Textiles", href: "/shop?type=Throw+Pillows", wall: "#6E5A50", floor: "#4A3A32", label: "bedroom, linen bedding and wool throw" },
] as const;

export const rooms = [
  { slug: "living-room", name: "Living Room", span: "lg:col-span-7", h: "lg:h-[640px]", tone: "#6E5A50", photo: "sofa, oak table, travertine", mobileSpan: "col-span-2", mobileH: "h-[380px]", fs: "text-4xl" },
  { slug: "bedroom", name: "Bedroom", span: "lg:col-span-5", h: "lg:h-[540px]", tone: "#8A5A48", photo: "linen bed, wool throw", mobileSpan: "", mobileH: "h-[260px]", fs: "text-[26px]" },
  { slug: "dining-kitchen", name: "Dining & Kitchen", span: "lg:col-span-5", h: "lg:h-[520px]", tone: "#7B4F3F", photo: "ceramic tableware, oak", mobileSpan: "", mobileH: "h-[260px]", fs: "text-[26px]" },
  { slug: "lighting", name: "Lighting", span: "lg:col-span-3", h: "lg:h-[520px]", tone: "#3A2420", photo: "table lamp, warm glow", mobileSpan: "", mobileH: "h-[260px]", fs: "text-[26px]" },
  { slug: "decorative-objects", name: "Decorative Objects", span: "lg:col-span-4", h: "lg:h-[520px]", tone: "#66151C", photo: "vases and bowls, shelf", mobileSpan: "", mobileH: "h-[260px]", fs: "text-[26px]" },
  { slug: "wall-art", name: "Wall & Art", span: "lg:col-span-12", h: "lg:h-[400px]", tone: "#5C3F36", photo: "framed prints, gallery wall", mobileSpan: "col-span-2", mobileH: "h-[220px]", fs: "text-4xl" },
] as const;

export const collections = [
  { slug: "quiet-living", name: "The Quiet Living Collection", span: "lg:col-span-7", h: "lg:h-[620px]", tone: "#6E5A50", photo: "stone, pale oak, still silhouettes", desc: "Stone, pale oak and still silhouettes for rooms that breathe.", count: 32 },
  { slug: "objects-of-interest", name: "Objects of Interest", span: "lg:col-span-5", h: "lg:h-[480px]", tone: "#3A2420", photo: "sculptural objects, shadow play", desc: "Sculptural pieces that start the conversation.", count: 24 },
  { slug: "soft-living", name: "The Soft Living Edit", span: "lg:col-span-5", h: "lg:h-[480px]", tone: "#6E5A50", photo: "linen, wool, bouclé textures", desc: "Linen, wool and bouclé layered for comfort.", count: 28 },
  { slug: "everyday-elegance", name: "Everyday Elegance", span: "lg:col-span-7", h: "lg:h-[620px]", tone: "#66151C", photo: "tableware and trays, daily rituals", desc: "Tableware and trays that elevate the daily ritual.", count: 36 },
] as const;

// Home teasers: the first three journal articles (see data/seed/journal.ts).
export const journal = articles.slice(0, 3).map((a) => ({ slug: a.slug, title: a.title, meta: `${a.category} · ${a.readMins} min read`, tone: a.tone, photo: a.photo }));

export const homeIds = {
  arrivals: ["cascade", "rosa", "rollo", "twirl"],
  sellers: ["noor", "linea", "mara", "linenpair"],
  featured: "ribbed",
} as const;
