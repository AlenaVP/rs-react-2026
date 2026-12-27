import { create } from 'zustand';
import type { CartItem } from './cart-item';

export interface CartState {
  items: CartItem[];
  addItem: (product: { id: number; title: string; price: number; image: string }) => void;
  removeItem: (id: number) => void;
  changeQuantity: (id: number, delta: number) => void;
}

export const useCartStore = create<CartState>()((set) => ({
  items: [],
  addItem: ({ id, title, price, image }) =>
    set((state) => {
      const isInCart = state.items.some((item) => id === item.id);
      return {
        items: isInCart
          ? state.items.map((item) =>
              id === item.id ? { ...item, quantity: item.quantity + 1 } : item,
            )
          : [...state.items, { id, title, price, image, quantity: 1 }],
      };
    }),
  removeItem: (id) => set((state) => ({ items: state.items.filter((item) => id !== item.id) })),
  changeQuantity: (id, delta) =>
    set((state) => ({
      ...state,
      items: state.items.map((item) =>
        id === item.id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item,
      ),
    })),
}));

export const selectCount = ({ items }: CartState) =>
  items.reduce((count, { quantity }) => count + quantity, 0);

export const selectTotal = ({ items }: CartState) =>
  items.reduce((cents, { price, quantity }) => cents + Math.round(price * 100) * quantity, 0) / 100;
