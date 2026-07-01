// Page: Product Detail — assembly only

import AtelierProcess from "@/components/product/AtelierProcess";
import CrossSellGrid from "@/components/product/CrossSellGrid";
import ProductCTA from "@/components/product/ProductCTA";
import ProductImageGallery from "@/components/product/ProductImageGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductSpecs from "@/components/product/ProductSpecs";
import Container from "@/components/ui/Container";
import { getProductBySlug, products } from "@/lib/products";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found | Nykia B Luxury Hair" };
  }

  return {
    title: `${product.name} | Nykia B Luxury Hair`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <Container className="pb-stack-lg pt-stack-md">
        <div className="mb-stack-lg grid grid-cols-1 gap-gutter lg:grid-cols-12">
          <ProductImageGallery product={product} className="lg:col-span-7" />
          <div className="flex flex-col lg:col-span-5 lg:pl-stack-sm">
            <ProductInfo product={product} />
            <ProductSpecs product={product} />
            <ProductCTA product={product} />
          </div>
        </div>
      </Container>
      <AtelierProcess />
      <CrossSellGrid currentProductId={product.id} />
    </main>
  );
}
