"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid, ProductGridSkeleton } from "./ProductGrid";
import styles from "./ProductListing.module.css";

/** A product grid that shoppers can narrow to one category. */
export function ProductListing({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<string | null>(null);

  // Taken from the products themselves, so every category has at least one match.
  const categories = [...new Set(products.map((p) => p.category))].sort();
  const matching =
    category === null
      ? products
      : products.filter((product) => product.category === category);

  return (
    <>
      <div className={styles.toolbar}>
        <CategoryFilter
          categories={categories}
          selected={category}
          onChange={setCategory}
        />
        <p role="status" className={styles.count}>
          {matching.length} {matching.length === 1 ? "product" : "products"}
        </p>
      </div>
      <ProductGrid products={matching} />
    </>
  );
}

/** Stands in for a `ProductListing` while its products load. */
export function ProductListingSkeleton() {
  return (
    <>
      <div className={styles.toolbar} />
      <ProductGridSkeleton />
    </>
  );
}
