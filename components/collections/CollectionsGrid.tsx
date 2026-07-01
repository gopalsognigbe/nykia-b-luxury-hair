// Section: Collections Grid — Collections Page

import CollectionCard from "@/components/collections/CollectionCard";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { collections } from "@/lib/collections";

interface CollectionsGridProps {}

export default function CollectionsGrid(_props: CollectionsGridProps) {
  return (
    <Section>
      <Container>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className={collection.comingSoon ? "md:col-span-2" : undefined}
            >
              <CollectionCard collection={collection} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
