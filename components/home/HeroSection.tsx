// Section: Hero — Home Page

import { Container } from "@/components/ui/Container";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const primaryLinkClasses = cn(
  "inline-flex items-center justify-center rounded font-body transition-all duration-200 ease-out",
  "border-0 bg-primary text-on-primary hover:scale-105 hover:bg-deep-gold",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
  "gap-stack-sm px-stack-md py-stack-sm text-body-md",
);

const secondaryLinkClasses = cn(
  "inline-flex items-center justify-center rounded font-body transition-all duration-200 ease-out",
  "border border-primary bg-transparent text-primary hover:bg-surface-container-low",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
  "gap-stack-sm px-stack-md py-stack-sm text-body-md w-full sm:w-auto",
);

import { whatsAppUrl } from "@/lib/site-config";

const HERO_DESKTOP = "/images/hero/hero-desktop.jpg";
const HERO_MOBILE = "/images/hero/hero-mobile.jpg";

export default function HeroSection(_props: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[600px] h-[751px] w-full items-center overflow-hidden bg-surface-container-low md:h-[870px]">
      <Image
        src={HERO_DESKTOP}
        alt="Elegant woman wearing a Nykia B Luxury Hair handcrafted wig"
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-top md:block"
      />
      <Image
        src={HERO_MOBILE}
        alt="Elegant woman wearing a Nykia B Luxury Hair handcrafted wig"
        fill
        priority
        sizes="100vw"
        className="object-cover object-top md:hidden"
      />

      {/* Soft gradient veil — light enough to let the portrait breathe */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-r from-surface/90 from-0% via-surface/25 via-45% to-transparent to-55%"
        aria-hidden
      />
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-t from-surface/15 via-transparent to-transparent"
        aria-hidden
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          <div className="flex flex-col gap-stack-md pt-stack-lg md:col-span-7 md:pt-0 lg:col-span-6">
            <span className="font-body text-label-md uppercase text-deep-gold">
              Handcrafted with Purpose
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-primary md:text-display-lg">
              Unveiling the True You
            </h1>
            <p className="max-w-md font-body text-body-lg text-on-surface-variant">
              Premium handcrafted human hair wigs, individually crafted and
              inspected to meet our quality standards — for women who deserve
              confidence without compromise.
            </p>
            <div className="flex flex-col gap-stack-sm sm:flex-row sm:items-center">
              <Link href="/shop" className={primaryLinkClasses}>
                Shop the Collection
              </Link>
              <a
                href={whatsAppUrl("Hi! I'd like to consult about a Nykia B wig.")}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryLinkClasses}
              >
                <MessageCircle className="size-gutter" aria-hidden />
                Consult via WhatsApp
              </a>
            </div>
            <Link
              href="/consultation"
              className="font-body text-label-md text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold hover:decoration-deep-gold"
            >
              Or learn about our consultation process →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
