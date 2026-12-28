import type { ComponentProps, ComponentType } from "react";
import type { Placed } from "@/lib/arrangeGrid";
import { PromoBanner } from "./PromoBanner";

/** Every kind of block the grid can show. To add one, write a component and list it here. */
const blockTypes = {
  "promo-banner": PromoBanner,
};

type BlockTypes = typeof blockTypes;

/** One configured block. The `type` decides which `props` are allowed. */
export type GridBlock = {
  [Type in keyof BlockTypes]: Placed & {
    id: string;
    type: Type;
    props: ComponentProps<BlockTypes[Type]>;
  };
}[keyof BlockTypes];

/** Shows a configured block using the component for its type. */
export function Block({ block }: { block: GridBlock }) {
  // `GridBlock` pairs each type with its own props, but TypeScript can't
  // follow that pairing through the lookup.
  const Component = blockTypes[block.type] as ComponentType<typeof block.props>;
  return <Component {...block.props} />;
}
