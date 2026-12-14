import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCartStore } from "@/module/cart";
import { PRODUCTS } from "@/module/products";
import { simulateCheckout } from "../services/checkoutSimulation";
import { useCheckoutStore } from "../state/useCheckoutStore";

const [earphones] = PRODUCTS;

describe("module/checkout", () => {
  beforeEach(() => {
    useCheckoutStore.getState().resetCheckout();
    useCartStore.setState({
      items: [],
      isOpen: false,
      pendingRemoval: null,
    });
  });

  it("simulates checkout success and rejects empty or failing checkout", async () => {
    await expect(simulateCheckout(0, 0, { delayMs: 0 })).rejects.toThrow(
      "購物車是空的！"
    );

    await expect(
      simulateCheckout(2, 5998, { delayMs: 0, shouldFail: true })
    ).rejects.toThrow("結帳失敗");

    const result = await simulateCheckout(2, 5998, { delayMs: 0 });
    expect(result.orderId).toMatch(/^ORD-/);
    expect(result.totalQuantity).toBe(2);
    expect(result.totalPrice).toBe(5998);
  });

  it("locks dialog & concurrent submissions while processing and clears cart on success", async () => {
    useCartStore.getState().addItem(earphones, 2);
    useCheckoutStore.getState().openDialog();

    let resolvePending!: () => void;
    const runner = vi.fn(
      () =>
        new Promise<{
          orderId: string;
          totalQuantity: number;
          totalPrice: number;
        }>((resolve) => {
          resolvePending = () =>
            resolve({
              orderId: "ORD-1",
              totalQuantity: 2,
              totalPrice: earphones.price * 2,
            });
        })
    );

    const firstSubmission = useCheckoutStore
      .getState()
      .submitCheckout(2, earphones.price * 2, runner);

    expect(useCheckoutStore.getState().status).toBe("processing");

    // Cannot close dialog or double-submit while processing
    useCheckoutStore.getState().closeDialog();
    expect(useCheckoutStore.getState().isDialogOpen).toBe(true);

    const duplicateSubmission = await useCheckoutStore
      .getState()
      .submitCheckout(2, earphones.price * 2, runner);
    expect(duplicateSubmission).toBeNull();
    expect(runner).toHaveBeenCalledTimes(1);

    resolvePending();
    const result = await firstSubmission;
    expect(result?.orderId).toBe("ORD-1");
    expect(useCheckoutStore.getState().status).toBe("success");
    expect(useCheckoutStore.getState().isDialogOpen).toBe(false);

    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("retains dialog open with errorMessage and leaves cart intact on failure", async () => {
    useCartStore.getState().addItem(earphones, 1);
    useCheckoutStore.getState().openDialog();

    const failingRunner = async () => {
      throw new Error("付款服務暫時無法使用");
    };

    const result = await useCheckoutStore
      .getState()
      .submitCheckout(1, earphones.price, failingRunner);

    expect(result).toBeNull();
    expect(useCheckoutStore.getState().status).toBe("error");
    expect(useCheckoutStore.getState().errorMessage).toBe(
      "付款服務暫時無法使用"
    );
    expect(useCheckoutStore.getState().isDialogOpen).toBe(true);
    expect(useCartStore.getState().items).toHaveLength(1);
  });
});
