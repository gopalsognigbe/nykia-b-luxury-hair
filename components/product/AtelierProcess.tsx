// Section: Atelier Process — Product Detail Page

import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { Droplet, Fingerprint, Scissors } from "lucide-react";

interface AtelierProcessProps {}

const ATELIER_STEPS = [
  {
    icon: Scissors,
    title: "Precision Cut",
    description:
      "Expertly sheared and shaped by our master stylists for a flawless drape that frames your features.",
  },
  {
    icon: Fingerprint,
    title: "Hand-Tied Canvas",
    description:
      "Individual strands meticulously knotted onto HD invisible lace, creating the illusion of natural growth.",
  },
  {
    icon: Droplet,
    title: "Treatment & Finish",
    description:
      "Conditioned with our signature serum to ensure lasting luster, softness, and vitality.",
  },
] as const;

export default function AtelierProcess(_props: AtelierProcessProps) {
  return (
    <Section className="border-t border-surface-variant py-stack-lg">
      <Container>
        <div className="mb-stack-md text-center">
          <h2 className="mb-unit font-headline text-headline-md text-primary">
            The Atelier Process
          </h2>
          <p className="mx-auto max-w-2xl font-body text-body-md text-on-surface-variant">
            Every unit is a testament to meticulous craftsmanship, born in our
            atelier to ensure absolute perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {ATELIER_STEPS.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="rounded-xl bg-surface-container p-gutter shadow-ambient"
            >
              <div className="mx-auto mb-stack-md flex size-margin-desktop items-center justify-center rounded-full bg-soft-gold text-tertiary">
                <Icon className="size-gutter" aria-hidden />
              </div>
              <h3 className="mb-unit font-headline text-headline-sm text-primary">
                {title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
