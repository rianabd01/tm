"use client";

import { toast } from "sonner";
import { useCartStore, useCartSummary } from "@/module/cart";
import { useCheckoutStore } from "../state/useCheckoutStore";

export function useCheckout() {
  const isDialogOpen = useCheckoutStore((state) => state.isDialogOpen);
  const status = useCheckoutStore((state) => state.status);
  const errorMessage = useCheckoutStore((state) => state.errorMessage);
  const openDialog = useCheckoutStore((state) => state.openDialog);
  const closeDialog = useCheckoutStore((state) => state.closeDialog);
  const submitCheckout = useCheckoutStore((state) => state.submitCheckout);

  const { totalQuantity, totalPrice } = useCartSummary();
  const clearCart = useCartStore((state) => state.clearCart);
  const closeCart = useCartStore((state) => state.closeCart);

  const confirmCheckout = async () => {
    const result = await submitCheckout(totalQuantity, totalPrice);
    if (!result) {
      return;
    }

    clearCart();
    closeCart();
    toast.success(
      `結帳成功！共 ${result.totalQuantity} 件商品，總計 NT$ ${result.totalPrice.toLocaleString()}`
    );
  };

  return {
    isDialogOpen,
    isProcessing: status === "processing",
    errorMessage,
    totalQuantity,
    totalPrice,
    openDialog,
    closeDialog,
    confirmCheckout,
  };
}
