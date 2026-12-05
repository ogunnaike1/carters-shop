import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/data/seed/journal";
import { getProductsByIds } from "@/lib/data/products";
import { Photo } from "@/components/ui/Photo";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";

export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.excerpt, openGraph: { type: "article", title: a.title, description: a.excerpt } } : {};
}
const fmt = (d: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const i = articles.findIndex((x) => x.slug === slug);
  const prev = articles[(i - 1 + articles.length) % articles.length];
  const next = articles[(i + 1) % articles.length];
  const products = getProductsByIds(a.shopIds);
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: a.title, datePublished: a.date, description: a.excerpt, articleSection: a.category };
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mx-auto max-w-[1440px] px-5 pt-10 md:px-10 lg:px-16 lg:pt-16"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Journal", href: "/journal" }, { label: a.title }]} /></div>
      <header className="mx-auto max-w-[980px] px-5 pb-10 pt-8 text-center md:px-10 lg:pb-16 lg:pt-14">
        <p className="meta mb-5 text-xs text-muted">{a.category} · {a.readMins} min read · {fmt(a.date)}</p>
        <h1 className="font-display text-[40px] leading-[1.02] lg:text-[80px]">{a.title}</h1>
      </header>
      <div className="relative mx-auto h-[300px] max-w-[1440px] overflow-hidden lg:h-[640px]" style={{ background: a.tone }}><Photo slot={`journal-${a.slug}`} tone={a.tone} label={a.photo} sizes="100vw" priority caption="tr" /></div>

      <article className="mx-auto max-w-[680px] px-5 py-14 md:px-0 lg:py-24">
        {a.body.map((b, n) => b.t === "h2" ? <h2 key={n} className="mb-4 mt-12 font-display text-[32px] leading-[1.1] lg:text-[40px]">{b.text}</h2>
          : b.t === "quote" ? <blockquote key={n} className="my-12 border-l-2 border-burgundy pl-6 font-display text-[28px] leading-[1.2] lg:text-[36px]">{b.text}</blockquote>
          : <p key={n} className="mb-5 text-[17px] leading-[1.85] text-body">{b.text}</p>)}
      </article>

      <section className="bg-sand">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 lg:px-16 lg:py-28">
          <Reveal className="mb-8 flex items-end justify-between lg:mb-12"><h2 className="font-display text-[34px] leading-none lg:text-[52px]">Shop the story</h2><Link href="/shop" className="link-draw text-[15px]">Shop all</Link></Reveal>
          <Reveal stagger className="grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4 lg:gap-x-6">{products.map((p) => <ProductCard key={p.id} product={p} />)}</Reveal>
        </div>
      </section>

      <nav aria-label="More articles" className="mx-auto grid max-w-[1440px] gap-px px-5 py-16 md:grid-cols-2 md:px-10 lg:px-16 lg:py-28">
        {[["Previous", prev], ["Next", next]].map(([label, art]) => { const x = art as typeof prev; return (
          <Link key={label as string} href={`/journal/${x.slug}`} className={`group block border-t border-bucktrout/25 py-8 ${label === "Next" ? "md:text-right" : ""}`}>
            <p className="meta mb-3 text-xs text-muted">{label as string} article</p><p className="font-display text-[28px] leading-[1.1] transition-opacity group-hover:opacity-65 lg:text-[34px]">{x.title}</p>
          </Link>); })}
      </nav>
    </main>
  );
}
