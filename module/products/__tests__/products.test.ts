import { beforeEach, describe, expect, it } from "vitest";
import { PRODUCTS } from "../data/products";
import {
  filterProducts,
  useProductFilterStore,
} from "../state/useProductFilterStore";

describe("module/products", () => {
  beforeEach(() => {
    useProductFilterStore.getState().resetQuery();
  });

  it("returns all products when query is empty or whitespace", () => {
    expect(filterProducts(PRODUCTS, "")).toHaveLength(PRODUCTS.length);
    expect(filterProducts(PRODUCTS, "   ")).toHaveLength(PRODUCTS.length);
  });

  it("filters products by keyword with trim and case-insensitive match", () => {
    const wireless = filterProducts(PRODUCTS, "無線");
    expect(wireless.map((item) => item.id)).toEqual([1, 4]);

    const usb = filterProducts(PRODUCTS, "  usb  ");
    expect(usb.map((item) => item.id)).toEqual([7]);
  });

  it("returns empty array when no product matches", () => {
    expect(filterProducts(PRODUCTS, "不存在的商品")).toEqual([]);
  });

  it("updates and resets query in useProductFilterStore", () => {
    useProductFilterStore.getState().setQuery("鍵盤");
    expect(useProductFilterStore.getState().query).toBe("鍵盤");

    useProductFilterStore.getState().resetQuery();
    expect(useProductFilterStore.getState().query).toBe("");
  });
});
