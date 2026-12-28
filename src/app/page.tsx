import { Notice } from "@/components/Notice";
import { ProductListing } from "@/components/ProductListing";
import { gridBlocks } from "@/config/gridBlocks";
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
  return <ProductListing products={products} blocks={gridBlocks} />;
}
