"use client";

import { toast } from "sonner";
import {
  CartSheet,
  CartTrigger,
  RemoveItemDialog,
  useCartStore,
} from "@/module/cart";
import { CheckoutButton, CheckoutDialog } from "@/module/checkout";
import {
  ProductList,
  ProductSearch,
  type Product,
} from "@/module/products";

export interface StorefrontGlueProps {
  products: readonly Product[];
}

export function StorefrontGlue({ products }: StorefrontGlueProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (product: Product, quantity: number) => {
    addItem(product, quantity);
    toast.success(`已加入購物車：${product.name} × ${quantity}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <h1 className="text-xl font-bold tracking-tight">精品商店</h1>
          <div className="flex flex-1 items-center justify-end gap-3">
            <ProductSearch />
            <CartTrigger />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <ProductList products={products} onAddToCart={handleAddToCart} />
      </main>

      <CartSheet footerAction={<CheckoutButton />} />
      <RemoveItemDialog />
      <CheckoutDialog />
    </div>
  );
}
