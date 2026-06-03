import { createFileRoute } from "@tanstack/react-router";
import { PageTransition, FloatingLeaves } from "@/components/PageTransition";
import { useMenu } from "@/store/menuStore";
import { useCart } from "@/store/cartStore";
import { formatFCFA } from "@/store/settingsStore";
import { Leaf, Plus, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import type { MenuItem } from "@/store/menuData";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu & Boissons — The Jungle Rooftop Lomé" },
      { name: "description", content: "Cocktails signature, classiques, food, cigares et hookah. Découvrez le menu complet du rooftop The Jungle à Adidogomé, Lomé." },
    ],
  }),
  component: MenuPage,
});

const CATEGORIES: MenuItem["category"][] = [
  "Cocktails Signature",
  "Cocktails Classiques",
  "Softs & Jus",
  "Bières & Vins",
  "Food",
  "Cigares & Hookah",
];

function MenuPage() {
  const { items } = useMenu();
  const { add, open, count } = useCart();
  const [active, setActive] = useState<MenuItem["category"]>("Cocktails Signature");

  return (
    <PageTransition>
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-night/60 via-night/80 to-night" />
        <FloatingLeaves count={4} />
        <div className="relative max-w-5xl mx-auto text-center">
          <p className="font-accent text-tiger-light text-2xl">Carte de la maison</p>
          <h1 className="font-display text-5xl md:text-7xl mt-2">Notre Menu</h1>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto">Compositions signatures, classiques revisités, et trésors gourmands — pour accompagner toutes vos soirées sous le ciel de Lomé.</p>
        </div>
      </section>

      <div className="sticky top-20 z-30 bg-night/95 backdrop-blur border-y border-border">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <div className="flex gap-2 py-3 w-max mx-auto">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => {
                setActive(c);
                const el = document.getElementById(`cat-${c}`);
                el?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${active === c ? "bg-tiger text-night" : "text-white/70 hover:text-white"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        {CATEGORIES.map((cat) => {
          const list = items.filter((i) => i.category === cat);
          if (!list.length) return null;
          return (
            <section key={cat} id={`cat-${cat}`}>
              <h2 className="font-display text-3xl md:text-4xl mb-8 flex items-center gap-3">
                <Leaf className="w-7 h-7 text-tiger-light" /> {cat}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {list.map((item, i) => (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.05 }}
                    className={`bg-night-mid border border-border rounded-xl overflow-hidden hover:border-tiger transition ${!item.available ? "opacity-50" : ""}`}>
                    {item.image && (
                      <div className="aspect-[4/3] overflow-hidden">
                        <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl">{item.name}</h3>
                        <span className="text-tiger-light font-semibold whitespace-nowrap">{formatFCFA(item.price)}</span>
                      </div>
                      {item.description && <p className="text-white/60 text-sm mt-2">{item.description}</p>}
                      <button disabled={!item.available} onClick={() => { add({ id: item.id, name: item.name, price: item.price, category: item.category }); open(); }}
                        className="mt-4 w-full bg-jungle-deep hover:bg-jungle-mid text-white py-2 rounded-full text-sm font-medium flex items-center justify-center gap-2 transition disabled:cursor-not-allowed">
                        {item.available ? (<><Plus className="w-4 h-4" /> Ajouter</>) : "Épuisé"}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {count() > 0 && (
        <button onClick={open} className="fixed bottom-6 right-6 z-40 bg-tiger hover:bg-tiger-light text-night font-semibold rounded-full px-5 py-3 shadow-xl flex items-center gap-2">
          <ShoppingBag className="w-5 h-5" /> Voir le panier ({count()})
        </button>
      )}
    </PageTransition>
  );
}
