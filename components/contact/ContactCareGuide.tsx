// Section: Hair Care Guide — Contact Page (preview strip)

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Link from "next/link";

interface ContactCareGuideProps {}

const CARE_TIPS = [
  "Gently detangle before and after each use.",
  "Wash using products designed for human hair wigs.",
  "Allow the wig to air dry whenever possible.",
  "Store your wig on a wig stand or in its protective packaging.",
  "Minimize excessive heat styling and always use a heat protectant when appropriate.",
  "Schedule regular maintenance to keep your wig looking its best.",
] as const;

export default function ContactCareGuide(_props: ContactCareGuideProps) {
  return (
    <Section className="border-t border-surface-variant bg-surface-container-lowest">
      <Container className="max-w-3xl">
        <div className="mb-stack-md flex items-center gap-stack-md">
          <span className="h-px flex-1 bg-outline-variant" aria-hidden />
          <span className="font-body text-caption uppercase tracking-widest text-on-surface-variant">
            Hair Care Guide
          </span>
          <span className="h-px flex-1 bg-outline-variant" aria-hidden />
        </div>

        <h2 className="mb-stack-sm font-headline text-headline-sm text-primary">
          Hair Care Guide
        </h2>
        <p className="mb-stack-md font-body text-body-md leading-relaxed text-on-surface">
          Proper care helps maintain the beauty and longevity of your
          handcrafted wig.
        </p>

        <ul className="mb-stack-md list-disc space-y-stack-sm pl-stack-md font-body text-body-md text-on-surface">
          {CARE_TIPS.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>

        <p className="font-body text-body-md text-on-surface">
          Detailed care instructions are included with every order.{" "}
          <Link
            href="/care-guide"
            className="text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold hover:decoration-deep-gold"
          >
            View the full care guide
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
