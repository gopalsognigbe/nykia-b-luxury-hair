// Section: Shipping Policy — Shipping Policy Page

import PolicySection from "@/components/legal/PolicySection";
import Link from "next/link";

interface ShippingPolicyContentProps {}

const PROCESSING_TIME = [
  "In-stock items are processed within 1–2 business days after payment is received.",
  "Orders placed on weekends or holidays are processed on the next business day.",
  "Custom and made-to-order wigs require additional production time. Estimated production times will be displayed on the product page.",
] as const;

const SHIPPING_LOCATIONS = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "Ghana",
] as const;

const SHIPPING_RATES = [
  "United States: FREE Standard Shipping",
  "Canada: Flat Rate – $20 USD",
  "United Kingdom: Flat Rate – $20 USD",
  "Germany: Flat Rate – $20 USD",
  "Ghana: Flat Rate – $8 USD",
] as const;

const DELIVERY_TIMES = [
  "United States: Approximately 2–5 business days for in-stock items.",
  "Canada: Approximately 5–10 business days.",
  "United Kingdom: Approximately 5–10 business days.",
  "Germany: Approximately 5–10 business days.",
  "Ghana: Approximately 2–5 business days, depending on the destination.",
] as const;

export default function ShippingPolicyContent(_props: ShippingPolicyContentProps) {
  return (
    <>
      <header className="mb-stack-lg">
        <h1 className="mb-stack-sm font-headline text-headline-md text-primary">
          Shipping Policy
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Effective Date: Launch Date
        </p>
        <p className="mt-stack-md font-body text-body-lg leading-relaxed text-on-surface">
          At Nykia B Luxury Hair, every order is carefully inspected and
          packaged before shipment.
        </p>
      </header>

      <div className="flex flex-col gap-stack-md">
        <PolicySection title="Processing Time">
          <ul>
            {PROCESSING_TIME.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </PolicySection>

        <PolicySection title="Shipping Locations">
          <p>We currently ship to:</p>
          <ul>
            {SHIPPING_LOCATIONS.map((location) => (
              <li key={location}>{location}</li>
            ))}
          </ul>
          <p>Additional countries may be added in the future.</p>
        </PolicySection>

        <PolicySection title="Shipping Rates">
          <ul>
            {SHIPPING_RATES.map((rate) => (
              <li key={rate}>{rate}</li>
            ))}
          </ul>
          <p>
            Shipping charges are displayed during checkout before payment is
            completed.
          </p>
        </PolicySection>

        <PolicySection title="Tracking">
          <p>
            Once your order has shipped, you will receive an email containing
            your tracking information.
          </p>
        </PolicySection>

        <PolicySection title="Delivery Times">
          <p>
            Estimated delivery times begin after your order has been processed.
          </p>
          <ul>
            {DELIVERY_TIMES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Custom-made wigs require additional production time before shipping.
            Estimated production times will be displayed on the product page.
          </p>
          <p>
            Delivery times may vary because of customs processing, weather,
            carrier delays, or other circumstances beyond our control.
          </p>
        </PolicySection>

        <PolicySection title="Customs & Import Duties">
          <p>
            International customers are responsible for any customs duties,
            taxes, or import fees required by their country unless otherwise
            stated during checkout.
          </p>
        </PolicySection>

        <PolicySection title="Incorrect Shipping Address">
          <p>Customers are responsible for providing an accurate shipping address.</p>
          <p>
            If an incorrect address is provided, additional shipping charges may
            apply if the package must be reshipped.
          </p>
        </PolicySection>

        <PolicySection title="Lost or Delayed Shipments">
          <p>
            After a package has been accepted by the shipping carrier, delivery
            is the responsibility of the carrier. We will gladly assist customers
            in opening a shipping investigation when necessary.
          </p>
        </PolicySection>

        <PolicySection title="Contact">
          <p>
            For questions regarding shipping, please contact our customer support
            team through the{" "}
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
