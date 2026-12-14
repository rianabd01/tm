import type { Product } from "@/module/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartSummary {
  totalQuantity: number;
  totalPrice: number;
}

export interface PendingRemoval {
  productId: number;
  productName: string;
}
