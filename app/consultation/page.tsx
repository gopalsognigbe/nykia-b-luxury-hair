// Page: Consultation — assembly only

import ConsultationHero from "@/components/consultation/ConsultationHero";
import ConsultationOptions from "@/components/consultation/ConsultationOptions";
import CustomWigForm from "@/components/consultation/CustomWigForm";
import HowItWorks from "@/components/consultation/HowItWorks";
import TrustStrip from "@/components/consultation/TrustStrip";
import WhatWeDiscuss from "@/components/consultation/WhatWeDiscuss";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consultation | Nykia B Luxury Hair",
  description:
    "Not sure which wig is right for you? Our team guides you personally — from texture and length to lace type and budget. Start your free consultation today.",
};

export default function ConsultationPage() {
  return (
    <main>
      <ConsultationHero />
      <HowItWorks />
      <WhatWeDiscuss />
      <ConsultationOptions />
      <CustomWigForm />
      <TrustStrip />
    </main>
  );
}
