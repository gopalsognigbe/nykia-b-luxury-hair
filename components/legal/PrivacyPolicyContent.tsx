// Section: Privacy Policy Content — Privacy Policy Page

import PolicySection from "@/components/legal/PolicySection";
import Link from "next/link";

interface PrivacyPolicyContentProps {}

const COLLECTED_INFO = [
  "Name",
  "Billing and shipping address",
  "Email address",
  "Telephone number",
  "Payment information (processed securely by our payment providers)",
  "Order history",
  "Communications with our customer support team",
] as const;

const USE_OF_INFO = [
  "Process and fulfill your orders",
  "Provide customer support",
  "Send order confirmations and shipping updates",
  "Improve our products and services",
  "Detect and prevent fraud",
  "Comply with applicable laws and regulations",
] as const;

export default function PrivacyPolicyContent(_props: PrivacyPolicyContentProps) {
  return (
    <>
      <header className="mb-stack-lg">
        <h1 className="mb-stack-sm font-headline text-headline-md text-primary">
          Privacy Policy
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Effective Date: Launch Date
        </p>
        <p className="mt-stack-md font-body text-body-lg leading-relaxed text-on-surface">
          At Nykia B Luxury Hair, we value your privacy and are committed to
          protecting your personal information.
        </p>
      </header>

      <div className="flex flex-col gap-stack-md">
        <PolicySection title="Information We Collect">
          <p>When you place an order or contact us, we may collect:</p>
          <ul>
            {COLLECTED_INFO.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </PolicySection>

        <PolicySection title="How We Use Your Information">
          <p>Your information is used to:</p>
          <ul>
            {USE_OF_INFO.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </PolicySection>

        <PolicySection title="Payment Security">
          <p>
            We do not store your payment card information. All payments are
            processed through secure third-party payment providers.
          </p>
        </PolicySection>

        <PolicySection title="Cookies">
          <p>
            Our website may use cookies and similar technologies to improve
            your browsing experience, remember your preferences, and analyze
            website performance.
          </p>
        </PolicySection>

        <PolicySection title="Marketing Communications">
          <p>
            You may receive promotional emails if you choose to subscribe. You
            may unsubscribe at any time using the link provided in our emails.
          </p>
        </PolicySection>

        <PolicySection title="Data Protection">
          <p>
            We take reasonable administrative, technical, and physical measures
            to safeguard your personal information against unauthorized access,
            disclosure, or misuse.
          </p>
        </PolicySection>

        <PolicySection title="Third-Party Services">
          <p>
            We may use trusted third-party providers for payment processing,
            shipping, analytics, email communications, and website hosting.
            These providers receive only the information necessary to perform
            their services.
          </p>
        </PolicySection>

        <PolicySection title="Your Rights">
          <p>
            Depending on your location, you may have the right to request access
            to, correction of, or deletion of your personal information, subject
            to applicable law.
          </p>
        </PolicySection>

        <PolicySection title="Contact">
          <p>
            If you have questions regarding this Privacy Policy, please contact
            us through the{" "}
            <Link
              href="/contact"
              className="text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold hover:decoration-deep-gold"
            >
              Contact page
            </Link>{" "}
            on our website.
          </p>
        </PolicySection>
      </div>
    </>
  );
}
