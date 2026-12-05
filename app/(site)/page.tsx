import { HeroCarousel } from "@/components/home/HeroCarousel";
import { ShopByRoom, NewArrivals, EditorialBanner, BestSellers, BrandStory, CollectionsShowcase, JournalPreview, NewsletterSection } from "@/components/home/Sections";

export default function Home() {
  return (
    <main id="main">
      <HeroCarousel />
      <ShopByRoom />
      <NewArrivals />
      <EditorialBanner />
      <BestSellers />
      <BrandStory />
      <CollectionsShowcase />
      <JournalPreview />
      <NewsletterSection />
    </main>
  );
}
