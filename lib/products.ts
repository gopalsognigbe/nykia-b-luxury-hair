// Data: Product catalog — single source of truth

import { whatsAppUrl as siteWhatsAppUrl } from "@/lib/site-config";

export type StockStatus = "IN STOCK" | "MADE TO ORDER";

export type ProductCollection = "raw" | "lace" | "bespoke" | "care";

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: ProductCollection;
  length: string;
  color: string;
  texture: string;
  laceType: string;
  density: string;
  price: number;
  badges: string[];
  stockStatus: StockStatus;
  images: string[];
  imageLabels: string[];
  description: string;
}

export interface Accessory {
  id: string;
  name: string;
  price: number;
  image: string;
  imageLabel: string;
  href: string;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "the-amina-unit",
    name: "The Amina Unit",
    collection: "lace",
    length: '22"',
    color: "Natural Black",
    texture: "Straight",
    laceType: "HD Invisible Lace",
    density: "180%",
    price: 450,
    badges: ["HANDMADE"],
    stockStatus: "IN STOCK",
    images: [
      "/images/products/the-amina-unit-front.png",
      "/images/products/the-amina-unit-hairline.png",
      "/images/products/the-amina-unit-lace.png",
      "/images/products/the-amina-unit-texture.png",
    ],
    imageLabels: [
      "The Amina Unit — Front View",
      "The Amina Unit — Hairline Detail",
      "The Amina Unit — Lace Detail",
      "The Amina Unit — Texture Detail",
    ],
    description:
      "A masterpiece of subtle elegance. The Amina Unit offers unparalleled naturalness with its ultra-fine HD invisible lace and meticulous hand-tied construction. Designed for the modern sophisticate seeking a flawless, undetectable hairline.",
  },
  {
    id: "2",
    slug: "the-chloe-bob",
    name: "The Chloe Bob",
    collection: "lace",
    length: '12"',
    color: "Honey Blonde",
    texture: "Bob",
    laceType: "HD Lace",
    density: "150%",
    price: 380,
    badges: ["PRE-PLUCKED"],
    stockStatus: "IN STOCK",
    images: [
      "/images/products/the-chloe-bob-front.png",
      "/images/products/the-chloe-bob-hairline.png",
      "/images/products/the-chloe-bob-lace.png",
      "/images/products/the-chloe-bob-texture.png",
    ],
    imageLabels: [
      "The Chloe Bob — Front View",
      "The Chloe Bob — Hairline Detail",
      "The Chloe Bob — Lace Detail",
      "The Chloe Bob — Texture Detail",
    ],
    description:
      "A sharp 12-inch bob in honey blonde with a meticulously pre-plucked hairline. Effortlessly chic and ready to wear.",
  },
  {
    id: "3",
    slug: "the-sienna-wave",
    name: "The Sienna Wave",
    collection: "bespoke",
    length: '26"',
    color: "Chocolate Brown",
    texture: "Wavy",
    laceType: "HD Lace",
    density: "180%",
    price: 420,
    badges: ["BESPOKE", "WAVY"],
    stockStatus: "MADE TO ORDER",
    images: [
      "/images/products/the-sienna-wave-front.png",
      "/images/products/the-sienna-wave-hairline.png",
      "/images/products/the-sienna-wave-lace.png",
      "/images/products/the-sienna-wave-texture.png",
    ],
    imageLabels: [
      "The Sienna Wave — Front View",
      "The Sienna Wave — Hairline Detail",
      "The Sienna Wave — Lace Detail",
      "The Sienna Wave — Texture Detail",
    ],
    description:
      "A bespoke 26-inch wavy unit in rich chocolate brown. Custom-crafted for volume, movement, and red-carpet elegance.",
  },
  {
    id: "4",
    slug: "the-luxe-straight",
    name: "The Luxe Straight",
    collection: "raw",
    length: '30"',
    color: "Jet Black",
    texture: "Straight",
    laceType: "Premium Silk",
    density: "200%",
    price: 480,
    badges: ["PREMIUM SILK"],
    stockStatus: "IN STOCK",
    images: [
      "/images/products/the-luxe-straight-front.png",
      "/images/products/the-luxe-straight-hairline.png",
      "/images/products/the-luxe-straight-lace.png",
      "/images/products/the-luxe-straight-texture.png",
    ],
    imageLabels: [
      "The Luxe Straight — Front View",
      "The Luxe Straight — Hairline Detail",
      "The Luxe Straight — Lace Detail",
      "The Luxe Straight — Texture Detail",
    ],
    description:
      "A show-stopping 30-inch jet black unit in premium silk. Mirror-like shine and impeccable smoothness for the ultimate statement.",
  },
];

export const accessories: Accessory[] = [
  {
    id: "silk-preservation-kit",
    name: "Silk Preservation Kit",
    price: 65,
    image: "/images/accessories/silk-preservation-kit.png",
    imageLabel: "Silk Preservation Kit — Product Shot",
    href: "/shop?collection=care",
  },
  {
    id: "nykia-b-restoring-serum",
    name: "Nykia B Restoring Serum",
    price: 85,
    image: "/images/accessories/nykia-b-restoring-serum.png",
    imageLabel: "Nykia B Restoring Serum — Product Shot",
    href: "/shop?collection=care",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getAllProducts(): Product[] {
  return products;
}

export function getRelatedProducts(currentSlug: string): Product[] {
  return products.filter((product) => product.slug !== currentSlug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function buildWhatsAppUrl(productName: string): string {
  const message = `Hi! I'd love to know more about ${productName}.`;
  return siteWhatsAppUrl(message);
}

export interface CartLineItem {
  productId: string;
  quantity: number;
}

export function buildCartWhatsAppUrl(items: CartLineItem[]): string {
  const lines = items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product) {
        return null;
      }
      return `• ${product.name} × ${item.quantity}`;
    })
    .filter((line): line is string => line !== null);

  const total = items.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);

  const message = [
    "Hi! I'd like to finalize my order from Nykia B Luxury Hair:",
    "",
    ...lines,
    "",
    `Estimated total: ${formatPrice(total)}`,
  ].join("\n");

  return siteWhatsAppUrl(message);
}
