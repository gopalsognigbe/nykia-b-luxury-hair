// Section: Product Gallery — Shop Page

"use client";

import ProductCard from "@/components/product/ProductCard";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { shopCollections } from "@/lib/collections";
import { getAllProducts, type Product } from "@/lib/products";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

export interface ProductGalleryProps {
  initialCollection?: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function filterByCollection(
  catalog: Product[],
  collectionSlug: string,
): Product[] {
  if (collectionSlug === "all") {
    return catalog;
  }

  return catalog.filter((product) => product.collection === collectionSlug);
}

export default function ProductGallery({
  initialCollection = "all",
}: ProductGalleryProps) {
  const router = useRouter();
  const allProducts = getAllProducts();

  const activeCollection = useMemo(() => {
    if (initialCollection === "all") {
      return "all";
    }

    const isValid = shopCollections.some(
      (collection) => collection.slug === initialCollection,
    );

    return isValid ? initialCollection : "all";
  }, [initialCollection]);

  const filteredProducts = useMemo(
    () => filterByCollection(allProducts, activeCollection),
    [allProducts, activeCollection],
  );

  const activeCollectionName =
    shopCollections.find((collection) => collection.slug === activeCollection)
      ?.name ?? null;

  function handleCollectionSelect(slug: string) {
    if (slug === "all") {
      router.push("/shop");
      return;
    }

    router.push(`/shop?collection=${slug}`);
  }

  return (
    <>
      <Section className="pb-stack-md pt-stack-lg md:pb-stack-md md:pt-stack-lg">
        <Container>
          <div className="max-w-2xl">
            <h1 className="mb-stack-sm font-headline text-headline-md text-primary">
              {activeCollectionName ?? "The Collection"}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              {activeCollectionName
                ? shopCollections.find((c) => c.slug === activeCollection)
                    ?.longDescription
                : "Explore our curated selection of premium handcrafted wigs — each piece inspected, artisan-made, and ready to elevate your look."}
            </p>
          </div>
        </Container>
      </Section>

      <nav
        aria-label="Collection filters"
        className="sticky top-16 z-40 border-b border-surface-variant bg-surface/95 backdrop-blur-sm"
      >
        <Container className="py-stack-sm">
          <div className="flex gap-stack-sm overflow-x-auto pb-unit [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => handleCollectionSelect("all")}
              className={cn(
                "inline-flex h-10 shrink-0 items-center rounded-full px-gutter",
                "font-body text-label-md text-primary transition-colors",
                activeCollection === "all"
                  ? "bg-inverse-on-surface"
                  : "bg-surface-container-low hover:bg-surface-variant",
              )}
            >
              All
            </button>
            {shopCollections.map((collection) => {
              const isActive = activeCollection === collection.slug;
              return (
                <button
                  key={collection.id}
                  type="button"
                  onClick={() => handleCollectionSelect(collection.slug)}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center rounded-full px-gutter",
                    "font-body text-label-md text-primary transition-colors",
                    isActive
                      ? "bg-inverse-on-surface"
                      : "bg-surface-container-low hover:bg-surface-variant",
                  )}
                >
                  {collection.name}
                </button>
              );
            })}
          </div>
        </Container>
      </nav>

      <Section className="pt-stack-lg">
        <Container>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-gutter gap-y-stack-lg sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="py-stack-lg text-center font-body text-body-md text-on-surface-variant">
              No pieces match this collection. Try another selection or{" "}
              <button
                type="button"
                onClick={() => handleCollectionSelect("all")}
                className="text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold"
              >
                browse all wigs
              </button>
              .
            </p>
          )}
        </Container>
      </Section>
    </>
  );
}
