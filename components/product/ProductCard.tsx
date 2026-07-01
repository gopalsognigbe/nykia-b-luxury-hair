// Component: Product Card — Shop / Cross-Sell

import Badge from "@/components/ui/Badge";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";
import Image from "next/image";
import Link from "next/link";

export interface ProductCardProps {
  product: Product;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function ProductCard({ product }: ProductCardProps) {
  const subtitle = `${product.length} ${product.color} · ${product.laceType}`;

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex flex-col gap-stack-sm"
    >
      <div
        className={cn(
          "relative aspect-[4/5] overflow-hidden rounded bg-surface-container-lowest",
          "shadow-ambient transition-shadow duration-500 group-hover:shadow-ambient-hover",
        )}
      >
        <Image
          src={product.images[0]}
          alt={product.imageLabels[0]}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col items-center px-stack-sm text-center">
        {product.badges.length > 0 && (
          <div className="mb-stack-sm flex flex-wrap justify-center gap-unit">
            {product.badges.map((badge) => (
              <Badge key={badge}>{badge}</Badge>
            ))}
          </div>
        )}

        <h2 className="mb-unit font-headline text-headline-sm text-primary transition-colors duration-300 group-hover:text-deep-gold">
          {product.name}
        </h2>

        <p className="mb-stack-sm font-body text-body-md text-on-surface-variant">
          {subtitle}
        </p>

        <p className="mb-stack-sm font-body text-body-md font-bold text-primary">
          {formatPrice(product.price)}
        </p>

        <span
          className={cn(
            "font-body text-label-md uppercase text-primary",
            "border-b border-primary pb-unit transition-colors duration-300",
            "group-hover:border-deep-gold group-hover:text-deep-gold",
          )}
        >
          Quick View
        </span>
      </div>
    </Link>
  );
}
