import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Nykia B Luxury Hair",
  description:
    "Learn about Nykia B Luxury Hair — premium handcrafted wigs built on trust, quality, and integrity.",
};

function ProseSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-stack-sm">
      <h2 className="font-headline text-headline-sm text-primary">{title}</h2>
      <div className="flex flex-col gap-stack-sm font-body text-body-md text-on-surface-variant [&_li]:ml-gutter [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-unit">
        {children}
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <h1 className="mb-stack-lg font-headline text-headline-md text-primary">
          About Nykia B Luxury Hair
        </h1>

        <div className="flex flex-col gap-stack-lg">
          <div className="flex flex-col gap-stack-sm font-body text-body-md text-on-surface-variant">
            <p>
              At Nykia B Luxury Hair, we believe luxury begins with trust.
            </p>
            <p>
              Nykia B Luxury Hair was created with a simple mission: to provide
              premium handcrafted wigs that customers can purchase with complete
              confidence.
            </p>
            <p>
              Nykia B is committed to handcrafted quality rather than mass
              production. We work with skilled artisans and carefully selected
              production partners to create premium human hair wigs with
              exceptional craftsmanship, attention to detail, and lasting
              beauty. Every wig undergoes quality inspection before shipment.
            </p>
          </div>

          <div className="flex flex-col items-center gap-stack-sm bg-surface-container-low px-stack-md py-16 text-center">
            <h2 className="font-headline text-headline-sm text-deep-gold">
              Our Mission
            </h2>
            <p className="max-w-2xl font-body text-body-lg italic text-on-surface-variant">
              Our mission is to create beautiful handcrafted wigs while
              providing meaningful employment opportunities for skilled artisans
              and delivering exceptional quality to customers around the world.
            </p>
          </div>

          {/*
            OPTIONAL — Production flexibility statement (client to confirm before enabling):
            "Production may take place in different locations depending on artisan availability,
            quality standards, and operational needs. Regardless of location, every Nykia B wig
            is handcrafted and inspected to meet our quality requirements."
          */}

          <ProseSection title="Our Commitment to Quality">
            <p>
              Quality is not simply a feature—it is the foundation of
              everything we do.
            </p>
            <p>
              Our founder&apos;s background in engineering, quality assurance,
              program management, and public service established a mindset
              where precision, consistency, and reliability are never optional.
              Those same principles guide every aspect of Nykia B Luxury Hair.
            </p>
            <p>
              We believe customers deserve to receive exactly what they purchase.
              When someone invests in a premium handcrafted wig, they should
              receive premium quality—from the craftsmanship to the packaging
              and every detail in between.
            </p>
            <p>
              Every wig is carefully inspected before shipment to ensure it
              meets our quality standards. Our goal is to deliver a luxury
              experience from the moment your order is placed until the day it
              arrives at your door.
            </p>
          </ProseSection>

          <ProseSection title="Handcrafted with Purpose">
            <p>
              Every Nykia B Luxury Hair wig is handcrafted by skilled artisans
              using premium-quality materials and techniques refined through
              experience and craftsmanship. Rather than focusing on mass
              production, we focus on attention to detail, consistency, and
              workmanship. Every handcrafted piece reflects the care, pride,
              and expertise of the artisan who created it.
            </p>
          </ProseSection>

          <ProseSection title="More Than a Hair Brand">
            <p>Nykia B Luxury Hair is about more than beautiful hair.</p>
            <p>
              We are committed to creating meaningful economic opportunities by
              partnering with skilled craftspeople and supporting talented
              artisans through meaningful work. We are committed to creating
              opportunities for African artisans and supporting craftsmanship
              through ethical partnerships and professional training. We believe
              successful businesses should create value not only for customers,
              but also for the communities they support.
            </p>
          </ProseSection>

          <ProseSection title="Our Values">
            <p>Everything we do is guided by five core principles:</p>
            <ul>
              <li>
                Quality First – We never compromise on craftsmanship or
                materials.
              </li>
              <li>
                Integrity – We believe customers should receive exactly what
                they expect.
              </li>
              <li>
                Fair &amp; Honest Pricing – Luxury should be built on value,
                transparency, and respect for our customers.
              </li>
              <li>
                Handcrafted Excellence – Every product reflects skilled
                craftsmanship and careful attention to detail.
              </li>
              <li>
                Customer Confidence – We strive to earn your trust with every
                order.
              </li>
            </ul>
          </ProseSection>

          <ProseSection title="Who We Serve">
            <p>
              Nykia B Luxury Hair is designed for women who appreciate
              exceptional craftsmanship, premium quality, and timeless style.
            </p>
            <p>
              Our customers are fashion-conscious individuals who value
              handcrafted products over mass-produced alternatives. They
              understand the difference that quality materials, skilled
              workmanship, and attention to detail make in both appearance and
              long-term value.
            </p>
            <p>
              Whether you&apos;re looking for an elegant everyday style, a
              special occasion look, added confidence, or a premium handcrafted
              wig designed for comfort and beauty, our goal is to provide a
              product you&apos;ll be proud to wear.
            </p>
            <p>
              Our expanding collections also include specialized handcrafted
              solutions designed for women experiencing hair loss or seeking
              premium medical wig options.
            </p>
          </ProseSection>

          <ProseSection title="Serving Customers Worldwide">
            <p>
              Nykia B Luxury Hair proudly serves customers around the world.
            </p>
            <p>
              We currently welcome customers throughout the United States,
              Canada, the United Kingdom, Germany, Ghana, and across West
              Africa, with continued expansion into additional international
              markets.
            </p>
            <p>
              No matter where you live, our commitment remains the same:
              exceptional craftsmanship, dependable service, and luxury without
              compromise.
            </p>
          </ProseSection>

          <ProseSection title="Our Vision">
            <p>We are not striving to become the largest wig company.</p>
            <p>We are striving to become one of the most trusted.</p>
            <p>
              Every handcrafted piece reflects our commitment to quality,
              integrity, and customer satisfaction. We believe true luxury is
              measured by consistency, attention to detail, and the confidence
              our customers feel every time they wear our products.
            </p>
            <p>
              Our greatest hope is that every customer feels beautiful,
              confident, empowered, elegant, and comfortable—knowing they have
              chosen a handcrafted product created with care, purpose, and
              uncompromising quality.
            </p>
            <p>At Nykia B Luxury Hair, quality is more than our standard.</p>
            <p>It is our promise.</p>
          </ProseSection>
        </div>
      </Container>
    </Section>
  );
}
