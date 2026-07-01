import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Nykia B Luxury Hair",
  description: "Contact Nykia B Luxury Hair for orders, support, and partnership inquiries.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
