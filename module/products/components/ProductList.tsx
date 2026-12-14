"use client";

import { Button } from "@/components/ui/button";
import { useFilteredProducts } from "../hooks/useFilteredProducts";
import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";

export interface ProductListProps {
  products: readonly Product[];
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductList({ products, onAddToCart }: ProductListProps) {
  const { query, deferredQuery, filteredProducts, resetQuery } =
    useFilteredProducts(products);

  const trimmedQuery = deferredQuery.trim();

  return (
    <section aria-label="商品列表" className="space-y-4">
      {trimmedQuery ? (
        <p className="text-sm text-muted-foreground">
          搜尋「{trimmedQuery}」共找到 {filteredProducts.length} 項商品
        </p>
      ) : null}

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-14 text-center">
          <p className="text-sm text-muted-foreground">
            找不到符合「{trimmedQuery || query.trim()}」的商品
          </p>
          <Button type="button" variant="outline" size="sm" onClick={resetQuery}>
            顯示全部商品
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
