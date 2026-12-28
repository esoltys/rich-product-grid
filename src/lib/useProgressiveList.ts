import { useCallback, useState, type RefCallback } from "react";

/**
 * The leading part of `items`, growing by `pageSize` each time the element
 * given `sentinelRef` scrolls into view. `hasMore` is false once everything is
 * shown. To start again from the first page, give the calling component a new `key`.
 */
export function useProgressiveList<T>(items: T[], pageSize: number) {
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const loadMore = useCallback(
    () => setVisibleCount((count) => count + pageSize),
    [pageSize],
  );

  const sentinelRef: RefCallback<Element> = useCallback(
    (element) => {
      if (!element) return;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) loadMore();
      });
      observer.observe(element);
      return () => observer.disconnect();
    },
    // An observer only reports changes. A new one per page also notices a
    // sentinel that is still in view because the last page didn't fill the screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [loadMore, visibleCount],
  );

  return {
    visible: items.slice(0, visibleCount),
    hasMore: visibleCount < items.length,
    loadMore,
    sentinelRef,
  };
}
