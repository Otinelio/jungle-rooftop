import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cartStore";
import { useSettings, formatFCFA, buildWhatsAppUrl } from "@/store/settingsStore";

export function CartDrawer() {
  const { items, isOpen, close, inc, dec, remove, total, clear } = useCart();
  const { whatsapp } = useSettings();

  const sendWhatsApp = () => {
    const lines = items.map((i) => `- ${i.qty} x ${i.name} — ${formatFCFA(i.price * i.qty)}`).join("\n");
    const msg = `Bonjour The Jungle Rooftop,\n\nVoici ma commande :\n${lines}\n\nTotal estimé : ${formatFCFA(total())}\n\nMerci !`;
    window.open(buildWhatsAppUrl(whatsapp, msg), "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[60]" onClick={close}
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-night-mid border-l border-border z-[61] flex flex-col"
          >
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-tiger" />
                <h3 className="font-display text-xl">Votre commande</h3>
              </div>
              <button onClick={close} className="p-2 hover:bg-night rounded-full"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {items.length === 0 && (
                <p className="text-white/60 text-center py-12">Votre panier est vide.</p>
              )}
              {items.map((i) => (
                <div key={i.id} className="bg-night border border-border rounded-xl p-4 flex gap-3 items-center">
                  <div className="flex-1">
                    <p className="font-medium">{i.name}</p>
                    <p className="text-tiger-light text-sm">{formatFCFA(i.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => dec(i.id)} className="w-8 h-8 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                    <span className="w-6 text-center">{i.qty}</span>
                    <button onClick={() => inc(i.id)} className="w-8 h-8 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                  </div>
                  <button onClick={() => remove(i.id)} className="text-white/50 hover:text-red-400 p-1"><X className="w-4 h-4" /></button>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-border space-y-3">
                <div className="flex items-center justify-between text-lg">
                  <span className="text-white/70">Total</span>
                  <span className="font-display text-tiger-light text-2xl">{formatFCFA(total())}</span>
                </div>
                <button onClick={sendWhatsApp} className="w-full bg-tiger hover:bg-tiger-light text-night font-semibold py-3 rounded-full flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" /> Commander via WhatsApp
                </button>
                <button onClick={clear} className="w-full text-white/60 hover:text-white text-sm py-2">Vider le panier</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
