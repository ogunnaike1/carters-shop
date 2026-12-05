import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { parseShopQuery, queryProducts, getFacets, PAGE_SIZE } from "@/lib/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FilterPanel, MobileFilters, SortSelect, ActiveFilters } from "@/components/shop/ShopControls";

export const metadata: Metadata = { title: "Shop", description: "Vases, lamps, bowls, textiles and more: the full Carter's Shop collection." };

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const q = parseShopQuery(sp);
  const { items, total } = queryProducts(q);
  const facets = getFacets();
  const params = new URLSearchParams(Object.entries(sp).flatMap(([k, v]) => (typeof v === "string" && k !== "page" ? [[k, v]] : [])));
  const next = new URLSearchParams(params); next.set("page", String(q.page + 1));
  const title = q.type ?? q.room ?? (q.q ? `Results for “${q.q}”` : "All products");

  return (
    <main id="main" className="mx-auto max-w-[1440px] px-5 pb-24 pt-10 md:px-10 lg:px-16 lg:pb-40 lg:pt-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <header className="mb-10 mt-6 grid gap-6 lg:mb-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7"><h1 className="font-display text-[48px] leading-none lg:text-[84px]">{title}</h1></div>
        <p className="max-w-[420px] text-[15px] leading-[1.7] text-body lg:col-span-5 lg:justify-self-end">Vases, lamps, bowls and textiles, chosen for their material and proportion. Filter by room, type, colour or price.</p>
      </header>

      <div className="lg:grid lg:grid-cols-[250px_1fr] lg:gap-16">
        <Suspense fallback={null}><FilterPanel facets={facets} /></Suspense>
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <p className="meta text-muted" role="status">{total} {total === 1 ? "product" : "products"}</p>
            <div className="flex flex-wrap items-center gap-3">
              <form action="/shop" role="search" className="flex">
                {[...params].filter(([k]) => k !== "q").map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
                <label className="sr-only" htmlFor="shop-q">Search within results</label>
                <input id="shop-q" name="q" defaultValue={q.q} placeholder="Search products" className="h-12 w-44 border border-line bg-white px-4 text-[15px] md:w-56" />
                <button className="h-12 border border-l-0 border-bucktrout px-4 text-sm hover:bg-bucktrout hover:text-pearl">Search</button>
              </form>
              <Suspense fallback={null}><SortSelect /></Suspense>
              <Suspense fallback={null}><MobileFilters facets={facets} count={total} /></Suspense>
            </div>
          </div>
          <Suspense fallback={null}><ActiveFilters /></Suspense>

          {items.length === 0 ? (
            <div className="py-20">
              <h2 className="mb-3 font-display text-4xl">Nothing matches just yet.</h2>
              <p className="mb-8 max-w-[440px] text-body">Try removing a filter, or start from one of these.</p>
              <ul className="flex flex-wrap gap-3">{["Vases", "Table Lamps", "Throw Pillows", "Mirrors"].map((t) => <li key={t}><Link href={`/shop?type=${encodeURIComponent(t)}`} className="meta flex min-h-11 items-center border border-bucktrout px-4 text-sm hover:bg-bucktrout hover:text-pearl">{t}</Link></li>)}</ul>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-6 md:gap-y-12">
              {items.map((p) => <ProductCard key={p.id} product={p} sizes="(min-width:1024px) 25vw, 50vw" />)}
            </div>
          )}

          {total > 0 && (
            <div className="mt-16 flex flex-col items-center gap-4">
              <p className="meta text-muted">Showing {items.length} of {total}</p>
              {items.length < total && <Link href={`/shop?${next}`} scroll={false} className="flex h-14 items-center border border-bucktrout px-10 text-[15px] transition-colors hover:bg-bucktrout hover:text-pearl">Load more</Link>}
              <span className="sr-only">{PAGE_SIZE} per batch</span>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
