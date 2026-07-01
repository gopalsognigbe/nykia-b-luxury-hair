// Section: Featured Collections — Home Page

import CollectionCard from "@/components/home/CollectionCard";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { shopCollections } from "@/lib/collections";

interface FeaturedCollectionsProps {}

export default function FeaturedCollections(_props: FeaturedCollectionsProps) {
  return (
    <Section className="bg-surface">
      <Container>
        <div className="mb-stack-lg flex flex-col items-center text-center">
          <h2 className="mb-stack-sm font-headline text-headline-md text-primary">
            Featured Collections
          </h2>
          <div className="h-px w-gutter bg-tertiary-container" />
        </div>

        <div className="grid grid-cols-2 items-stretch gap-gutter lg:grid-cols-4">
          {shopCollections.map((collection) => (
            <CollectionCard
              key={collection.id}
              title={collection.name}
              href={collection.href}
              image={collection.image}
              imageAlt={collection.imageAlt}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
