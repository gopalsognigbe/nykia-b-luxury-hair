// Section: Collections Hero — Collections Page

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";

interface CollectionsHeroProps {}

export default function CollectionsHero(_props: CollectionsHeroProps) {
  return (
    <Section className="bg-surface-container-low py-stack-lg md:py-stack-lg">
      <Container>
        <div className="mx-auto flex max-w-xl flex-col items-center gap-stack-md text-center">
          <span className="font-body text-label-md uppercase text-deep-gold">
            Handcrafted with Purpose
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-primary md:text-headline-lg">
            Our Collections
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant">
            Every collection tells a story of craftsmanship, integrity, and care.
            Explore our handcrafted range — from premium raw bundles to fully
            bespoke units — each piece made to be worn with confidence.
          </p>
        </div>
      </Container>
    </Section>
  );
}
