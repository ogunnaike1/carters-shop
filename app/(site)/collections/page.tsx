import type { Metadata } from "next";
import Link from "next/link";
import { collections } from "@/data/seed/content";
import { collectionIntros } from "@/data/seed/collections";
import { getAllProducts } from "@/lib/data/products";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMask } from "@/components/motion/RevealMask";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = { title: "Collections", description: "Four curated ways to live with beautiful things." };

export default function CollectionsPage() {
  const all = getAllProducts();
  return (
    <main id="main" className="mx-auto max-w-[1440px] px-5 pb-24 pt-10 md:px-10 lg:px-16 lg:pb-40 lg:pt-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Collections" }]} />
      <Reveal className="mb-14 mt-6 grid gap-6 lg:mb-24 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[48px] leading-none lg:col-span-8 lg:text-[84px]">Four ways to live with beautiful things.</h1>
        <p className="max-w-[420px] text-[15px] leading-[1.7] text-body lg:col-span-4 lg:justify-self-end">Each collection is a point of view: a palette, a set of materials and a mood. Start with the one that sounds like home.</p>
      </Reveal>
      <div className="flex flex-col gap-16 lg:gap-28">
        {collections.map((c, i) => {
          const n = all.filter((p) => p.collections.includes(c.slug)).length;
          const flip = i % 2 === 1;
          return (
            <Link key={c.slug} href={`/collections/${c.slug}`} className={`tile group grid items-center gap-6 lg:grid-cols-12 lg:gap-12 ${flip ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <RevealMask className="lg:col-span-8"><div className="relative h-[360px] overflow-hidden lg:h-[620px]" style={{ background: c.tone }}><div className="zt absolute inset-0"><Photo slot={`collection-${c.slug}`} tone={c.tone} label={c.photo} sizes="(min-width:1024px) 60vw, 100vw" /></div></div></RevealMask>
              <div className={`lg:col-span-4 ${flip ? "lg:text-left" : ""}`}>
                <p className="meta-label mb-4 text-muted">{String(i + 1).padStart(2, "0")} · {n} {n === 1 ? "piece" : "pieces"}</p>
                <h2 className="mb-4 font-display text-[40px] leading-[1.02] lg:text-[56px]">{c.name}</h2>
                <p className="mb-6 max-w-[380px] text-[15px] leading-[1.7] text-body">{collectionIntros[c.slug].eyebrow}.</p>
                <span className="link-draw text-[15px] font-medium">Explore the collection</span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
