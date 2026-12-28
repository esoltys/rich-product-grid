/** Anything placed after a row of the grid. Rows count from 1; 0 is above the first. */
export type Placed = { afterRow: number };

export type GridItem<Product, Block> =
  | { kind: "product"; product: Product }
  | { kind: "block"; block: Block };

/**
 * Products and blocks in display order. Each block follows its configured row.
 * A block whose row isn't there yet is left out while `hasMore` is true,
 * and goes last once every product is shown.
 */
export function arrangeGrid<Product, Block extends Placed>(
  products: Product[],
  blocks: Block[],
  { columns, hasMore }: { columns: number; hasMore: boolean },
): GridItem<Product, Block>[] {
  const items: GridItem<Product, Block>[] = [];
  let placed = 0;

  for (const block of blocks.toSorted((a, b) => a.afterRow - b.afterRow)) {
    const position = block.afterRow * columns;
    if (position > products.length && hasMore) break;
    items.push(...products.slice(placed, position).map(toItem));
    items.push({ kind: "block", block });
    placed = Math.min(position, products.length);
  }

  items.push(...products.slice(placed).map(toItem));
  return items;
}

function toItem<Product>(product: Product) {
  return { kind: "product" as const, product };
}
