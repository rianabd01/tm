"use client";

import type { ReactNode } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCartSummary } from "../hooks/useCartSummary";
import { selectCartItems, useCartStore } from "../state/useCartStore";
import { CartItemRow } from "./CartItemRow";

export interface CartSheetProps {
  footerAction?: ReactNode;
}

export function CartSheet({ footerAction }: CartSheetProps) {
  const items = useCartStore(selectCartItems);
  const isOpen = useCartStore((state) => state.isOpen);
  const setCartOpen = useCartStore((state) => state.setCartOpen);
  const { totalQuantity, totalPrice } = useCartSummary();

  return (
    <Sheet open={isOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle>購物車（共 {totalQuantity} 件）</SheetTitle>
          <SheetDescription>
            可直接調整數量或輸入倍數，移除或結帳前會再次確認。
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {items.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">
              購物車是空的
            </p>
          ) : (
            <div>
              {items.map((item) => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </div>
          )}
        </div>

        <SheetFooter className="border-t bg-muted/30">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-muted-foreground">
              共 {totalQuantity} 件商品
            </span>
            <span className="text-lg font-bold text-foreground tabular-nums">
              總計 NT$ {totalPrice.toLocaleString()}
            </span>
          </div>
          {footerAction}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
