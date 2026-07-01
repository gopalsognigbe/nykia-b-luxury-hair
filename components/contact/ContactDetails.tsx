// Section: Contact Details — Contact Page

import { MessageCircle } from "lucide-react";

import { buildMailtoUrl, siteConfig, whatsAppUrl } from "@/lib/site-config";

interface ContactDetailsProps {}

const BUSINESS_EMAIL = siteConfig.contactEmail;

const ORDER_SUPPORT_ITEMS = [
  "Your full name",
  "Order number",
  "Email address used for purchase",
  "A brief description of your inquiry",
] as const;

export default function ContactDetails(_props: ContactDetailsProps) {
  return (
    <div className="flex flex-col gap-stack-lg">
      <article className="rounded-lg bg-surface-container-low p-gutter">
        <h2 className="mb-stack-sm font-headline text-headline-sm text-primary">
          Customer Support
        </h2>
        <p className="font-body text-body-md leading-relaxed text-on-surface">
          Please contact us using the contact form on our website or through
          the communication methods listed below.
        </p>
        <div className="mt-stack-md flex flex-col gap-stack-sm border-t border-surface-variant pt-stack-md">
          <a
            href={buildMailtoUrl("Customer Support Inquiry")}
            className="font-body text-body-md text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold hover:decoration-deep-gold"
          >
            {BUSINESS_EMAIL}
          </a>
          <a
            href={whatsAppUrl("Customer Support Inquiry")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-stack-sm font-body text-body-md text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold hover:decoration-deep-gold"
          >
            <MessageCircle className="size-gutter shrink-0" aria-hidden />
            Message us on WhatsApp
          </a>
        </div>
      </article>

      <article className="rounded-lg bg-surface-container-low p-gutter">
        <h2 className="mb-stack-sm font-headline text-headline-sm text-primary">
          Business Hours
        </h2>
        <p className="font-body text-body-md text-on-surface">Monday – Friday</p>
        <p className="font-body text-body-md text-on-surface">9:00 AM – 5:00 PM</p>
        <p className="mt-stack-sm font-body text-body-md text-on-surface-variant">
          (Response times may vary during holidays.)
        </p>
      </article>

      <article className="rounded-lg bg-surface-container-low p-gutter">
        <h2 className="mb-stack-sm font-headline text-headline-sm text-primary">
          Order Support
        </h2>
        <p className="mb-stack-sm font-body text-body-md leading-relaxed text-on-surface">
          For questions regarding existing orders, please include:
        </p>
        <ul className="list-disc space-y-stack-sm pl-stack-md font-body text-body-md text-on-surface">
          {ORDER_SUPPORT_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <article className="rounded-lg bg-surface-container p-gutter">
        <h2 className="mb-stack-sm font-headline text-headline-sm text-primary">
          Business &amp; Partnership Inquiries
        </h2>
        <p className="font-body text-body-md leading-relaxed text-on-surface">
          For wholesale opportunities, collaborations, media requests, or
          business partnerships, please contact us through our business inquiry
          form.
        </p>
      </article>

      <p className="font-body text-body-md leading-relaxed text-on-surface">
        We are committed to providing professional, courteous, and timely
        customer service and will respond as quickly as possible.
      </p>
    </div>
  );
}
