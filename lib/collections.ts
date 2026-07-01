// Data: Collections — single source of truth for nav + editorial page

export type CollectionIconName =
  | "Layers"
  | "Gem"
  | "Scissors"
  | "Sparkles"
  | "Heart";

export interface Collection {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  href: string;
  icon: CollectionIconName;
  comingSoon?: boolean;
  image: string;
  imageAlt: string;
}

export const collections: Collection[] = [
  {
    id: "raw",
    slug: "raw",
    name: "The Raw Collection",
    shortDescription: "Premium virgin hair bundles",
    longDescription:
      "Our finest unprocessed virgin hair, ethically sourced and carefully selected for texture consistency, strength, and longevity. The foundation of every Nykia B handcrafted piece.",
    href: "/shop?collection=raw",
    icon: "Layers",
    image: "/images/collections/raw-collection.jpg",
    imageAlt: "Premium raw virgin hair bundle on warm beige background",
  },
  {
    id: "lace",
    slug: "lace",
    name: "HD Lace Frontals",
    shortDescription: "Invisible undetectable lace",
    longDescription:
      "Ultra-thin HD invisible lace that melts seamlessly into any skin tone. Hand-tied strand by strand by our master artisans for a completely undetectable natural hairline.",
    href: "/shop?collection=lace",
    icon: "Gem",
    image: "/images/collections/hd-lace-frontals.jpg",
    imageAlt: "HD lace frontal wig with natural hairline on display",
  },
  {
    id: "bespoke",
    slug: "bespoke",
    name: "Bespoke Wigs",
    shortDescription: "Custom handcrafted units",
    longDescription:
      "Made-to-order wigs crafted to your exact specifications — length, density, texture, color, and cap construction. Every detail tailored to you, every strand placed with intention.",
    href: "/shop?collection=bespoke",
    icon: "Scissors",
    image: "/images/collections/bespoke-wigs.jpg",
    imageAlt: "Custom handcrafted bespoke wig being crafted by artisan",
  },
  {
    id: "care",
    slug: "care",
    name: "Care Essentials",
    shortDescription: "Wig care & maintenance",
    longDescription:
      "Premium care products specifically formulated for handcrafted human hair wigs. Protect your investment and maintain the beauty and longevity of your Nykia B piece.",
    href: "/shop?collection=care",
    icon: "Sparkles",
    image: "/images/collections/care-essentials.jpg",
    imageAlt: "Luxury hair care products on minimal cream background",
  },
  {
    id: "medical",
    slug: "medical",
    name: "Medical Collection",
    shortDescription: "Coming Soon",
    longDescription:
      "Premium handcrafted wigs designed with compassion for women experiencing hair loss due to medical conditions or treatments. Comfort, natural appearance, and dignity — coming soon.",
    href: "/medical-collection",
    icon: "Heart",
    comingSoon: true,
    image: "/images/collections/medical-collection.jpg",
    imageAlt: "Soft natural wig for medical use on elegant display",
  },
];

export const shopCollections = collections.filter(
  (collection) => !collection.comingSoon,
);

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}
