"use client";

import { useEffect } from "react";
import { Notice } from "@/components/Notice";

export default function ProductsError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Notice title="We couldn’t load the products" role="alert">
      <p>This is usually temporary. Please try again in a moment.</p>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </Notice>
  );
}
