import { beforeEach, describe, expect, it } from "vitest";
import { PRODUCTS } from "@/module/products";
import {
  addCartItem,
  adjustCartItemQuantity,
  getCartSummary,
  normalizeQuantity,
  removeCartItem,
  setCartItemQuantity,
} from "../state/cartLogic";
import {
  selectTotalPrice,
  selectTotalQuantity,
  useCartStore,
} from "../state/useCartStore";

const [earphones, smartwatch] = PRODUCTS;

describe("module/cart", () => {
  beforeEach(() => {
    useCartStore.setState({
      items: [],
      isOpen: false,
      pendingRemoval: null,
    });
  });

  it("adds items with multiples and accumulates existing items", () => {
    let items = addCartItem([], earphones, 3);
    items = addCartItem(items, earphones, 2);
    items = addCartItem(items, smartwatch, 4);

    expect(items).toHaveLength(2);
    expect(items[0].quantity).toBe(5);
    expect(items[1].quantity).toBe(4);
    expect(getCartSummary(items)).toEqual({
      totalQuantity: 9,
      totalPrice: earphones.price * 5 + smartwatch.price * 4,
    });
  });

  it("updates quantity by multiples (+5 and direct set to 10)", () => {
    const initial = addCartItem([], earphones, 1);

    const plusFive = adjustCartItemQuantity(initial, earphones.id, 5);
    expect(plusFive.shouldConfirmRemoval).toBe(false);
    expect(plusFive.items[0].quantity).toBe(6);

    const directTen = setCartItemQuantity(plusFive.items, earphones.id, 10);
    expect(directTen.shouldConfirmRemoval).toBe(false);
    expect(directTen.items[0].quantity).toBe(10);
  });

  it("ignores invalid quantities (0, negative, NaN, decimals)", () => {
    expect(normalizeQuantity(0)).toBeNull();
    expect(normalizeQuantity(-3)).toBeNull();
    expect(normalizeQuantity(Number.NaN)).toBeNull();
    expect(normalizeQuantity(2.5)).toBeNull();

    const base = addCartItem([], earphones, 2);
    expect(addCartItem(base, smartwatch, 0)).toEqual(base);
    expect(setCartItemQuantity(base, earphones.id, 2.5)).toEqual({
      items: base,
      shouldConfirmRemoval: false,
    });
    expect(setCartItemQuantity(base, earphones.id, Number.NaN)).toEqual({
      items: base,
      shouldConfirmRemoval: false,
    });
  });

  it("signals confirmation instead of deleting silently when quantity reaches <= 0", () => {
    const store = useCartStore.getState();
    store.addItem(earphones, 1);

    store.adjustQuantity(earphones.id, -1);

    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
    expect(state.pendingRemoval).toEqual({
      productId: earphones.id,
      productName: earphones.name,
    });

    store.cancelRemoveItem();
    expect(useCartStore.getState().pendingRemoval).toBeNull();
    expect(useCartStore.getState().items).toHaveLength(1);

    store.requestRemoveItem(earphones.id);
    store.confirmRemoveItem();
    expect(useCartStore.getState().items).toEqual([]);
    expect(useCartStore.getState().pendingRemoval).toBeNull();
  });

  it("computes totalQuantity and totalPrice via Zustand selectors", () => {
    const store = useCartStore.getState();
    store.addItem(earphones, 2);
    store.addItem(smartwatch, 3);
    store.adjustQuantity(earphones.id, 5);

    const snapshot = useCartStore.getState();
    expect(selectTotalQuantity(snapshot)).toBe(10);
    expect(selectTotalPrice(snapshot)).toBe(
      earphones.price * 7 + smartwatch.price * 3
    );

    expect(removeCartItem(snapshot.items, earphones.id)).toHaveLength(1);
  });
});
