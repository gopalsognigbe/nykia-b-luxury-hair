// Section: Collections CTA — Collections Page

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

interface CollectionsCTAProps {}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

import { whatsAppUrl } from "@/lib/site-config";

const primaryCtaClasses = cn(
  "inline-flex items-center justify-center rounded font-body transition-all duration-200 ease-out",
  "border-0 bg-surface text-primary hover:scale-105 hover:bg-surface-container-low",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
  "gap-stack-sm px-stack-md py-stack-sm text-body-md",
);

const secondaryCtaClasses = cn(
  "inline-flex items-center justify-center rounded font-body transition-all duration-200 ease-out",
  "border border-on-primary bg-transparent text-on-primary hover:bg-on-primary/10",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
  "gap-stack-sm px-stack-md py-stack-sm text-body-md",
);

export default function CollectionsCTA(_props: CollectionsCTAProps) {
  return (
    <Section className="bg-primary py-stack-lg">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-stack-md text-center">
          <h2 className="font-headline text-headline-md text-on-primary">
            Not sure where to start?
          </h2>
          <p className="font-body text-body-md text-on-primary/70">
            Our team is here to help you find the perfect handcrafted piece.
            Reach out via WhatsApp for a personal consultation.
          </p>
          <div className="flex w-full flex-col gap-stack-sm sm:w-auto sm:flex-row sm:justify-center">
            <Link href="/shop" className={primaryCtaClasses}>
              Browse All Wigs
            </Link>
            <a
              href={whatsAppUrl("Hi! I'd like a personal consultation for a Nykia B wig.")}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryCtaClasses}
            >
              <MessageCircle className="size-gutter" aria-hidden />
              Consult via WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
