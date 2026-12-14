"use client";

import { useState } from "react";
import { ShoppingCartIcon } from "lucide-react";
import { ProductImagePlaceholder } from "@/components/ProductImagePlaceholder";
import { QuantityInput } from "@/components/QuantityInput";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Product } from "../types/product";

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
  };

  return (
    <Card className="flex flex-col justify-between transition-shadow hover:shadow-md">
      <CardHeader className="gap-3">
        <ProductImagePlaceholder label={product.name} size="md" />
        <CardTitle className="text-base">{product.name}</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-lg font-bold text-rose-600 tabular-nums">
          NT$ {product.price.toLocaleString()}
        </p>
      </CardContent>

      <CardFooter className="gap-2">
        <QuantityInput
          value={quantity}
          onChange={setQuantity}
          min={1}
          ariaLabel={`${product.name} 購買數量`}
          className="w-14"
        />
        <Button type="button" onClick={handleAdd} className="flex-1">
          <ShoppingCartIcon className="size-4" aria-hidden="true" />
          加入購物車
        </Button>
      </CardFooter>
    </Card>
  );
}
