import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition, F as FloatingLeaves } from "./PageTransition-DelHpYcD.mjs";
import { u as useMenu } from "./menuStore-bjFeNSlW.mjs";
import { a as useCart, f as formatFCFA } from "./router-DmWMll1Z.mjs";
import { L as Leaf, c as Plus, S as ShoppingBag } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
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
const CATEGORIES = ["Cocktails Signature", "Cocktails Classiques", "Softs & Jus", "Bières & Vins", "Food", "Cigares & Hookah"];
function MenuPage() {
  const {
    items
  } = useMenu();
  const {
    add,
    open,
    count
  } = useCart();
  const [active, setActive] = reactExports.useState("Cocktails Signature");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-32 pb-16 px-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center opacity-30", style: {
        backgroundImage: "url(https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-night/60 via-night/80 to-night" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingLeaves, { count: 4 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-5xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl", children: "Carte de la maison" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-7xl mt-2", children: "Notre Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 mt-4 max-w-2xl mx-auto", children: "Compositions signatures, classiques revisités, et trésors gourmands — pour accompagner toutes vos soirées sous le ciel de Lomé." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-20 z-30 bg-night/95 backdrop-blur border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 py-3 w-max mx-auto", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
      setActive(c);
      const el = document.getElementById(`cat-${c}`);
      el?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, className: `whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${active === c ? "bg-tiger text-night" : "text-white/70 hover:text-white"}`, children: c }, c)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 py-16 space-y-20", children: CATEGORIES.map((cat) => {
      const list = items.filter((i) => i.category === cat);
      if (!list.length) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: `cat-${cat}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-3xl md:text-4xl mb-8 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-7 h-7 text-tiger-light" }),
          " ",
          cat
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: list.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true
        }, transition: {
          delay: i % 6 * 0.05
        }, className: `bg-night-mid border border-border rounded-xl overflow-hidden hover:border-tiger transition ${!item.available ? "opacity-50" : ""}`, children: [
          item.image && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.image, alt: item.name, loading: "lazy", className: "w-full h-full object-cover" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl", children: item.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-tiger-light font-semibold whitespace-nowrap", children: formatFCFA(item.price) })
            ] }),
            item.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm mt-2", children: item.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: !item.available, onClick: () => {
              add({
                id: item.id,
                name: item.name,
                price: item.price,
                category: item.category
              });
              open();
            }, className: "mt-4 w-full bg-jungle-deep hover:bg-jungle-mid text-white py-2 rounded-full text-sm font-medium flex items-center justify-center gap-2 transition disabled:cursor-not-allowed", children: item.available ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              " Ajouter"
            ] }) : "Épuisé" })
          ] })
        ] }, item.id)) })
      ] }, cat);
    }) }),
    count() > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: open, className: "fixed bottom-6 right-6 z-40 bg-tiger hover:bg-tiger-light text-night font-semibold rounded-full px-5 py-3 shadow-xl flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-5 h-5" }),
      " Voir le panier (",
      count(),
      ")"
    ] })
  ] });
}
export {
  MenuPage as component
};
