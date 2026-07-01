// Page: Return & Refund Policy — assembly only

import ReturnRefundPolicyContent from "@/components/legal/ReturnRefundPolicyContent";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Refund Policy | Nykia B Luxury Hair",
  description:
    "Return and refund policy for Nykia B Luxury Hair orders.",
};

export default function ReturnRefundPolicyPage() {
  return (
    <main>
      <Section className="bg-surface">
        <Container className="max-w-3xl">
          <ReturnRefundPolicyContent />
        </Container>
      </Section>
    </main>
  );
}
