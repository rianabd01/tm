"use client";

import { useDeferredValue, useMemo } from "react";
import {
  filterProducts,
  useProductFilterStore,
} from "../state/useProductFilterStore";
import type { Product } from "../types/product";

export function useFilteredProducts(products: readonly Product[]) {
  const query = useProductFilterStore((state) => state.query);
  const resetQuery = useProductFilterStore((state) => state.resetQuery);
  const deferredQuery = useDeferredValue(query);

  const filteredProducts = useMemo(
    () => filterProducts(products, deferredQuery),
    [products, deferredQuery]
  );

  return {
    query,
    deferredQuery,
    filteredProducts,
    isFiltering: query !== deferredQuery,
    resetQuery,
  };
}
