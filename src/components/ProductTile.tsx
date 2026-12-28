import Image from "next/image";
import type { Product } from "@/lib/products";
import { Rating } from "./Rating";
import styles from "./ProductTile.module.css";

const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/**
 * One product, filling the height it is given.
 * Set `eager` when the tile is visible as soon as the page opens.
 */
export function ProductTile({
  product,
  eager = false,
}: {
  product: Product;
  eager?: boolean;
}) {
  return (
    <article className={styles.tile}>
      <div className={styles.media}>
        {/* The title below already names the product. */}
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 75rem) 18rem, (min-width: 60rem) 25vw, (min-width: 40rem) 33vw, 50vw"
          loading={eager ? "eager" : "lazy"}
        />
      </div>
      <h2 className={styles.title}>{product.title}</h2>
      <p className={styles.price}>{price.format(product.price)}</p>
      <Rating {...product.rating} />
      <button type="button" className={styles.action}>
        Add to Cart<span className="visually-hidden">: {product.title}</span>
      </button>
    </article>
  );
}
