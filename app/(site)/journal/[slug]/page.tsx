import { StubPage } from "@/components/ui/StubPage";
import { journal } from "@/data/seed/content";

export const generateStaticParams = () => journal.map((j) => ({ slug: j.slug }));
export default function Page() {
  return <StubPage title="Journal article" />;
}
