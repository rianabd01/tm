import { create } from "zustand";
import type { Product } from "@/module/products";
import type { CartItem, PendingRemoval } from "../types/cart";
import {
  addCartItem,
  adjustCartItemQuantity,
  removeCartItem,
  setCartItemQuantity,
} from "./cartLogic";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  pendingRemoval: PendingRemoval | null;
  openCart: () => void;
  closeCart: () => void;
  setCartOpen: (open: boolean) => void;
  addItem: (product: Product, quantity?: number) => void;
  adjustQuantity: (productId: number, delta: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  requestRemoveItem: (productId: number) => void;
  confirmRemoveItem: () => void;
  cancelRemoveItem: () => void;
  clearCart: () => void;
}

function findPendingRemoval(
  items: readonly CartItem[],
  productId: number
): PendingRemoval | null {
  const target = items.find((item) => item.product.id === productId);
  return target
    ? { productId: target.product.id, productName: target.product.name }
    : null;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  isOpen: false,
  pendingRemoval: null,

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  setCartOpen: (open) => set({ isOpen: open }),

  addItem: (product, quantity = 1) =>
    set((state) => ({
      items: addCartItem(state.items, product, quantity),
    })),

  adjustQuantity: (productId, delta) =>
    set((state) => {
      const result = adjustCartItemQuantity(state.items, productId, delta);
      if (result.shouldConfirmRemoval) {
        return {
          pendingRemoval: findPendingRemoval(state.items, productId),
        };
      }
      return { items: result.items };
    }),

  setQuantity: (productId, quantity) =>
    set((state) => {
      const result = setCartItemQuantity(state.items, productId, quantity);
      if (result.shouldConfirmRemoval) {
        return {
          pendingRemoval: findPendingRemoval(state.items, productId),
        };
      }
      return { items: result.items };
    }),

  requestRemoveItem: (productId) =>
    set((state) => ({
      pendingRemoval: findPendingRemoval(state.items, productId),
    })),

  confirmRemoveItem: () =>
    set((state) => {
      if (!state.pendingRemoval) {
        return state;
      }
      return {
        items: removeCartItem(state.items, state.pendingRemoval.productId),
        pendingRemoval: null,
      };
    }),

  cancelRemoveItem: () => set({ pendingRemoval: null }),

  clearCart: () => set({ items: [], pendingRemoval: null }),
}));

export const selectCartItems = (state: CartState) => state.items;

export const selectTotalQuantity = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectTotalPrice = (state: CartState) =>
  state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
