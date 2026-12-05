"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Heart, Plus } from "lucide-react";
import type { Product } from "@/data/types";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useHydrated } from "@/store/useHydrated";
import { formatPrice } from "@/lib/utils/formatPrice";
import { ProductArt } from "./ProductArt";

export function ProductCard({ product: p, ratio = "4/5", sizes = "(min-width:1024px) 25vw, 50vw" }: { product: Product; ratio?: "4/5" | "1/1"; sizes?: string }) {
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.ids.includes(p.id)) && hydrated;
  const toggle = useWishlist((s) => s.toggle);
  const add = useCart((s) => s.add);
  const openDrawer = useUI((s) => s.openDrawer);
  const [picking, setPicking] = useState(false);
  const multi = p.colours.length > 1;

  const commit = (variant: string) => { add(p.id, variant); setPicking(false); openDrawer(); };
  const quick = () => (multi ? setPicking((v) => !v) : commit(p.colours[0]?.name ?? ""));
  const badge = p.badges?.[0] === "New" || p.badges?.[0] === "Limited" ? p.badges[0] : null;

  return (
    <article className="group/pc">
      <div className={`relative overflow-hidden bg-card transition-colors duration-500 group-hover/pc:bg-[#E6DED8]`} style={{ aspectRatio: ratio }}>
        <Link href={`/products/${p.slug}`} aria-label={p.name} tabIndex={-1} className="absolute inset-0">
          {p.images[0] ? (
            <>
              <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes={sizes} className="object-cover" />
              {p.images[1] && <Image src={p.images[1].src} alt="" fill sizes={sizes} className="object-cover opacity-0 transition-opacity duration-500 group-hover/pc:opacity-100" />}
            </>
          ) : <ProductArt art={p.art} />}
        </Link>
        {badge && <span className="meta pointer-events-none absolute left-3.5 top-3.5 bg-pearl px-[9px] py-[5px] text-[11px]">{badge}</span>}
        <button type="button" aria-pressed={saved} aria-label={`${saved ? "Remove" : "Save"} ${p.name} ${saved ? "from" : "to"} wishlist`} onClick={() => toggle(p.id)}
          className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center transition-transform active:scale-90">
          <Heart strokeWidth={1.3} className={`h-5 w-5 transition-[fill] duration-300 md:h-[22px] md:w-[22px] ${saved ? "fill-bucktrout" : "fill-transparent"}`} />
        </button>

        {picking && (
          <div role="group" aria-label={`Choose a colour for ${p.name}`} className="absolute inset-x-0 bottom-0 z-10 bg-white p-3">
            <p className="meta mb-2 text-muted">Choose a colour</p>
            <div className="flex flex-wrap gap-2">
              {p.colours.map((c) => (
                <button key={c.name} type="button" onClick={() => commit(c.name)} className="flex min-h-11 items-center gap-2 border border-line px-3 text-[13px] hover:border-bucktrout">
                  <span aria-hidden className="h-3.5 w-3.5 rounded-full ring-1 ring-tile/60" style={{ background: c.hex }} />{c.name}
                </button>
              ))}
            </div>
          </div>
        )}
        <button type="button" onClick={quick} aria-expanded={multi ? picking : undefined}
          className="absolute inset-x-0 bottom-0 hidden h-[52px] translate-y-[101%] bg-burgundy text-sm font-medium text-white transition-[transform,background-color] duration-[400ms] ease-[var(--ease-editorial)] hover:bg-burgundy-hover focus-visible:translate-y-0 group-hover/pc:translate-y-0 md:block">
          {multi ? "Quick add · choose colour" : "Quick add"}
        </button>
        <button type="button" onClick={quick} aria-label={`Quick add ${p.name}`} className="absolute bottom-2 right-2 flex h-11 w-11 items-center justify-center bg-burgundy text-white md:hidden"><Plus strokeWidth={1.5} className="h-[18px] w-[18px]" /></button>
      </div>
      <div className="pt-3 md:pt-[18px]">
        <p className="meta mb-1 flex justify-between text-[11px] text-muted md:mb-1.5 md:text-xs"><span>{p.type}</span>{p.rating && <span aria-label={`Rated ${p.rating} out of 5`}>★ {p.rating.toFixed(1)}</span>}</p>
        <div className="flex items-baseline justify-between gap-3 max-md:flex-col max-md:gap-1">
          <h3 className="text-sm font-medium leading-[1.35] md:text-base"><Link href={`/products/${p.slug}`} className="transition-opacity hover:opacity-65">{p.name}</Link></h3>
          <p className="meta whitespace-nowrap text-[13px] md:text-sm">{formatPrice(p.price)}{p.compareAtPrice && <span className="ml-1.5 text-muted line-through md:ml-[6px]"><span className="sr-only">Was </span>{formatPrice(p.compareAtPrice)}</span>}</p>
        </div>
      </div>
    </article>
  );
}
