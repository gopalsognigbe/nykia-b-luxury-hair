// Page: Shop — assembly only

import ProductGallery from "@/components/product/ProductGallery";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string }>;
}) {
  const { collection } = await searchParams;

  return (
    <main>
      <ProductGallery initialCollection={collection ?? "all"} />
    </main>
  );
}
