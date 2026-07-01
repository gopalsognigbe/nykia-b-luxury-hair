// Page: Privacy Policy — assembly only

import PrivacyPolicyContent from "@/components/legal/PrivacyPolicyContent";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Nykia B Luxury Hair",
  description: "Privacy Policy for Nykia B Luxury Hair.",
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Section className="bg-surface">
        <Container className="max-w-3xl">
          <PrivacyPolicyContent />
        </Container>
      </Section>
    </main>
  );
}
