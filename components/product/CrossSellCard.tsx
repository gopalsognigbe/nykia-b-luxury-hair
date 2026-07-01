// Subcomponent: Cross-Sell Card — Cross-Sell Grid

import Card from "@/components/ui/Card";
import { formatPrice } from "@/lib/products";
import Image from "next/image";
import Link from "next/link";

export interface CrossSellCardProps {
  name: string;
  price: number;
  image: string;
  imageAlt: string;
  href: string;
}

export default function CrossSellCard({
  name,
  price,
  image,
  imageAlt,
  href,
}: CrossSellCardProps) {
  return (
    <Link href={href} className="group flex h-full">
      <Card className="flex h-full w-full flex-col overflow-hidden p-0">
        <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-secondary-container">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-gutter">
          <h3 className="mb-unit min-h-12 font-body text-label-md uppercase leading-snug text-primary">
            {name}
          </h3>
          <p className="mt-auto font-body text-body-md text-on-surface-variant">
            {formatPrice(price)}
          </p>
        </div>
      </Card>
    </Link>
  );
}
