// Section: Product Specs — Product Detail Page

import type { Product } from "@/lib/products";

export interface ProductSpecsProps {
  product: Product;
  className?: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function ProductSpecs({ product, className }: ProductSpecsProps) {
  return (
    <dl
      className={cn(
        "mb-stack-md grid grid-cols-2 gap-x-gutter gap-y-stack-sm",
        className,
      )}
    >
      <div>
        <dt className="mb-unit font-body text-label-md uppercase text-on-surface-variant">
          Length
        </dt>
        <dd className="font-body text-body-md text-primary">{product.length}</dd>
      </div>
      <div>
        <dt className="mb-unit font-body text-label-md uppercase text-on-surface-variant">
          Color
        </dt>
        <dd className="font-body text-body-md text-primary">{product.color}</dd>
      </div>
      <div>
        <dt className="mb-unit font-body text-label-md uppercase text-on-surface-variant">
          Lace Type
        </dt>
        <dd className="font-body text-body-md text-primary">{product.laceType}</dd>
      </div>
      <div>
        <dt className="mb-unit font-body text-label-md uppercase text-on-surface-variant">
          Density
        </dt>
        <dd className="font-body text-body-md text-primary">{product.density}</dd>
      </div>
    </dl>
  );
}
