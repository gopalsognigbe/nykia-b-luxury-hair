// Component: Collections Nav Links — Layout (mobile accordion)

"use client";

import Badge from "@/components/ui/Badge";
import { getCollectionIcon } from "@/lib/collection-icons";
import { collections } from "@/lib/collections";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export interface CollectionsMobileNavProps {
  onNavigate?: () => void;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function CollectionsMobileNav({
  onNavigate,
}: CollectionsMobileNavProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <li>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((open) => !open)}
        className={cn(
          "flex w-full items-center justify-between font-body text-label-md uppercase text-primary",
          "transition-colors hover:text-deep-gold",
        )}
      >
        Collections
        <ChevronDown
          className={cn(
            "size-gutter shrink-0 transition-transform duration-200",
            expanded && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {expanded && (
        <ul className="mt-stack-sm flex flex-col gap-stack-sm border-l border-outline-variant pl-stack-sm">
          {collections.map((collection) => {
            const Icon = getCollectionIcon(collection.icon);

            return (
              <li key={collection.id}>
                <Link
                  href={collection.href}
                  className="group flex items-center gap-stack-sm py-unit transition-colors hover:text-deep-gold"
                  onClick={onNavigate}
                >
                  <Icon
                    className="size-unit shrink-0 text-deep-gold"
                    aria-hidden
                  />
                  <span className="flex min-w-0 flex-1 flex-col gap-unit">
                    <span className="flex flex-wrap items-center gap-unit font-body text-label-md uppercase text-primary group-hover:text-deep-gold">
                      {collection.name}
                      {collection.comingSoon && (
                        <Badge className="py-0">Coming Soon</Badge>
                      )}
                    </span>
                    <span className="font-body text-caption normal-case text-on-surface-variant">
                      {collection.shortDescription}
                    </span>
                  </span>
                  <ChevronRight
                    className="size-unit shrink-0 text-on-surface-variant"
                    aria-hidden
                  />
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/collections"
              className="flex items-center gap-stack-sm py-unit font-body text-label-md uppercase text-deep-gold transition-colors hover:text-primary"
              onClick={onNavigate}
            >
              View All Collections
              <ChevronRight className="size-unit" aria-hidden />
            </Link>
          </li>
        </ul>
      )}
    </li>
  );
}

export default CollectionsMobileNav;
