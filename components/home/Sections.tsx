import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { rooms, collections, journal, homeIds } from "@/data/seed/content";
import { getProductsByIds, getProductById } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils/formatPrice";
import { Photo } from "@/components/ui/Photo";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductArt } from "@/components/product/ProductArt";
import { AddToBagButton } from "@/components/product/AddToBagButton";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMask } from "@/components/motion/RevealMask";
import { Parallax } from "@/components/motion/Parallax";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { SectionHead } from "./SectionHead";

const wrap = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16";

export function ShopByRoom() {
  return (
    <section id="rooms" className={`${wrap} pt-20 lg:pt-[150px]`}>
      <Reveal><SectionHead eyebrow="Shop by room" title="Every room, considered." href="/shop" linkLabel="View all products" /></Reveal>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:items-end lg:gap-5">
        {rooms.map((r) => (
          <RevealMask key={r.slug} className={`${r.mobileSpan} ${r.span}`}>
            <Link href={`/shop?room=${encodeURIComponent(r.name)}`} className={`tile relative block overflow-hidden text-pearl ${r.mobileH} ${r.h}`} style={{ background: r.tone }}>
              <div className="zt absolute inset-0"><Photo slot={`room-${r.slug}`} tone={r.tone} label={r.photo} sizes="(min-width:1024px) 60vw, 100vw" arch="right" shade="bottom" /></div>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between lg:inset-x-7 lg:bottom-[26px]">
                <h3 className={`font-display leading-none ${r.fs} lg:text-[44px]`}>{r.name}</h3>
                <span className="meta hidden items-center gap-2 text-[13px] lg:flex">Explore <ArrowRight strokeWidth={1.4} className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
              </div>
              <span className="sr-only">Explore {r.name}</span>
            </Link>
          </RevealMask>
        ))}
      </div>
    </section>
  );
}

export function NewArrivals() {
  const items = getProductsByIds(homeIds.arrivals);
  return (
    <section className={`${wrap} pt-[90px] lg:pt-[170px]`}>
      <Reveal><SectionHead eyebrow="Just in" title="New arrivals" href="/shop?sort=newest" linkLabel="Shop new arrivals" /></Reveal>
      <Reveal stagger className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4 lg:gap-6">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </Reveal>
    </section>
  );
}

export function EditorialBanner() {
  return (
    <section className="relative mt-[90px] h-[560px] overflow-hidden bg-burgundy text-pearl lg:mt-[170px] lg:h-[760px]">
      <Parallax className="absolute inset-x-0 -inset-y-[6%]"><Photo slot="banner" tone="#66151C" label="styled shelf, travertine and oak, late afternoon light" caption="tr" arch="right" sizes="100vw" shade="left" /></Parallax>
      <div className="absolute inset-x-5 bottom-11 lg:inset-x-16 lg:bottom-auto lg:top-1/2 lg:max-w-[640px] lg:-translate-y-1/2">
        <Reveal>
          <p className="meta-label mb-[26px] hidden tracking-[0.14em] text-pearl/90 lg:block">The Carter&apos;s edit</p>
          <h2 className="mb-4 max-w-[520px] font-display text-[56px] leading-[0.98] tracking-[-0.01em] lg:mb-[26px] lg:max-w-[600px] lg:text-[96px]">Your Home, Your Story.</h2>
          <p className="mb-[26px] max-w-[440px] text-base leading-[1.55] text-pearl/95 lg:mb-[38px] lg:text-[19px] lg:leading-[1.6]">Beautiful objects. Thoughtful details. Spaces that feel like you.</p>
          <Link href="/collections" className="flex h-[52px] items-center justify-center bg-pearl px-8 text-[15px] font-medium text-bucktrout transition-colors hover:bg-white lg:inline-flex">Explore Our Collection</Link>
        </Reveal>
      </div>
    </section>
  );
}

export function BestSellers() {
  const feature = getProductById(homeIds.featured)!;
  const items = getProductsByIds(homeIds.sellers);
  return (
    <section className={`${wrap} pt-[90px] lg:pt-[170px]`}>
      <Reveal><SectionHead eyebrow="Most loved" title="Best sellers" href="/shop?sort=popularity" linkLabel="Shop best sellers" /></Reveal>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Reveal className="relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-sand p-6 sm:p-10 lg:col-span-5 lg:min-h-[760px]">
          <div className="absolute inset-x-0 top-0 h-[64%]">
            {feature.images[0] ? <Image src={feature.images[0].src} alt={feature.images[0].alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" /> : <ProductArt art={feature.art} />}
          </div>
          <span className="meta absolute left-5 top-5 bg-pearl px-[9px] py-[5px] text-[11px]">No. 1 best seller</span>
          <p className="meta relative mb-2 text-xs text-muted">{feature.type}</p>
          <h3 className="relative mb-3 font-display text-[44px] leading-[1.02]"><Link href={`/products/${feature.slug}`} className="transition-opacity hover:opacity-65">{feature.name}</Link></h3>
          <p className="relative mb-[22px] max-w-[360px] text-[15px] leading-[1.6] text-muted">{feature.shortDescription.replace(/\.$/, "")}. {feature.description.split(". ")[1]?.replace(/\.$/, ".") ?? ""}</p>
          <div className="relative flex items-center gap-6"><p className="meta text-lg">{formatPrice(feature.price)}</p><AddToBagButton productId={feature.id} variant={feature.colours[0]?.name} /></div>
        </Reveal>
        <Reveal stagger className="grid grid-cols-2 content-start gap-x-3 gap-y-7 lg:col-span-7 lg:gap-6">
          {items.map((p) => <ProductCard key={p.id} product={p} ratio="1/1" sizes="(min-width:1024px) 30vw, 50vw" />)}
        </Reveal>
      </div>
    </section>
  );
}

export function BrandStory() {
  return (
    <section id="story" className={`${wrap} grid grid-cols-12 items-center gap-x-6 pt-[90px] lg:pt-[190px]`}>
      <div className="col-span-12 mb-14 lg:col-span-6 lg:mb-0">
        <div className="relative h-[380px] lg:h-[760px]">
          <RevealMask className="absolute left-0 top-0 h-full w-[80%] overflow-hidden bg-[#7B4F3F] lg:w-[78%]"><Photo slot="story-1" tone="#7B4F3F" label="studio shelf, hands arranging ceramics" arch="right" sizes="(min-width:1024px) 40vw, 80vw" /></RevealMask>
          <div className="absolute -bottom-6 right-0 h-[42%] w-[44%] overflow-hidden border-8 border-pearl bg-tile lg:-bottom-10 lg:w-[42%] lg:border-[12px]"><Photo slot="story-2" tone="#C18E73" label="detail" arch="none" caption="none" sizes="20vw" /></div>
        </div>
      </div>
      <Reveal className="col-span-12 lg:col-span-5 lg:col-start-8">
        <p className="meta-label mb-3.5 text-[11px] tracking-[0.12em] text-muted md:text-xs lg:mb-[22px]">Our story</p>
        <h2 className="mb-5 font-display text-[46px] leading-none lg:mb-[34px] lg:text-[76px] lg:leading-[0.98]">Beauty Lives in the Details.</h2>
        <p className="mb-[18px] text-base leading-[1.65] text-body lg:text-[17px] lg:leading-[1.7]">Carter&apos;s Shop brings together thoughtfully selected home accessories designed to add personality, warmth and character to everyday spaces.</p>
        <p className="mb-[22px] text-base leading-[1.65] text-body lg:mb-[38px] lg:text-[17px] lg:leading-[1.7]">Each piece is chosen for its material, its proportion and the way it sits with everything around it, so a room can be built slowly and still feel whole.</p>
        <div className="mb-9 hidden grid-cols-3 gap-6 border-t border-line pt-7 md:grid">
          {[["Curated", "Edited by eye, never by volume."], ["Considered", "Natural materials, honest finishes."], ["Lasting", "Made to be kept and re-styled."]].map(([t, d]) => (
            <div key={t}><p className="mb-1.5 font-display text-[26px] leading-tight">{t}</p><p className="text-sm leading-[1.55] text-muted">{d}</p></div>
          ))}
        </div>
        <Link href="/about" className="link-draw text-[15px] font-medium">Read our story</Link>
      </Reveal>
    </section>
  );
}

export function CollectionsShowcase() {
  return (
    <section id="collections" className={`${wrap} pt-[90px] lg:pt-[200px]`}>
      <Reveal><SectionHead eyebrow="Curated collections" title="Four ways to live with beautiful things." /></Reveal>
      <div className="-mx-5 flex snap-x scroll-pl-5 gap-3 overflow-x-auto px-5 pb-2 md:-mx-10 md:scroll-pl-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-12 lg:items-end lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
        {collections.map((c) => (
          <Link key={c.slug} href={`/collections/${c.slug}`} className={`tile block w-[280px] shrink-0 snap-start lg:w-auto ${c.span}`}>
            <div className={`relative h-[360px] overflow-hidden ${c.h}`} style={{ background: c.tone }}>
              <div className="zt absolute inset-0"><Photo slot={`collection-${c.slug}`} tone={c.tone} label={c.photo} sizes="(min-width:1024px) 55vw, 280px" /></div>
            </div>
            <div className="flex items-start justify-between gap-6 pt-3.5 lg:pt-5">
              <div>
                <h3 className="mb-1.5 font-display text-[28px] leading-[1.05] lg:mb-2 lg:text-[42px] lg:leading-[1.02]">{c.name}</h3>
                <p className="max-w-[420px] text-sm leading-[1.5] text-muted lg:text-[15px] lg:leading-[1.55]">{c.desc}</p>
              </div>
              <span className="meta hidden whitespace-nowrap pt-2.5 text-xs text-muted lg:block">{c.count} pieces</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function JournalPreview() {
  const [a, b, c] = journal;
  const card = (j: (typeof journal)[number], h: string, titleCls: string) => (
    <Link key={j.slug} href={`/journal/${j.slug}`} className="tile block">
      <div className={`relative overflow-hidden ${h}`} style={{ background: j.tone }}><div className="zt absolute inset-0"><Photo slot={`journal-${j.slug}`} tone={j.tone} label={j.photo} sizes="(min-width:1024px) 55vw, 100vw" arch={j === a ? "left" : "right"} /></div></div>
      <p className="meta mb-1.5 mt-3.5 text-[11px] text-muted lg:mb-2.5 lg:mt-[22px] lg:text-xs">{j.meta}</p>
      <h3 className={`font-display leading-[1.05] ${titleCls}`}>{j.title}</h3>
    </Link>
  );
  return (
    <section id="journal" className={`${wrap} pt-[90px] lg:pt-[200px]`}>
      <Reveal><SectionHead eyebrow="The Journal" title="Ideas for a warmer home" href="/journal" linkLabel="Read the Journal" mobileLinkLabel="Read all" /></Reveal>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">{card(a, "h-[240px] lg:h-[540px]", "text-[28px] lg:text-[46px] lg:leading-[1.04]")}</div>
        <div className="flex flex-col gap-8 lg:col-span-5 lg:gap-8">
          {card(b, "h-[200px] lg:h-[300px]", "text-[28px] lg:text-[34px]")}
          {card(c, "h-[200px] lg:h-[300px]", "text-[28px] lg:text-[34px]")}
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  return (
    <section id="newsletter" className="mt-14 bg-sand px-5 py-[72px] text-center lg:mt-[200px] lg:px-16 lg:py-[130px]">
      <Reveal>
        <h2 className="mx-auto mb-4 max-w-[1200px] font-display text-[42px] leading-none lg:mb-[22px] lg:text-[72px]">A Little More Beauty in Your Inbox.</h2>
        <p className="mx-auto mb-7 max-w-[520px] text-[15px] leading-[1.6] text-body lg:mb-10 lg:text-lg">Get inspired by beautiful spaces, new arrivals, and thoughtfully curated collections.</p>
        <NewsletterForm id="home-email" />
      </Reveal>
    </section>
  );
}

