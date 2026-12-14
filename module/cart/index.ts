export type { CartItem, CartSummary, PendingRemoval } from "./types/cart";
export {
  normalizeQuantity,
  addCartItem,
  adjustCartItemQuantity,
  setCartItemQuantity,
  removeCartItem,
  getCartSummary,
  type QuantityUpdateResult,
} from "./state/cartLogic";
export {
  useCartStore,
  selectCartItems,
  selectTotalQuantity,
  selectTotalPrice,
} from "./state/useCartStore";
export { useCartSummary } from "./hooks/useCartSummary";
export { CartTrigger } from "./components/CartTrigger";
export { CartItemRow, type CartItemRowProps } from "./components/CartItemRow";
export { CartSheet, type CartSheetProps } from "./components/CartSheet";
export { RemoveItemDialog } from "./components/RemoveItemDialog";
