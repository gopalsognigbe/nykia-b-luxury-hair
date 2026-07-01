// Page: Contact — assembly only

import ContactCareGuide from "@/components/contact/ContactCareGuide";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactFormSection from "@/components/contact/ContactFormSection";
import ContactIntro from "@/components/contact/ContactIntro";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function ContactPage() {
  return (
    <main>
      <Section className="bg-surface">
        <Container className="max-w-5xl">
          <ContactIntro />
          <div className="grid grid-cols-1 gap-stack-lg lg:grid-cols-2 lg:items-start">
            <ContactFormSection />
            <ContactDetails />
          </div>
        </Container>
      </Section>
      <ContactCareGuide />
    </main>
  );
}
