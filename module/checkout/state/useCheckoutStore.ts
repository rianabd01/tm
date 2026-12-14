import { create } from "zustand";
import { simulateCheckout } from "../services/checkoutSimulation";
import type { CheckoutResult, CheckoutStatus } from "../types/checkout";

type CheckoutRunner = (
  totalQuantity: number,
  totalPrice: number
) => Promise<CheckoutResult>;

interface CheckoutState {
  isDialogOpen: boolean;
  status: CheckoutStatus;
  errorMessage: string | null;
  openDialog: () => void;
  closeDialog: () => void;
  resetCheckout: () => void;
  submitCheckout: (
    totalQuantity: number,
    totalPrice: number,
    runner?: CheckoutRunner
  ) => Promise<CheckoutResult | null>;
}

export const useCheckoutStore = create<CheckoutState>((set, get) => ({
  isDialogOpen: false,
  status: "idle",
  errorMessage: null,

  openDialog: () =>
    set({
      isDialogOpen: true,
      status: "idle",
      errorMessage: null,
    }),

  closeDialog: () =>
    set((state) => {
      if (state.status === "processing") {
        return state;
      }
      return {
        isDialogOpen: false,
        status: "idle",
        errorMessage: null,
      };
    }),

  resetCheckout: () =>
    set({
      isDialogOpen: false,
      status: "idle",
      errorMessage: null,
    }),

  submitCheckout: async (
    totalQuantity,
    totalPrice,
    runner = simulateCheckout
  ) => {
    if (get().status === "processing") {
      return null;
    }

    set({ status: "processing", errorMessage: null });

    try {
      const result = await runner(totalQuantity, totalPrice);
      set({
        isDialogOpen: false,
        status: "success",
        errorMessage: null,
      });
      return result;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "結帳失敗，請稍後再試。";
      set({
        status: "error",
        errorMessage: message,
      });
      return null;
    }
  },
}));
