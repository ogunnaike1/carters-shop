import type { Metadata } from "next";
import Link from "next/link";
import { articles, articleCategories } from "@/data/seed/journal";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = { title: "Journal", description: "Ideas for styling, living and choosing well." };

const fmt = (d: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));

export default async function JournalPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const list = category ? articles.filter((a) => a.category === category) : articles;
  const [feature, ...rest] = list;
  const chip = (active: boolean) => `meta flex min-h-11 items-center border px-4 text-[13px] transition-colors ${active ? "border-bucktrout bg-bucktrout text-pearl" : "border-bucktrout/40 hover:border-bucktrout"}`;
  return (
    <main id="main" className="mx-auto max-w-[1440px] px-5 pb-24 pt-10 md:px-10 lg:px-16 lg:pb-40 lg:pt-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Journal" }]} />
      <Reveal className="mb-10 mt-6 lg:mb-16"><h1 className="mb-4 font-display text-[48px] leading-none lg:text-[84px]">Ideas for a warmer home</h1><p className="max-w-[480px] text-[15px] leading-[1.7] text-body">Notes on styling, light, texture and choosing well.</p></Reveal>
      <nav aria-label="Filter by category" className="mb-12 flex flex-wrap gap-2 lg:mb-16">
        <Link href="/journal" aria-current={!category} className={chip(!category)}>All</Link>
        {articleCategories.map((c) => <Link key={c} href={`/journal?category=${c}`} aria-current={category === c} className={chip(category === c)}>{c}</Link>)}
      </nav>

      {feature && (
        <Link href={`/journal/${feature.slug}`} className="tile group mb-16 grid gap-6 lg:mb-28 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="relative h-[300px] overflow-hidden lg:col-span-8 lg:h-[600px]" style={{ background: feature.tone }}><div className="zt absolute inset-0"><Photo slot={`journal-${feature.slug}`} tone={feature.tone} label={feature.photo} sizes="(min-width:1024px) 60vw, 100vw" /></div></div>
          <div className="lg:col-span-4"><p className="meta mb-4 text-xs text-muted">{feature.category} · {feature.readMins} min read · {fmt(feature.date)}</p><h2 className="mb-4 font-display text-[36px] leading-[1.04] lg:text-[52px]">{feature.title}</h2><p className="mb-6 max-w-[380px] text-[15px] leading-[1.7] text-body">{feature.excerpt}</p><span className="link-draw text-[15px] font-medium">Read the article</span></div>
        </Link>
      )}

      {rest.length > 0 && (
        <Reveal stagger className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <Link key={a.slug} href={`/journal/${a.slug}`} className="tile block">
              <div className="relative h-[280px] overflow-hidden" style={{ background: a.tone }}><div className="zt absolute inset-0"><Photo slot={`journal-${a.slug}`} tone={a.tone} label={a.photo} sizes="(min-width:1024px) 33vw, 100vw" arch="left" /></div></div>
              <p className="meta mb-2 mt-5 text-xs text-muted">{a.category} · {a.readMins} min read</p>
              <h2 className="mb-2 font-display text-[30px] leading-[1.05]">{a.title}</h2>
              <p className="text-[15px] leading-[1.65] text-body">{a.excerpt}</p>
            </Link>
          ))}
        </Reveal>
      )}
      {list.length === 0 && <p className="text-body">No articles in this category yet.</p>}
    </main>
  );
}
