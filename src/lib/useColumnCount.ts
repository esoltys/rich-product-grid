import { useCallback, useState, type RefCallback } from "react";

/**
 * How many columns the CSS grid given `gridRef` has now, so that breakpoints
 * live only in the stylesheet. Returns `initial` until the grid is in the page.
 */
export function useColumnCount(initial: number) {
  const [columns, setColumns] = useState(initial);

  const gridRef: RefCallback<Element> = useCallback((grid) => {
    if (!grid) return;
    const measure = () =>
      setColumns(getComputedStyle(grid).gridTemplateColumns.split(" ").length);

    measure(); // Before the first paint, so blocks don't visibly jump.
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return { columns, gridRef };
}
