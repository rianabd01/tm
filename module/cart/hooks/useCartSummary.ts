"use client";

import {
  selectTotalPrice,
  selectTotalQuantity,
  useCartStore,
} from "../state/useCartStore";
import type { CartSummary } from "../types/cart";

export function useCartSummary(): CartSummary {
  const totalQuantity = useCartStore(selectTotalQuantity);
  const totalPrice = useCartStore(selectTotalPrice);

  return { totalQuantity, totalPrice };
}
