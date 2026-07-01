// Section: Consultation Hero — Consultation Page

import { Container } from "@/components/ui/Container";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ConsultationHeroProps {}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const HERO_IMAGE = "/images/consultation/consultation-hero.jpg";
const HERO_ALT =
  "Personal Nykia B Luxury Hair consultation — find your perfect piece";

import { whatsAppUrl } from "@/lib/site-config";

const primaryCtaClasses = cn(
  "inline-flex w-full items-center justify-center rounded font-body transition-all duration-200 ease-out sm:w-auto",
  "border-0 bg-primary text-on-primary hover:scale-105 hover:bg-deep-gold",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
  "gap-stack-sm px-stack-md py-stack-sm text-body-md",
);

const secondaryCtaClasses = cn(
  "inline-flex w-full items-center justify-center rounded font-body transition-all duration-200 ease-out sm:w-auto",
  "border border-primary bg-transparent text-primary hover:bg-surface-container-low",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
  "gap-stack-sm px-stack-md py-stack-sm text-body-md",
);

export default function ConsultationHero(_props: ConsultationHeroProps) {
  return (
    <section className="bg-surface py-stack-lg md:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-stack-lg lg:grid-cols-2">
          <div className="flex flex-col gap-stack-md">
            <span className="font-body text-label-md uppercase text-deep-gold">
              Personal Consultation
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-primary md:text-headline-lg">
              Find Your Perfect Piece
            </h1>
            <p className="max-w-md font-body text-body-lg text-on-surface-variant">
              Every woman is unique. So is every Nykia B wig. Whether you&apos;re
              looking for your first handcrafted unit or adding to your
              collection, our team is here to guide you — personally, patiently,
              and with no pressure.
            </p>
            <div className="flex flex-col gap-stack-sm">
              <a
                href={whatsAppUrl("Hi! I'd love to start a consultation for a Nykia B wig.")}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryCtaClasses}
              >
                <MessageCircle className="size-gutter" aria-hidden />
                Start Your Consultation
              </a>
              <Link href="/shop" className={secondaryCtaClasses}>
                Browse the Collection
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-secondary-container md:aspect-auto md:h-full md:min-h-[480px]">
            <Image
              src={HERO_IMAGE}
              alt={HERO_ALT}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
