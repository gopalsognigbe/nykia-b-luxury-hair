// Page: Hair Care Guide — assembly only

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hair Care Guide | Nykia B Luxury Hair",
  description:
    "Care instructions to maximize the life and beauty of your Nykia B Luxury Hair wig.",
};

const CARE_TIPS = [
  "Gently detangle before and after each use.",
  "Wash using products designed for human hair wigs.",
  "Allow the wig to air dry whenever possible.",
  "Store your wig on a wig stand or in its protective packaging.",
  "Minimize excessive heat styling and always use a heat protectant when appropriate.",
  "Schedule regular maintenance to keep your wig looking its best.",
] as const;

export default function CareGuidePage() {
  return (
    <main>
      <Section className="bg-surface">
        <Container className="max-w-3xl">
          <h1 className="mb-stack-md font-headline text-headline-md text-primary">
            Hair Care Guide
          </h1>
          <p className="mb-stack-lg font-body text-body-lg leading-relaxed text-on-surface">
            Proper care helps maintain the beauty and longevity of your
            handcrafted wig.
          </p>

          <ul className="mb-stack-lg list-disc space-y-stack-sm pl-stack-md font-body text-body-md text-on-surface">
            {CARE_TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>

          <p className="font-body text-body-md text-on-surface">
            Detailed care instructions are included with every order.
          </p>
        </Container>
      </Section>
    </main>
  );
}
