// Page: Terms & Conditions — assembly only

import TermsConditionsContent from "@/components/legal/TermsConditionsContent";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Nykia B Luxury Hair",
  description: "Terms and Conditions for Nykia B Luxury Hair.",
};

export default function TermsConditionsPage() {
  return (
    <main>
      <Section className="bg-surface">
        <Container className="max-w-3xl">
          <TermsConditionsContent />
        </Container>
      </Section>
    </main>
  );
}
