import type { Product } from "@/module/products";
import type { CartItem, CartSummary } from "../types/cart";

export function normalizeQuantity(quantity: number): number | null {
  if (!Number.isFinite(quantity) || !Number.isInteger(quantity) || quantity < 1) {
    return null;
  }
  return quantity;
}

export function addCartItem(
  items: readonly CartItem[],
  product: Product,
  quantity = 1
): CartItem[] {
  const validQuantity = normalizeQuantity(quantity);
  if (validQuantity === null) {
    return [...items];
  }

  const existingIndex = items.findIndex(
    (item) => item.product.id === product.id
  );

  if (existingIndex === -1) {
    return [...items, { product, quantity: validQuantity }];
  }

  return items.map((item, index) =>
    index === existingIndex
      ? { ...item, quantity: item.quantity + validQuantity }
      : item
  );
}

export interface QuantityUpdateResult {
  items: CartItem[];
  shouldConfirmRemoval: boolean;
}

export function adjustCartItemQuantity(
  items: readonly CartItem[],
  productId: number,
  delta: number
): QuantityUpdateResult {
  if (!Number.isFinite(delta) || !Number.isInteger(delta) || delta === 0) {
    return { items: [...items], shouldConfirmRemoval: false };
  }

  const existing = items.find((item) => item.product.id === productId);
  if (!existing) {
    return { items: [...items], shouldConfirmRemoval: false };
  }

  const nextQuantity = existing.quantity + delta;
  if (nextQuantity <= 0) {
    return { items: [...items], shouldConfirmRemoval: true };
  }

  return {
    items: items.map((item) =>
      item.product.id === productId
        ? { ...item, quantity: nextQuantity }
        : item
    ),
    shouldConfirmRemoval: false,
  };
}

export function setCartItemQuantity(
  items: readonly CartItem[],
  productId: number,
  quantity: number
): QuantityUpdateResult {
  if (!Number.isFinite(quantity) || !Number.isInteger(quantity)) {
    return { items: [...items], shouldConfirmRemoval: false };
  }

  const existing = items.find((item) => item.product.id === productId);
  if (!existing) {
    return { items: [...items], shouldConfirmRemoval: false };
  }

  if (quantity <= 0) {
    return { items: [...items], shouldConfirmRemoval: true };
  }

  return {
    items: items.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    ),
    shouldConfirmRemoval: false,
  };
}

export function removeCartItem(
  items: readonly CartItem[],
  productId: number
): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

export function getCartSummary(items: readonly CartItem[]): CartSummary {
  return items.reduce<CartSummary>(
    (acc, item) => ({
      totalQuantity: acc.totalQuantity + item.quantity,
      totalPrice: acc.totalPrice + item.product.price * item.quantity,
    }),
    { totalQuantity: 0, totalPrice: 0 }
  );
}
