import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "./cartStore";

export type OrderStatus = "En attente" | "En préparation" | "Servi";

export type Order = {
  id: string;
  tableId: string;
  guestName: string;
  items: CartItem[];
  total: number;
  timestamp: number;
  status: OrderStatus;
};

type State = {
  orders: Order[];
  add: (o: Order) => void;
  setStatus: (id: string, status: OrderStatus) => void;
  remove: (id: string) => void;
};

export const useOrders = create<State>()(
  persist(
    (set) => ({
      orders: [],
      add: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      setStatus: (id, status) =>
        set((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)) })),
      remove: (id) => set((s) => ({ orders: s.orders.filter((o) => o.id !== id) })),
    }),
    { name: "jungle_orders" },
  ),
);
