// Page: Home — assembly only

import BrandStoryStrip from "@/components/home/BrandStoryStrip";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import HeroSection from "@/components/home/HeroSection";
import NewsletterBand from "@/components/home/NewsletterBand";
import ValuesStrip from "@/components/home/ValuesStrip";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedCollections />
      <BrandStoryStrip />
      <ValuesStrip />
      <NewsletterBand />
    </main>
  );
}
