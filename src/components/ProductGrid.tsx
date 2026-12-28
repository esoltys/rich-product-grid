import { arrangeGrid } from "@/lib/arrangeGrid";
import type { Product } from "@/lib/products";
import { useColumnCount } from "@/lib/useColumnCount";
import { Block, type GridBlock } from "./blocks";
import { ProductTile } from "./ProductTile";
import styles from "./ProductGrid.module.css";

/** The server can't measure the page, so it assumes the desktop layout. */
const DESKTOP_COLUMNS = 4;

/** Two of the widest rows: about what is visible when the page opens. */
const INITIALLY_VISIBLE = 2 * DESKTOP_COLUMNS;

/**
 * Products in rows, with full-width blocks after their configured rows.
 * The stylesheet decides how many products fit in a row. `hasMore` says
 * whether more products are on the way.
 */
export function ProductGrid({
  products,
  blocks,
  hasMore,
}: {
  products: Product[];
  blocks: GridBlock[];
  hasMore: boolean;
}) {
  const { columns, gridRef } = useColumnCount(DESKTOP_COLUMNS);
  const items = arrangeGrid(products, blocks, { columns, hasMore });

  return (
    <ul ref={gridRef} className={styles.grid}>
      {items.map((item, index) =>
        item.kind === "block" ? (
          <li key={item.block.id} className={styles.block}>
            <Block block={item.block} />
          </li>
        ) : (
          <li key={item.product.id}>
            <ProductTile
              product={item.product}
              eager={index < INITIALLY_VISIBLE}
            />
          </li>
        ),
      )}
    </ul>
  );
}

/** Stands in for a `ProductGrid` while its products load. */
export function ProductGridSkeleton() {
  return (
    <>
      <p role="status" className="visually-hidden">
        Loading products
      </p>
      <div className={styles.grid} aria-hidden="true">
        {Array.from({ length: INITIALLY_VISIBLE }, (_, index) => (
          <div key={index} className={styles.placeholder} />
        ))}
      </div>
    </>
  );
}
