import type { Product } from "@/lib/products";
import { useProgressiveList } from "@/lib/useProgressiveList";
import type { GridBlock } from "./blocks";
import { ProductGrid } from "./ProductGrid";
import styles from "./ProgressiveProductGrid.module.css";

const PAGE_SIZE = 8;

/** A product grid that adds more products as the shopper reaches its end. */
export function ProgressiveProductGrid({
  products,
  blocks,
}: {
  products: Product[];
  blocks: GridBlock[];
}) {
  const { visible, hasMore, loadMore, sentinelRef } = useProgressiveList(
    products,
    PAGE_SIZE,
  );

  return (
    <>
      <ProductGrid products={visible} blocks={blocks} hasMore={hasMore} />
      <div className={styles.end}>
        {hasMore ? (
          <button type="button" ref={sentinelRef} onClick={loadMore}>
            Load more products
          </button>
        ) : (
          <p>You’ve reached the end</p>
        )}
      </div>
    </>
  );
}
