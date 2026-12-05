import { StubPage } from "@/components/ui/StubPage";
import { collections } from "@/data/seed/content";

export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));
export default function Page() {
  return <StubPage title="Collection" />;
}
