import { StubPage } from "@/components/ui/StubPage";
import { getAllProducts, getProductBySlug } from "@/lib/data/products";
import { notFound } from "next/navigation";

export const generateStaticParams = () => getAllProducts().map((p) => ({ slug: p.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) notFound();
  return <StubPage title={p.name} note="The full product page is part of the next build phase." />;
}
