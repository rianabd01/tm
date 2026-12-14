"use client";

import { ShoppingCartIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartSummary } from "../hooks/useCartSummary";
import { useCartStore } from "../state/useCartStore";

export function CartTrigger() {
  const openCart = useCartStore((state) => state.openCart);
  const { totalQuantity } = useCartSummary();

  return (
    <Button
      type="button"
      variant="outline"
      onClick={openCart}
      aria-label={`開啟購物車，目前共 ${totalQuantity} 件商品`}
      className="gap-2"
    >
      <ShoppingCartIcon className="size-4" aria-hidden="true" />
      <span>購物車</span>
      <Badge variant="secondary" className="tabular-nums">
        {totalQuantity}
      </Badge>
    </Button>
  );
}
