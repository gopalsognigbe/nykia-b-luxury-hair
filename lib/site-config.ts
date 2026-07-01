// Site-wide configuration — env vars for production deployment

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "PLACEHOLDER_NUMBER";

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "PLACEHOLDER_EMAIL";

export const siteConfig = {
  name: "Nykia B Luxury Hair",
  shortName: "Nykia B",
  description: "Handcrafted premium wigs, built on trust.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsappNumber: WHATSAPP_NUMBER,
  contactEmail: CONTACT_EMAIL,
} as const;

/** Build a WhatsApp deep-link. Set NEXT_PUBLIC_WHATSAPP_NUMBER before launch. */
export function whatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Build a mailto link. Set NEXT_PUBLIC_CONTACT_EMAIL before launch. */
export function buildMailtoUrl(subject?: string): string {
  if (!subject) {
    return `mailto:${CONTACT_EMAIL}`;
  }
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
