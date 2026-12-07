import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, CartStore } from "@/types";

const MAX_QUANTITY = 20;

const clamp = (value: number): number =>
  Math.min(MAX_QUANTITY, Math.max(0, Math.floor(value)));

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: clamp(item.quantity + quantity) }
                  : item,
              ),
            };
          }
          const next: CartItem = { product, quantity: clamp(quantity) };
          return { items: [...state.items, next] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          const next = clamp(quantity);
          if (next === 0) {
            return { items: state.items.filter((item) => item.product.id !== productId) };
          }
          return {
            items: state.items.map((item) =>
              item.product.id === productId ? { ...item, quantity: next } : item,
            ),
          };
        }),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "healthy-eats-cart-v2",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectItemCount = (state: CartStore): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectSubtotal = (state: CartStore): number =>
  state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
