// Section: Cross-Sell Grid — Product Detail Page

import CrossSellCard from "@/components/product/CrossSellCard";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { Accessory, Product } from "@/lib/products";
import { accessories, getRelatedProducts, products } from "@/lib/products";

export interface CrossSellGridProps {
  currentProductId: string;
}

export default function CrossSellGrid({ currentProductId }: CrossSellGridProps) {
  const currentProduct = products.find((entry) => entry.id === currentProductId);
  const relatedProducts = currentProduct
    ? getRelatedProducts(currentProduct.slug)
    : [];

  const crossSellItems: Array<
    | { type: "product"; item: Product }
    | { type: "accessory"; item: Accessory }
  > = [];

  for (const related of relatedProducts.slice(0, 2)) {
    crossSellItems.push({ type: "product", item: related });
  }
  for (const accessory of accessories) {
    crossSellItems.push({ type: "accessory", item: accessory });
  }

  const items = crossSellItems.slice(0, 4);

  return (
    <Section className="pt-0">
      <Container>
        <h2 className="mb-stack-md font-headline text-headline-md text-primary">
          Complete the Look
        </h2>
        <div className="grid grid-cols-2 items-stretch gap-gutter md:grid-cols-4">
          {items.map((entry) =>
            entry.type === "product" ? (
              <CrossSellCard
                key={entry.item.id}
                name={entry.item.name}
                price={entry.item.price}
                image={entry.item.images[0]}
                imageAlt={entry.item.imageLabels[0]}
                href={`/shop/${entry.item.slug}`}
              />
            ) : (
              <CrossSellCard
                key={entry.item.id}
                name={entry.item.name}
                price={entry.item.price}
                image={entry.item.image}
                imageAlt={entry.item.imageLabel}
                href={entry.item.href}
              />
            ),
          )}
        </div>
      </Container>
    </Section>
  );
}
