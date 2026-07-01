// Section: Terms & Conditions Content — Terms Page / Privacy strip

import PolicySection from "@/components/legal/PolicySection";
import Link from "next/link";

interface TermsConditionsContentProps {
  showHeading?: boolean;
}

export default function TermsConditionsContent({
  showHeading = true,
}: TermsConditionsContentProps) {
  return (
    <>
      {showHeading && (
        <header className="mb-stack-lg">
          <h1 className="font-headline text-headline-md text-primary">
            Terms &amp; Conditions
          </h1>
        </header>
      )}

      <p className="mb-stack-lg font-body text-body-lg leading-relaxed text-on-surface">
        By accessing and using the Nykia B Luxury Hair website, you agree to
        these Terms &amp; Conditions.
      </p>

      <div className="flex flex-col gap-stack-md">
        <PolicySection title="Products">
          <p>
            We strive to accurately display our products. Because each
            handcrafted wig is unique, slight variations may occur.
          </p>
        </PolicySection>

        <PolicySection title="Pricing">
          <p>
            All prices are subject to change without notice. Promotions and
            discounts cannot be applied retroactively unless required by law.
          </p>
        </PolicySection>

        <PolicySection title="Orders">
          <p>
            We reserve the right to refuse or cancel any order for suspected
            fraud, pricing errors, inventory shortages, or other legitimate
            business reasons.
          </p>
        </PolicySection>

        <PolicySection title="Shipping">
          <p>
            Shipping times are estimates and are not guaranteed. Delays caused
            by shipping carriers, customs authorities, weather, or other
            circumstances beyond our control are not our responsibility.
          </p>
        </PolicySection>

        <PolicySection title="Returns">
          <p>
            Returns are governed by our{" "}
            <Link
              href="/shipping-returns"
              className="text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold hover:decoration-deep-gold"
            >
              Return &amp; Refund Policy
            </Link>
            .
          </p>
        </PolicySection>

        <PolicySection title="Intellectual Property">
          <p>
            All website content, including text, photographs, logos, graphics,
            videos, and product descriptions, is the property of Nykia B Luxury
            Hair and may not be copied or reproduced without written permission.
          </p>
        </PolicySection>

        <PolicySection title="Limitation of Liability">
          <p>
            Our liability is limited to the purchase price of the product
            purchased, to the maximum extent permitted by applicable law.
          </p>
        </PolicySection>

        <PolicySection title="Governing Law">
          <p>
            These Terms &amp; Conditions are governed by the laws applicable to
            the business entity operating the website and any mandatory consumer
            protection laws that apply to the customer&apos;s purchase.
          </p>
        </PolicySection>

        <PolicySection title="Changes">
          <p>
            We reserve the right to update these Terms &amp; Conditions at any
            time. Continued use of the website constitutes acceptance of any
            revisions.
          </p>
        </PolicySection>
      </div>
    </>
  );
}
