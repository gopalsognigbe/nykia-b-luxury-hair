// Section: Product Image Gallery — Product Detail Page

"use client";

import type { Product } from "@/lib/products";
import Image from "next/image";
import { useState } from "react";

export interface ProductImageGalleryProps {
  product: Product;
  className?: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function ProductImageGallery({
  product,
  className,
}: ProductImageGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <div className={cn("flex flex-col gap-unit", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container shadow-ambient">
        <Image
          src={product.images[activeImageIndex]}
          alt={product.imageLabels[activeImageIndex]}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

      <div className="flex gap-unit overflow-x-auto pb-unit [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {product.images.map((image, index) => {
          const isActive = activeImageIndex === index;
          return (
            <button
              key={`${product.id}-thumb-${index}`}
              type="button"
              aria-label={`View ${product.imageLabels[index]}`}
              onClick={() => setActiveImageIndex(index)}
              className={cn(
                "relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-lg bg-secondary-container",
                isActive
                  ? "border-2 border-deep-gold"
                  : "border-2 border-transparent hover:border-soft-gold",
              )}
            >
              <Image
                src={image}
                alt={product.imageLabels[index]}
                fill
                sizes="96px"
                className="object-cover object-center"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
