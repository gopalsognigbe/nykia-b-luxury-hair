// Component: Mobile Navigation — Layout

import CollectionsMobileNav from "@/components/layout/CollectionsMobileNav";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { MessageCircle, X } from "lucide-react";
import Link from "next/link";

export interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  shopCtaClasses: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/consultation", label: "Consultation" },
  { href: "/about", label: "About Us" },
] as const;

export default function MobileNav({
  isOpen,
  onClose,
  shopCtaClasses,
}: MobileNavProps) {
  return (
    <div
      id="mobile-nav"
      className={cn(
        "fixed inset-0 z-40 md:hidden",
        isOpen ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className={cn(
          "absolute inset-0 bg-primary/20 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0",
        )}
        aria-label="Close menu"
        onClick={onClose}
      />

      <nav
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-sm flex-col",
          "bg-surface px-margin-mobile pb-stack-lg pt-stack-lg shadow-ambient",
          "transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
        aria-label="Mobile navigation"
      >
        <div className="mb-stack-lg flex items-center justify-between">
          <BrandWordmark href="/" compact className="pointer-events-none" />
          <button
            type="button"
            className="p-unit text-primary"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X className="size-gutter" aria-hidden />
          </button>
        </div>

        <ul className="flex flex-col gap-stack-md">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-body text-label-md uppercase text-primary transition-colors hover:text-deep-gold"
                onClick={onClose}
              >
                {link.label}
              </Link>
            </li>
          ))}

          <CollectionsMobileNav onNavigate={onClose} />

          <li>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-stack-sm font-body text-label-md uppercase text-primary transition-colors hover:text-deep-gold"
              onClick={onClose}
            >
              <MessageCircle className="size-unit" aria-hidden />
              Consult via WhatsApp
            </Link>
          </li>
        </ul>

        <div className="mt-auto pt-stack-lg">
          <Link
            href="/shop"
            className={cn(shopCtaClasses, "w-full justify-center")}
            onClick={onClose}
          >
            Shop Now
          </Link>
        </div>
      </nav>
    </div>
  );
}
