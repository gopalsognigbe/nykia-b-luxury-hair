// Section: Return & Refund Policy — Return Policy Page

import PolicySection from "@/components/legal/PolicySection";
import Link from "next/link";

interface ReturnRefundPolicyContentProps {}

const RETURN_REQUIREMENTS = [
  "Be unworn.",
  "Be unwashed.",
  "Be unaltered.",
  "Be free of odors, makeup, perfume, or styling products.",
  "Include all original packaging, tags, and accessories.",
] as const;

export default function ReturnRefundPolicyContent(
  _props: ReturnRefundPolicyContentProps,
) {
  return (
    <>
      <header className="mb-stack-lg">
        <h1 className="mb-stack-sm font-headline text-headline-md text-primary">
          Return &amp; Refund Policy
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Effective Date: Launch Date
        </p>
        <p className="mt-stack-md font-body text-body-lg leading-relaxed text-on-surface">
          Your satisfaction is important to us. Due to the hygienic nature of
          human hair products, returns are subject to the following conditions.
        </p>
      </header>

      <div className="flex flex-col gap-stack-md">
        <PolicySection title="Return Eligibility">
          <p>
            Returns are accepted within 7 calendar days of the delivery date.
          </p>
          <p>To qualify for a return, the item must:</p>
          <ul>
            {RETURN_REQUIREMENTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>Items that do not meet these requirements may be refused.</p>
        </PolicySection>

        <PolicySection title="Custom Orders">
          <p>
            Custom-made wigs, personalized orders, medical customizations, and
            special-order products are final sale and cannot be returned unless
            they arrive with a verified manufacturing defect.
          </p>
        </PolicySection>

        <PolicySection title="International Orders">
          <p>International orders are generally considered final sale.</p>
          <p>
            If an item arrives damaged, defective, or the incorrect product is
            received, customers must contact us within 72 hours of delivery and
            provide photographs so we can review the issue.
          </p>
        </PolicySection>

        <PolicySection title="Damaged or Incorrect Items">
          <p>
            If we shipped the wrong item or your order arrived with a verified
            manufacturing defect, we will work with you to provide a replacement,
            repair, or refund when appropriate.
          </p>
        </PolicySection>

        <PolicySection title="Refunds">
          <p>
            Approved refunds will be issued to the original payment method after
            the returned item has been received and inspected.
          </p>
          <p>
            Original shipping charges are non-refundable unless the return
            resulted from our error.
          </p>
        </PolicySection>

        <PolicySection title="Return Shipping">
          <p>
            Unless the return is due to our mistake or a verified product
            defect, customers are responsible for return shipping costs.
          </p>
          <p>
            We recommend using a trackable shipping service for all returns.
          </p>
        </PolicySection>

        <PolicySection title="Contact">
          <p>
            To request a return, please contact our customer support team
            through the{" "}
            <Link
              href="/contact"
              className="text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold hover:decoration-deep-gold"
            >
              Contact page
            </Link>{" "}
            on our website before returning any merchandise.
          </p>
        </PolicySection>
      </div>
    </>
  );
}
