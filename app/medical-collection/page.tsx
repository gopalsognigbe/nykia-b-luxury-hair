// Page: Medical Collection — assembly only

import MedicalCollectionClosing from "@/components/medical/MedicalCollectionClosing";
import MedicalCollectionIntro from "@/components/medical/MedicalCollectionIntro";
import MedicalCollectionNotify from "@/components/medical/MedicalCollectionNotify";
import MedicalCollectionPriorities from "@/components/medical/MedicalCollectionPriorities";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medical Wig Collection | Nykia B Luxury Hair",
  description:
    "Premium handcrafted medical wigs — coming soon from Nykia B Luxury Hair.",
};

export default function MedicalCollectionPage() {
  return (
    <main>
      <Section className="bg-surface">
        <Container className="max-w-3xl">
          <MedicalCollectionIntro />
          <MedicalCollectionPriorities />
          <MedicalCollectionClosing />
          <MedicalCollectionNotify />
        </Container>
      </Section>
    </main>
  );
}
