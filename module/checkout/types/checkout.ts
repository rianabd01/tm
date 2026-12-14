export type CheckoutStatus = "idle" | "processing" | "success" | "error";

export interface CheckoutResult {
  orderId: string;
  totalQuantity: number;
  totalPrice: number;
}
