import { describe, expect, test } from "bun:test";
import { arrangeGrid } from "./arrangeGrid";

const products = (count: number) =>
  Array.from({ length: count }, (_, index) => index + 1);

const banner = { id: "banner", afterRow: 2 };

/** The arrangement as a flat list: product numbers and block ids. */
function order(
  count: number,
  blocks: { id: string; afterRow: number }[],
  options: { columns: number; hasMore: boolean },
) {
  return arrangeGrid(products(count), blocks, options).map((item) =>
    item.kind === "product" ? item.product : item.block.id,
  );
}

describe("arrangeGrid", () => {
  test.each([
    [2, 4],
    [3, 6],
    [4, 8],
  ])("with %i columns, a block after row 2 follows product %i", (columns, position) => {
    const result = order(20, [banner], { columns, hasMore: false });
    expect(result.indexOf("banner")).toBe(position);
    expect(result).toHaveLength(21);
  });

  test("a block shows as soon as its row is full, even with more to load", () => {
    expect(order(4, [banner], { columns: 2, hasMore: true })).toEqual([
      1, 2, 3, 4, "banner",
    ]);
  });

  test("a block waits while its row is still loading", () => {
    expect(order(3, [banner], { columns: 2, hasMore: true })).toEqual([1, 2, 3]);
  });

  test("a block goes last when there are too few products to reach its row", () => {
    expect(order(3, [banner], { columns: 4, hasMore: false })).toEqual([
      1, 2, 3, "banner",
    ]);
  });

  test("blocks are placed by row, whatever order they are configured in", () => {
    const blocks = [
      { id: "third", afterRow: 3 },
      { id: "first", afterRow: 1 },
    ];
    expect(order(8, blocks, { columns: 2, hasMore: false })).toEqual([
      1, 2, "first", 3, 4, 5, 6, "third", 7, 8,
    ]);
  });

  test("blocks after the same row keep their configured order", () => {
    const blocks = [
      { id: "a", afterRow: 1 },
      { id: "b", afterRow: 1 },
    ];
    expect(order(2, blocks, { columns: 2, hasMore: false })).toEqual([
      1, 2, "a", "b",
    ]);
  });

  test("row 0 is above the first products", () => {
    expect(
      order(2, [{ id: "top", afterRow: 0 }], { columns: 2, hasMore: false }),
    ).toEqual(["top", 1, 2]);
  });

  test("without blocks, the products are unchanged", () => {
    expect(order(3, [], { columns: 2, hasMore: true })).toEqual([1, 2, 3]);
  });
});
