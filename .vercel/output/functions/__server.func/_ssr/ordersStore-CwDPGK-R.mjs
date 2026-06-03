import { c as create, p as persist } from "../_libs/zustand.mjs";
const useOrders = create()(
  persist(
    (set) => ({
      orders: [],
      add: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      setStatus: (id, status) => set((s) => ({ orders: s.orders.map((o) => o.id === id ? { ...o, status } : o) })),
      remove: (id) => set((s) => ({ orders: s.orders.filter((o) => o.id !== id) }))
    }),
    { name: "jungle_orders" }
  )
);
export {
  useOrders as u
};
