// Section: Product Info — Product Detail Page

import Badge from "@/components/ui/Badge";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

export interface ProductInfoProps {
  product: Product;
  className?: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function ProductInfo({ product, className }: ProductInfoProps) {
  return (
    <div className={cn("flex flex-col pt-stack-sm lg:pt-stack-md", className)}>
      <div className="mb-stack-sm flex flex-wrap gap-unit">
        {product.badges.map((badge) => (
          <Badge key={badge}>{badge}</Badge>
        ))}
        <Badge className="gap-unit bg-surface-container-high">
          <span
            className={cn(
              "size-unit rounded-full",
              product.stockStatus === "IN STOCK"
                ? "bg-deep-gold"
                : "bg-tertiary-container",
            )}
            aria-hidden
          />
          {product.stockStatus}
        </Badge>
      </div>

      <h1 className="mb-unit font-headline text-headline-md text-primary">
        {product.name}
      </h1>

      <p className="mb-stack-md font-headline text-headline-sm text-deep-gold">
        {formatPrice(product.price)}
      </p>

      <div className="mb-stack-md h-px w-full bg-surface-variant" />

      <p className="mb-stack-md font-body text-body-md leading-relaxed text-on-surface-variant">
        {product.description}
      </p>
    </div>
  );
}
