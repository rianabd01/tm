import type { CheckoutResult } from "../types/checkout";

export interface CheckoutSimulationOptions {
  delayMs?: number;
  shouldFail?: boolean;
}

export async function simulateCheckout(
  totalQuantity: number,
  totalPrice: number,
  options: CheckoutSimulationOptions = {}
): Promise<CheckoutResult> {
  const { delayMs = 1200, shouldFail = false } = options;

  if (totalQuantity <= 0) {
    throw new Error("購物車是空的！");
  }

  if (delayMs > 0) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, delayMs);
    });
  }

  if (shouldFail) {
    throw new Error("結帳失敗，請稍後再試。");
  }

  return {
    orderId: `ORD-${Date.now()}`,
    totalQuantity,
    totalPrice,
  };
}
