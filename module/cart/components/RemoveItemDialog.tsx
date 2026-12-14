"use client";

import { ConfirmDialog } from "@/components/ConfirmDialog";
import { useCartStore } from "../state/useCartStore";

export function RemoveItemDialog() {
  const pendingRemoval = useCartStore((state) => state.pendingRemoval);
  const confirmRemoveItem = useCartStore((state) => state.confirmRemoveItem);
  const cancelRemoveItem = useCartStore((state) => state.cancelRemoveItem);

  return (
    <ConfirmDialog
      open={pendingRemoval !== null}
      title="移除商品確認"
      description={
        pendingRemoval
          ? `確定要移除「${pendingRemoval.productName}」嗎？`
          : ""
      }
      confirmLabel="確認移除"
      cancelLabel="取消"
      confirmVariant="destructive"
      onConfirm={confirmRemoveItem}
      onCancel={cancelRemoveItem}
    />
  );
}
