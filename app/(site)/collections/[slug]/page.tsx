import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections } from "@/data/seed/content";
import { collectionIntros } from "@/data/seed/collections";
import { getAllProducts } from "@/lib/data/products";
import { Photo } from "@/components/ui/Photo";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  return c ? { title: c.name, description: c.desc } : {};
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();
  const intro = collectionIntros[c.slug];
  const items = getAllProducts().filter((p) => p.collections.includes(c.slug));
  const others = collections.filter((x) => x.slug !== c.slug);
  return (
    <main id="main">
      <section className="relative h-[60svh] min-h-[420px] overflow-hidden text-pearl lg:h-[72svh]" style={{ background: c.tone }}>
        <Photo slot={`collection-${c.slug}`} tone={c.tone} label={c.photo} sizes="100vw" priority caption="tr" />
        <div aria-hidden className="absolute inset-0 bg-scrim" />
        <div className="absolute inset-x-5 bottom-10 mx-auto max-w-[1440px] md:inset-x-10 lg:inset-x-16 lg:bottom-16">
          <p className="meta-label mb-4 text-pearl/90">Collection</p>
          <h1 className="max-w-[900px] font-display text-[48px] leading-[0.98] lg:text-[96px]">{c.name}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="pt-8"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Collections", href: "/collections" }, { label: c.name }]} /></div>
        <Reveal className="grid gap-8 py-16 lg:grid-cols-12 lg:gap-12 lg:py-28">
          <div className="lg:col-span-5"><p className="meta-label mb-4 text-muted">{intro.eyebrow}</p><h2 className="font-display text-[38px] leading-[1.02] lg:text-[60px]">{intro.lead}</h2></div>
          <div className="space-y-5 text-base leading-[1.75] text-body lg:col-span-6 lg:col-start-7 lg:text-[17px]">{intro.body.map((t) => <p key={t}>{t}</p>)}</div>
        </Reveal>

        <div className="mb-8 flex items-end justify-between"><h2 className="font-display text-[34px] leading-none lg:text-[48px]">In this collection</h2><span className="meta text-muted">{items.length} {items.length === 1 ? "piece" : "pieces"}</span></div>
        {items.length ? (
          <Reveal stagger className="grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12">{items.map((p) => <ProductCard key={p.id} product={p} />)}</Reveal>
        ) : <p className="text-body">New pieces are on their way.</p>}

        <section className="pb-24 pt-24 lg:pb-40 lg:pt-40">
          <h2 className="mb-8 font-display text-[34px] leading-none lg:text-[48px]">More collections</h2>
          <div className="grid gap-6 md:grid-cols-3">{others.map((o) => (
            <Link key={o.slug} href={`/collections/${o.slug}`} className="tile block">
              <div className="relative h-[280px] overflow-hidden" style={{ background: o.tone }}><div className="zt absolute inset-0"><Photo slot={`collection-${o.slug}`} tone={o.tone} label={o.photo} sizes="33vw" caption="none" /></div></div>
              <h3 className="mt-4 font-display text-[28px] leading-[1.05]">{o.name}</h3>
            </Link>
          ))}</div>
        </section>
      </div>
    </main>
  );
}
