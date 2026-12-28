import { Notice } from "@/components/Notice";
import { ProductGrid } from "@/components/ProductGrid";
import { getProducts } from "@/lib/products";

export default async function Home() {
  const products = await getProducts();

  if (products.length === 0) {
    return (
      <Notice title="No products to show">
        <p>Please check back later.</p>
      </Notice>
    );
  }
  return <ProductGrid products={products} />;
}
