"use client";

import { Button } from "@/components/ui/button";
import { useCartSummary } from "@/module/cart";
import { useCheckoutStore } from "../state/useCheckoutStore";

export function CheckoutButton() {
  const { totalQuantity } = useCartSummary();
  const openDialog = useCheckoutStore((state) => state.openDialog);

  return (
    <Button
      type="button"
      className="w-full"
      disabled={totalQuantity === 0}
      onClick={openDialog}
    >
      結帳
    </Button>
  );
}
