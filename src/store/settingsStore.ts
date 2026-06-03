import { create } from "zustand";
import { persist } from "zustand/middleware";

type Settings = {
  whatsapp: string;
  hours: string;
  receptionPin: string;
  adminPin: string;
  maintenance: boolean;
  publicBaseUrl: string;
  setSettings: (patch: Partial<Omit<Settings, "setSettings">>) => void;
};

export const useSettings = create<Settings>()(
  persist(
    (set) => ({
      whatsapp: "22897077777",
      hours: "Lun–Dim : 17h–00h",
      receptionPin: "9999",
      adminPin: "9999",
      maintenance: false,
      publicBaseUrl: "",
      setSettings: (patch) => set((s) => ({ ...s, ...patch })),
    }),
    { name: "jungle_settings" },
  ),
);

export const formatFCFA = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

export const buildWhatsAppUrl = (phone: string, message: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
