import { createFileRoute } from "@tanstack/react-router";
import { useMenu } from "@/store/menuStore";
import { useOrders } from "@/store/ordersStore";
import { useQrSessions } from "@/store/qrSessionsStore";
import { formatFCFA } from "@/store/settingsStore";
import { Leaf, Plus, Minus, X, CheckCircle, ShoppingBag, ArrowRight } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { MenuItem } from "@/store/menuData";
import type { CartItem } from "@/store/cartStore";

export const Route = createFileRoute("/table/$tableId")({
  component: TablePage,
});

type Step = "welcome" | "menu" | "checkout" | "done";

function TablePage() {
  const { tableId } = Route.useParams();
  const { items } = useMenu();
  const addOrder = useOrders((s) => s.add);
  const tableLabel = useQrSessions((s) => s.getTableLabel(tableId));
  const displayTable = tableLabel ?? `Table ${tableId}`;
  const [step, setStep] = useState<Step>("welcome");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cat, setCat] = useState<MenuItem["category"]>("Cocktails Signature");
  const [name, setName] = useState("");

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const addItem = (m: MenuItem) => {
    setCart((c) => {
      const ex = c.find((i) => i.id === m.id);
      if (ex) return c.map((i) => (i.id === m.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { id: m.id, name: m.name, price: m.price, category: m.category, qty: 1 }];
    });
  };
  const change = (id: string, d: number) => {
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0));
  };

  const submit = () => {
    if (!name.trim()) return;
    addOrder({
      id: `O${Date.now()}`,
      tableId,
      guestName: name.trim(),
      items: cart,
      total,
      timestamp: Date.now(),
      status: "En attente",
    });
    setStep("done");
    setCart([]);
  };

  const CATS: MenuItem["category"][] = ["Cocktails Signature","Cocktails Classiques","Food","Cigares & Hookah","Softs & Jus","Bières & Vins"];

  return (
    <div className="min-h-screen bg-night text-white">
      <header className="border-b border-border bg-night-mid">
        <div className="max-w-2xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-tiger-light" />
            <span className="font-display text-lg">THE JUNGLE</span>
          </div>
          <span className="bg-tiger text-night text-sm font-semibold px-3 py-1 rounded-full">{displayTable}</span>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {step === "welcome" && (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto px-6 py-20 text-center">
            <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="w-20 h-20 mx-auto rounded-full bg-jungle-deep flex items-center justify-center mb-6">
              <Leaf className="w-10 h-10 text-tiger-light" />
            </motion.div>
            <h1 className="font-display text-4xl">Bienvenue — {displayTable}</h1>
            <p className="font-accent text-tiger-light text-2xl mt-2">Perché au-dessus de Lomé</p>
            <p className="text-white/70 mt-4">Parcourez la carte et commandez directement depuis votre téléphone.</p>
            <button onClick={() => setStep("menu")} className="mt-8 inline-flex items-center gap-2 bg-tiger hover:bg-tiger-light text-night font-semibold px-8 py-3 rounded-full">
              Voir la Carte <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === "menu" && (
          <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto px-5 pb-32">
            <div className="sticky top-0 bg-night/95 backdrop-blur z-20 py-3 -mx-5 px-5 overflow-x-auto border-b border-border">
              <div className="flex gap-2 w-max">
                {CATS.map((c) => (
                  <button key={c} onClick={() => setCat(c)} className={`whitespace-nowrap px-3 py-1.5 rounded-full text-sm ${cat === c ? "bg-tiger text-night" : "bg-night-mid text-white/70"}`}>{c}</button>
                ))}
              </div>
            </div>

            <div className="space-y-3 mt-5">
              {items.filter((i) => i.category === cat && i.available).map((m) => (
                <div key={m.id} className="bg-night-mid border border-border rounded-xl p-4 flex gap-4 items-center">
                  <div className="flex-1">
                    <h3 className="font-display text-lg">{m.name}</h3>
                    {m.description && <p className="text-white/60 text-xs">{m.description}</p>}
                    <p className="text-tiger-light font-semibold mt-1">{formatFCFA(m.price)}</p>
                  </div>
                  <button onClick={() => addItem(m)} className="w-10 h-10 rounded-full bg-tiger text-night flex items-center justify-center"><Plus /></button>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <button onClick={() => setStep("checkout")} className="fixed bottom-5 left-5 right-5 max-w-2xl mx-auto bg-tiger hover:bg-tiger-light text-night font-semibold py-4 rounded-full flex items-center justify-center gap-2 shadow-2xl">
                <ShoppingBag className="w-5 h-5" /> {cart.reduce((s, i) => s + i.qty, 0)} article(s) · {formatFCFA(total)}
              </button>
            )}
          </motion.div>
        )}

        {step === "checkout" && (
          <motion.div key="checkout" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto px-5 pb-10">
            <h2 className="font-display text-3xl mt-6 mb-4">Votre commande</h2>
            <div className="space-y-2">
              {cart.map((i) => (
                <div key={i.id} className="bg-night-mid border border-border rounded-xl p-3 flex items-center gap-3">
                  <div className="flex-1">
                    <p className="font-medium">{i.name}</p>
                    <p className="text-tiger-light text-sm">{formatFCFA(i.price)}</p>
                  </div>
                  <button onClick={() => change(i.id, -1)} className="w-8 h-8 rounded-full bg-night flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                  <span className="w-6 text-center">{i.qty}</span>
                  <button onClick={() => change(i.id, +1)} className="w-8 h-8 rounded-full bg-night flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center mt-6 text-lg">
              <span className="text-white/70">Total</span>
              <span className="font-display text-tiger-light text-2xl">{formatFCFA(total)}</span>
            </div>
            <label className="block mt-6">
              <span className="text-sm text-white/70">Votre prénom (pour vous identifier)</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-1 bg-night-mid border border-border rounded-lg px-4 py-3" />
            </label>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep("menu")} className="flex-1 border border-border py-3 rounded-full">Retour</button>
              <button onClick={submit} disabled={!name.trim() || cart.length === 0} className="flex-1 bg-tiger text-night font-semibold py-3 rounded-full disabled:opacity-50">Envoyer</button>
            </div>
          </motion.div>
        )}

        {step === "done" && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto px-6 py-24 text-center">
            <CheckCircle className="w-20 h-20 text-jungle-light mx-auto mb-4" />
            <h2 className="font-display text-3xl">Commande envoyée !</h2>
            <p className="text-white/70 mt-3">Notre équipe arrive dans quelques instants à votre table.</p>
            <button onClick={() => { setStep("menu"); }} className="mt-8 bg-tiger text-night font-semibold px-6 py-3 rounded-full">Nouvelle commande</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
