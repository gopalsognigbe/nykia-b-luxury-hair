// Page: Shipping Policy — assembly only

import ShippingPolicyContent from "@/components/legal/ShippingPolicyContent";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy | Nykia B Luxury Hair",
  description:
    "Shipping rates, delivery times, and processing information for Nykia B Luxury Hair orders.",
};

export default function ShippingPolicyPage() {
  return (
    <main>
      <Section className="bg-surface">
        <Container className="max-w-3xl">
          <ShippingPolicyContent />
        </Container>
      </Section>
    </main>
  );
}
