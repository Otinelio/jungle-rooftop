import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useMenu } from "./menuStore-bjFeNSlW.mjs";
import { u as useOrders } from "./ordersStore-CwDPGK-R.mjs";
import { u as useQrSessions } from "./qrSessionsStore-DGUu8DHL.mjs";
import { R as Route, f as formatFCFA } from "./router-DmWMll1Z.mjs";
import { L as Leaf, A as ArrowRight, c as Plus, S as ShoppingBag, b as Minus, t as CircleCheckBig } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/zustand.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function TablePage() {
  const {
    tableId
  } = Route.useParams();
  const {
    items
  } = useMenu();
  const addOrder = useOrders((s) => s.add);
  const tableLabel = useQrSessions((s) => s.getTableLabel(tableId));
  const displayTable = tableLabel ?? `Table ${tableId}`;
  const [step, setStep] = reactExports.useState("welcome");
  const [cart, setCart] = reactExports.useState([]);
  const [cat, setCat] = reactExports.useState("Cocktails Signature");
  const [name, setName] = reactExports.useState("");
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const addItem = (m) => {
    setCart((c) => {
      const ex = c.find((i) => i.id === m.id);
      if (ex) return c.map((i) => i.id === m.id ? {
        ...i,
        qty: i.qty + 1
      } : i);
      return [...c, {
        id: m.id,
        name: m.name,
        price: m.price,
        category: m.category,
        qty: 1
      }];
    });
  };
  const change = (id, d) => {
    setCart((c) => c.map((i) => i.id === id ? {
      ...i,
      qty: i.qty + d
    } : i).filter((i) => i.qty > 0));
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
      status: "En attente"
    });
    setStep("done");
    setCart([]);
  };
  const CATS = ["Cocktails Signature", "Cocktails Classiques", "Food", "Cigares & Hookah", "Softs & Jus", "Bières & Vins"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-night text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-border bg-night-mid", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-5 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-5 h-5 text-tiger-light" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg", children: "THE JUNGLE" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-tiger text-night text-sm font-semibold px-3 py-1 rounded-full", children: displayTable })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
      step === "welcome" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, exit: {
        opacity: 0
      }, className: "max-w-2xl mx-auto px-6 py-20 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
          rotate: [0, 8, -8, 0]
        }, transition: {
          duration: 4,
          repeat: Infinity
        }, className: "w-20 h-20 mx-auto rounded-full bg-jungle-deep flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-10 h-10 text-tiger-light" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl", children: [
          "Bienvenue — ",
          displayTable
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl mt-2", children: "Perché au-dessus de Lomé" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 mt-4", children: "Parcourez la carte et commandez directement depuis votre téléphone." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setStep("menu"), className: "mt-8 inline-flex items-center gap-2 bg-tiger hover:bg-tiger-light text-night font-semibold px-8 py-3 rounded-full", children: [
          "Voir la Carte ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-5 h-5" })
        ] })
      ] }, "welcome"),
      step === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, exit: {
        opacity: 0
      }, className: "max-w-2xl mx-auto px-5 pb-32", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 bg-night/95 backdrop-blur z-20 py-3 -mx-5 px-5 overflow-x-auto border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 w-max", children: CATS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c), className: `whitespace-nowrap px-3 py-1.5 rounded-full text-sm ${cat === c ? "bg-tiger text-night" : "bg-night-mid text-white/70"}`, children: c }, c)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mt-5", children: items.filter((i) => i.category === cat && i.available).map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-4 flex gap-4 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg", children: m.name }),
            m.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs", children: m.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-tiger-light font-semibold mt-1", children: formatFCFA(m.price) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => addItem(m), className: "w-10 h-10 rounded-full bg-tiger text-night flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, {}) })
        ] }, m.id)) }),
        cart.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setStep("checkout"), className: "fixed bottom-5 left-5 right-5 max-w-2xl mx-auto bg-tiger hover:bg-tiger-light text-night font-semibold py-4 rounded-full flex items-center justify-center gap-2 shadow-2xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-5 h-5" }),
          " ",
          cart.reduce((s, i) => s + i.qty, 0),
          " article(s) · ",
          formatFCFA(total)
        ] })
      ] }, "menu"),
      step === "checkout" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, exit: {
        opacity: 0
      }, className: "max-w-2xl mx-auto px-5 pb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl mt-6 mb-4", children: "Votre commande" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: cart.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-3 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: i.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-tiger-light text-sm", children: formatFCFA(i.price) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => change(i.id, -1), className: "w-8 h-8 rounded-full bg-night flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center", children: i.qty }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => change(i.id, 1), className: "w-8 h-8 rounded-full bg-night flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }) })
        ] }, i.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mt-6 text-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/70", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-tiger-light text-2xl", children: formatFCFA(total) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-white/70", children: "Votre prénom (pour vous identifier)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), className: "w-full mt-1 bg-night-mid border border-border rounded-lg px-4 py-3" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStep("menu"), className: "flex-1 border border-border py-3 rounded-full", children: "Retour" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, disabled: !name.trim() || cart.length === 0, className: "flex-1 bg-tiger text-night font-semibold py-3 rounded-full disabled:opacity-50", children: "Envoyer" })
        ] })
      ] }, "checkout"),
      step === "done" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        scale: 0.9
      }, animate: {
        opacity: 1,
        scale: 1
      }, className: "max-w-md mx-auto px-6 py-24 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-20 h-20 text-jungle-light mx-auto mb-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Commande envoyée !" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 mt-3", children: "Notre équipe arrive dans quelques instants à votre table." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          setStep("menu");
        }, className: "mt-8 bg-tiger text-night font-semibold px-6 py-3 rounded-full", children: "Nouvelle commande" })
      ] }, "done")
    ] })
  ] });
}
export {
  TablePage as component
};
