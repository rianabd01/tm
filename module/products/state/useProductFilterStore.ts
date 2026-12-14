import { create } from "zustand";
import type { Product } from "../types/product";

export function filterProducts(
  products: readonly Product[],
  query: string
): Product[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [...products];
  }
  return products.filter((product) =>
    product.name.toLowerCase().includes(normalized)
  );
}

interface ProductFilterState {
  query: string;
  setQuery: (query: string) => void;
  resetQuery: () => void;
}

export const useProductFilterStore = create<ProductFilterState>((set) => ({
  query: "",
  setQuery: (query) => set({ query }),
  resetQuery: () => set({ query: "" }),
}));
