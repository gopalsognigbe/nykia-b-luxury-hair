// Section: Brand Story — Home Page

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Image from "next/image";
import Link from "next/link";

interface BrandStoryStripProps {}

const textLinkClasses =
  "inline-flex font-body text-label-md text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold hover:decoration-deep-gold";

const STORY_IMAGE = "/images/brand/artisan-hands.jpg";

export default function BrandStoryStrip(_props: BrandStoryStripProps) {
  return (
    <Section className="bg-surface-container-lowest">
      <Container>
        <div className="grid grid-cols-1 items-center gap-stack-lg lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-ambient">
            <Image
              src={STORY_IMAGE}
              alt="Artisan carefully inspecting a handcrafted lace wig cap"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col gap-stack-md">
            <h2 className="font-headline text-headline-md text-primary">
              Built on Trust
            </h2>
            <div className="flex flex-col gap-stack-sm font-body text-body-md text-on-surface-variant">
              <p>
                Nykia B Luxury Hair creates premium handcrafted human hair wigs
                made by skilled artisans using carefully selected materials.
                Every wig is individually crafted, inspected, and finished to
                meet our quality standards before reaching our customers.
              </p>
              <p>
                We believe true luxury is measured by consistency,
                craftsmanship, and the confidence you feel every time you wear
                our pieces.
              </p>
              <p>
                We&apos;re not trying to be the biggest wig company. We&apos;re
                striving to be one of the most trusted.
              </p>
            </div>
            <Link href="/about" className={textLinkClasses}>
              Read our full story →
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
