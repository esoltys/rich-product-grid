import type { GridBlock } from "@/components/blocks";

/**
 * Full-width content shown between product rows.
 * Change `afterRow` to move a block; 0 puts it above the first row.
 */
export const gridBlocks: GridBlock[] = [
  {
    id: "discover-more",
    type: "promo-banner",
    afterRow: 2,
    props: {
      title: "Discover more products",
      text: "New arrivals across every category",
    },
  },
];
