import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { faqItems } from "@/lib/faq";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | Nykia B Luxury Hair",
  description:
    "Frequently asked questions about orders, shipping, returns, and care for Nykia B Luxury Hair wigs.",
};

export default function FaqPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <h1 className="mb-stack-lg font-headline text-headline-md text-primary">
          Frequently Asked Questions (FAQ)
        </h1>
        <Accordion items={faqItems} />
      </Container>
    </Section>
  );
}
