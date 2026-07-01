// Page: Collections — assembly only

import CollectionsCTA from "@/components/collections/CollectionsCTA";
import CollectionsGrid from "@/components/collections/CollectionsGrid";
import CollectionsHero from "@/components/collections/CollectionsHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collections | Nykia B Luxury Hair",
  description:
    "Explore our handcrafted collections — premium raw hair, HD lace frontals, bespoke custom wigs, care essentials, and our upcoming medical collection.",
};

export default function CollectionsPage() {
  return (
    <main>
      <CollectionsHero />
      <CollectionsGrid />
      <CollectionsCTA />
    </main>
  );
}
