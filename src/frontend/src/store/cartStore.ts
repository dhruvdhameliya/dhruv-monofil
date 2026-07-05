import type { CartItem } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartState {
  items: CartItem[];
  referralCode?: string;
  discountAmount: number;
  loading: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantityKg: number) => void;
  applyReferralCode: (code: string, discount: number) => void;
  removeReferralCode: () => void;
  clearCart: () => void;
  setLoading: (loading: boolean) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      referralCode: undefined,
      discountAmount: 0,
      loading: false,

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === item.productId,
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId
                  ? { ...i, quantityKg: i.quantityKg + item.quantityKg }
                  : i,
              ),
            };
          }
          return { items: [...state.items, item] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),

      updateQuantity: (productId, quantityKg) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, quantityKg } : i,
          ),
        })),

      applyReferralCode: (code, discount) =>
        set({ referralCode: code, discountAmount: discount }),

      removeReferralCode: () =>
        set({ referralCode: undefined, discountAmount: 0 }),

      clearCart: () =>
        set({ items: [], referralCode: undefined, discountAmount: 0 }),

      setLoading: (loading) => set({ loading }),
    }),
    { name: "dhruv-monofil-cart" },
  ),
);

export function useCartTotal() {
  const { items, discountAmount } = useCartStore();
  const subtotal = items.reduce(
    (sum, item) => sum + item.pricePerKg * item.quantityKg,
    0,
  );
  const total = Math.max(0, subtotal - discountAmount);
  const totalKg = items.reduce((sum, item) => sum + item.quantityKg, 0);
  return { subtotal, total, totalKg, discountAmount };
}
