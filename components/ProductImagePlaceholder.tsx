import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProductImagePlaceholderProps {
  label?: string;
  size?: "sm" | "md";
  className?: string;
}

export function ProductImagePlaceholder({
  label = "商品圖片",
  size = "md",
  className,
}: ProductImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-md bg-muted text-muted-foreground select-none",
        size === "sm" ? "size-16 shrink-0" : "h-48 w-full",
        className
      )}
    >
      <ImageIcon
        className={size === "sm" ? "size-5" : "size-8"}
        aria-hidden="true"
      />
      {size === "md" ? <span className="text-xs">{label}</span> : null}
    </div>
  );
}
