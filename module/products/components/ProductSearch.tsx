"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useProductFilterStore } from "../state/useProductFilterStore";

export function ProductSearch() {
  const query = useProductFilterStore((state) => state.query);
  const setQuery = useProductFilterStore((state) => state.setQuery);
  const resetQuery = useProductFilterStore((state) => state.resetQuery);

  return (
    <div className="relative w-full sm:max-w-sm">
      <SearchIcon
        className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="搜尋商品名稱..."
        aria-label="搜尋商品"
        className="pr-8 pl-8 [&::-webkit-search-cancel-button]:hidden"
      />
      {query ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={resetQuery}
          aria-label="清除搜尋"
          className="absolute top-1/2 right-1.5 -translate-y-1/2"
        >
          <XIcon className="size-3.5" aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}
