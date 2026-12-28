import type { Product } from "@/lib/products";
import { ProductTile } from "./ProductTile";
import styles from "./ProductGrid.module.css";

/** Two of the widest rows: about what is visible when the page opens. */
const INITIALLY_VISIBLE = 8;

/** Products in rows. The stylesheet decides how many fit in each row. */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className={styles.grid}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductTile product={product} eager={index < INITIALLY_VISIBLE} />
        </li>
      ))}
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
