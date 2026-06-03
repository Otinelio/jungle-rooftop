import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Event = {
  id: string;
  name: string;
  date: string;
  time: string;
  type: string;
  description: string;
  image: string;
  featured: boolean;
};

const defaults: Event[] = [
  {
    id: "e1",
    name: "Grand Buffet du Dimanche",
    date: "Chaque dimanche",
    time: "12h00",
    type: "Buffet",
    description: "Buffet tropical & festif avec ambiance DJ. Une tradition hebdomadaire à ne pas manquer.",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&q=80",
    featured: true,
  },
  {
    id: "e2",
    name: "Jazz Night",
    date: "Chaque vendredi",
    time: "20h00",
    type: "Jazz Night",
    description: "Soirée jazz & cocktails signature, ambiance feutrée au sommet de Lomé.",
    image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=1200&q=80",
    featured: false,
  },
  {
    id: "e3",
    name: "DJ Set Afrobeats",
    date: "Chaque samedi",
    time: "22h00",
    type: "DJ Set",
    description: "Les meilleurs sons afrobeats & afropop de Lomé jusqu'à minuit.",
    image: "https://images.unsplash.com/photo-1571266028243-e1f6c5fa4b6c?w=1200&q=80",
    featured: false,
  },
  {
    id: "e4",
    name: "Soirée Cigar & Whisky",
    date: "Dernier jeudi du mois",
    time: "19h00",
    type: "Soirée Thématique",
    description: "Sélection de cigares et spiritueux premium dans une ambiance club privé.",
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1200&q=80",
    featured: false,
  },
];

type EventState = {
  events: Event[];
  add: (e: Event) => void;
  update: (id: string, patch: Partial<Event>) => void;
  remove: (id: string) => void;
};

export const useEvents = create<EventState>()(
  persist(
    (set) => ({
      events: defaults,
      add: (e) => set((s) => ({ events: [...s.events, e] })),
      update: (id, patch) =>
        set((s) => ({ events: s.events.map((e) => (e.id === id ? { ...e, ...patch } : e)) })),
      remove: (id) => set((s) => ({ events: s.events.filter((e) => e.id !== id) })),
    }),
    { name: "jungle_events" },
  ),
);
