"use client";

import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { ProductImagePlaceholder } from "@/components/ProductImagePlaceholder";
import { QuantityInput } from "@/components/QuantityInput";
import { Button } from "@/components/ui/button";
import { useCartStore } from "../state/useCartStore";
import type { CartItem } from "../types/cart";

export interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const adjustQuantity = useCartStore((state) => state.adjustQuantity);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const requestRemoveItem = useCartStore((state) => state.requestRemoveItem);

  const { product, quantity } = item;

  return (
    <div className="flex items-start gap-3 border-b py-3 last:border-b-0">
      <ProductImagePlaceholder label={product.name} size="sm" />

      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-medium leading-snug">{product.name}</p>
            <p className="text-xs text-muted-foreground tabular-nums">
              單價 NT$ {product.price.toLocaleString()} · 小計 NT${" "}
              {(product.price * quantity).toLocaleString()}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => requestRemoveItem(product.id)}
            aria-label={`移除 ${product.name}`}
            className="text-destructive hover:text-destructive"
          >
            <Trash2Icon className="size-3.5" aria-hidden="true" />
            移除
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => adjustQuantity(product.id, -1)}
            aria-label={`減少 ${product.name} 數量`}
          >
            <MinusIcon className="size-3.5" aria-hidden="true" />
          </Button>

          <QuantityInput
            value={quantity}
            onChange={(nextQuantity) => setQuantity(product.id, nextQuantity)}
            onZeroOrLess={() => requestRemoveItem(product.id)}
            min={1}
            ariaLabel={`${product.name} 購物車數量`}
            className="h-7 w-14"
          />

          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => adjustQuantity(product.id, 1)}
            aria-label={`增加 ${product.name} 數量`}
          >
            <PlusIcon className="size-3.5" aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => adjustQuantity(product.id, 5)}
            aria-label={`增加 ${product.name} 5 件`}
          >
            +5
          </Button>
        </div>
      </div>
    </div>
  );
}
