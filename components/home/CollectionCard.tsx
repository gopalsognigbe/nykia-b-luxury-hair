// Subcomponent: Collection Card — Featured Collections

import Card from "@/components/ui/Card";
import Image from "next/image";
import Link from "next/link";

export interface CollectionCardProps {
  title: string;
  href: string;
  image: string;
  imageAlt: string;
}

export default function CollectionCard({
  title,
  href,
  image,
  imageAlt,
}: CollectionCardProps) {
  return (
    <Link href={href} className="group flex h-full">
      <Card className="flex h-full w-full flex-col overflow-hidden p-0">
        <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-secondary-container">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-gutter">
          <h3 className="mb-stack-sm min-h-16 font-headline text-headline-sm leading-8 text-primary">
            {title}
          </h3>
          <span className="mt-auto font-body text-label-md text-deep-gold transition-colors group-hover:text-primary">
            Discover →
          </span>
        </div>
      </Card>
    </Link>
  );
}
