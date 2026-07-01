// Component: Footer — Site Layout

"use client";

import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/icons/SocialIcons";
import Link from "next/link";
import type { FormEvent } from "react";

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const SHOP_LINKS = [
  { href: "/shop", label: "All Wigs" },
  { href: "/shop?collection=raw", label: "The Raw Collection" },
  { href: "/shop?collection=lace", label: "HD Lace Frontals" },
  { href: "/shop?collection=care", label: "Care Essentials" },
  { href: "/medical-collection", label: "Medical Collection" },
] as const;

const CLIENT_CARE_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/consultation", label: "Consultations" },
  { href: "/shipping-policy", label: "Shipping Policy" },
  { href: "/shipping-returns", label: "Return & Refund Policy" },
  { href: "/care-guide", label: "Care Guide" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact Us" },
] as const;

// TODO: Replace placeholder hrefs with real social profile URLs.
const SOCIAL_LINKS = [
  { href: "#", label: "Instagram", icon: InstagramIcon },
  { href: "#", label: "TikTok", icon: TikTokIcon },
  { href: "#", label: "WhatsApp", icon: WhatsAppIcon },
] as const;

function FooterSignup() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-stack-sm">
      <Input
        label="JOIN OUR INSIDER LIST"
        type="email"
        name="email"
        placeholder="Your email address"
        autoComplete="email"
        required
      />
      <Button type="submit" fullWidth>
        Subscribe
      </Button>
    </form>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-surface-variant bg-surface-container-high pt-24 pb-stack-lg">
      <Container>
        <div className="mb-margin-desktop grid grid-cols-1 gap-stack-lg md:grid-cols-4">
          <div>
            <BrandWordmark href="/" className="mb-stack-sm block" />
            <p className="mb-stack-md max-w-xs text-body-md text-on-surface-variant">
              Handcrafted premium wigs, built on trust.
            </p>
            <FooterSignup />
          </div>

          <div>
            <h3 className="mb-stack-sm font-body text-label-md uppercase text-primary">
              Shop
            </h3>
            <ul className="flex flex-col gap-stack-sm">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-on-surface-variant transition-colors hover:text-deep-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-stack-sm font-body text-label-md uppercase text-primary">
              Client Care
            </h3>
            <ul className="flex flex-col gap-stack-sm">
              {CLIENT_CARE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-on-surface-variant transition-colors hover:text-deep-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-stack-sm font-body text-label-md uppercase text-primary">
              Connect
            </h3>
            <div className="flex gap-unit">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full",
                      "border border-outline-variant text-primary transition-all",
                      "hover:border-primary hover:bg-primary hover:text-on-primary",
                    )}
                  >
                    <Icon className="size-stack-sm" aria-hidden />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className={cn(
            "flex flex-col items-center justify-between gap-stack-sm",
            "border-t border-surface-variant pt-stack-md",
            "text-caption text-on-surface-variant md:flex-row",
          )}
        >
          <p>© 2026 Nykia B Luxury Hair. All Rights Reserved.</p>
          <div className="flex gap-gutter">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-conditions"
              className="transition-colors hover:text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
