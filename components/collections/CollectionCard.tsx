// Subcomponent: Collection Card — Collections Page

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { getCollectionIcon } from "@/lib/collection-icons";
import type { Collection } from "@/lib/collections";
import Link from "next/link";

export interface CollectionCardProps {
  collection: Collection;
  className?: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function CollectionCardContent({
  collection,
  className,
}: CollectionCardProps) {
  const Icon = getCollectionIcon(collection.icon);

  return (
    <Card
      className={cn(
        "flex min-h-[280px] flex-col overflow-hidden p-0 md:min-h-[400px]",
        "border border-outline-variant transition-all duration-300",
        !collection.comingSoon &&
          "group-hover:-translate-y-0.5 group-hover:shadow-ambient-hover",
        className,
      )}
    >
      <div className="relative aspect-[5/3] w-full shrink-0 overflow-hidden bg-secondary-container">
        {/* Native img — évite le bug de lazy-load next/image sur cette page */}
        <img
          src={collection.image}
          alt={collection.imageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-stack-sm p-gutter">
        <div className="flex flex-wrap items-center gap-stack-sm">
          <Icon className="size-gutter shrink-0 text-deep-gold" aria-hidden />
          <h2 className="font-headline text-headline-sm text-primary">
            {collection.name}
          </h2>
          {collection.comingSoon && <Badge>Coming Soon</Badge>}
        </div>

        <p className="flex-1 font-body text-body-md text-on-surface-variant">
          {collection.longDescription}
        </p>

        {collection.comingSoon ? (
          <Button variant="secondary" disabled className="w-fit">
            Notify Me When Available
          </Button>
        ) : (
          <span
            className={cn(
              "inline-flex w-fit items-center justify-center rounded font-body transition-all duration-200 ease-out",
              "border-0 bg-primary px-gutter py-stack-sm text-label-md text-on-primary",
              "group-hover:scale-105 group-hover:bg-deep-gold",
            )}
          >
            Discover Collection →
          </span>
        )}
      </div>
    </Card>
  );
}

export default function CollectionCard({
  collection,
  className,
}: CollectionCardProps) {
  return (
    <Link href={collection.href} className="group block h-full">
      <CollectionCardContent collection={collection} className={className} />
    </Link>
  );
}
