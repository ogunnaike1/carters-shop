import Image from "next/image";
import { getImage } from "@/lib/data/images";
import { cn } from "@/lib/utils/cn";

/**
 * Photography slot. If a verified image exists in data/image-manifest.json it renders with next/image;
 * otherwise it renders the approved design's tonal placeholder (never an unverified URL).
 */
export function Photo({ slot, tone, label, className, sizes = "100vw", priority, arch = "right", caption = "tl", floor, shade }: {
  slot: string; tone: string; label: string; className?: string; sizes?: string; priority?: boolean;
  arch?: "left" | "right" | "center" | "none"; caption?: "tl" | "tr" | "none"; floor?: string; shade?: "bottom" | "left";
}) {
  const img = getImage(slot);
  if (img) {
    return (
      <>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority}
          placeholder={img.blurDataURL ? "blur" : "empty"} blurDataURL={img.blurDataURL}
          style={{ objectFit: "cover", objectPosition: img.focal ? `${img.focal.x}% ${img.focal.y}%` : "center" }}
          className={className} />
        {shade === "bottom" && <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-bucktrout/70 via-bucktrout/25 to-transparent" />}
        {shade === "left" && <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bucktrout/75 via-bucktrout/35 to-transparent" />}
      </>
    );
  }
  return (
    <div role="img" aria-label={`Placeholder photograph: ${label}`} className={cn("absolute inset-0", className)} style={{ background: tone }}>
      <div className="absolute inset-x-0 bottom-0 h-[26%] bg-bucktrout/25" style={floor ? { background: floor, height: "15%" } : undefined} />
      {arch !== "none" && (
        <div className="absolute top-[12%] h-[48%] w-[32%] rounded-t-[999px] bg-pearl/[0.12]" style={arch === "right" ? { right: "12%" } : arch === "left" ? { left: "12%" } : { left: "50%", top: "8%", width: "30%", height: "64%", transform: "translateX(-50%)" }} />
      )}
      {caption !== "none" && (
        <span className={cn("meta absolute text-[10px] text-pearl/80 md:text-[11px]", caption === "tl" ? "left-3 top-3 max-w-[85%] md:left-4 md:top-4" : "right-4 top-4 max-w-[70%] text-right")}>Photograph · {label}</span>
      )}
    </div>
  );
}
