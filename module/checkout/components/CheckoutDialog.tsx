"use client";

import { ConfirmDialog } from "@/components/ConfirmDialog";
import { useCheckout } from "../hooks/useCheckout";

export function CheckoutDialog() {
  const {
    isDialogOpen,
    isProcessing,
    errorMessage,
    totalQuantity,
    totalPrice,
    closeDialog,
    confirmCheckout,
  } = useCheckout();

  return (
    <ConfirmDialog
      open={isDialogOpen}
      title="確認結帳"
      description={`確定要結帳嗎？共 ${totalQuantity} 件商品，總計 NT$ ${totalPrice.toLocaleString()}`}
      confirmLabel="確認結帳"
      cancelLabel="取消"
      isLoading={isProcessing}
      loadingLabel="結帳中..."
      errorMessage={errorMessage}
      onConfirm={confirmCheckout}
      onCancel={closeDialog}
    />
  );
}
