import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PinLogin } from "./PinLogin-3WVXGBW6.mjs";
import { u as useOrders } from "./ordersStore-CwDPGK-R.mjs";
import { u as useSettings, f as formatFCFA } from "./router-DmWMll1Z.mjs";
import { L as Leaf, C as Clock } from "../_libs/lucide-react.mjs";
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
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1e3);
  if (s < 60) return `il y a ${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  return `il y a ${h}h`;
}
const STATUS_COLORS = {
  "En attente": "#E8A04A",
  "En préparation": "#3B82F6",
  "Servi": "#3A7A5A"
};
function ReceptionPage() {
  const {
    receptionPin
  } = useSettings();
  const [unlocked, setUnlocked] = reactExports.useState(false);
  const {
    orders,
    setStatus
  } = useOrders();
  const [now, setNow] = reactExports.useState(Date.now());
  const lastCount = reactExports.useRef(orders.length);
  reactExports.useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 5e3);
    return () => clearInterval(t);
  }, []);
  reactExports.useEffect(() => {
    if (orders.length > lastCount.current && unlocked) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = new Ctx();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.frequency.value = 880;
        g.gain.value = 0.1;
        o.start();
        o.stop(ctx.currentTime + 0.2);
      } catch {
      }
    }
    lastCount.current = orders.length;
  }, [orders.length, unlocked]);
  const sorted = reactExports.useMemo(() => [...orders].filter((o) => o.status !== "Servi" || now - o.timestamp < 12e4).sort((a, b) => b.timestamp - a.timestamp), [orders, now]);
  const pending = sorted.filter((o) => o.status !== "Servi").length;
  const todayOrders = orders.filter((o) => Date.now() - o.timestamp < 864e5);
  const revenue = todayOrders.reduce((s, o) => s + o.total, 0);
  const topItem = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    todayOrders.forEach((o) => o.items.forEach((i) => m.set(i.name, (m.get(i.name) ?? 0) + i.qty)));
    let best = "—", n = 0;
    m.forEach((v, k) => {
      if (v > n) {
        best = k;
        n = v;
      }
    });
    return best;
  }, [todayOrders]);
  const activeTables = new Set(sorted.filter((o) => o.status !== "Servi").map((o) => o.tableId)).size;
  if (!unlocked) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinLogin, { label: "Code Accueil", expected: receptionPin, onUnlock: () => setUnlocked(true) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-night", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-night-mid border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-6 h-6 text-tiger-light" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl", children: "THE JUNGLE — Accueil" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/70 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
          " ",
          new Date(now).toLocaleTimeString("fr-FR")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bg-tiger text-night font-semibold rounded-full px-4 py-1 text-sm", children: [
          pending,
          " en attente"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { title: "Commandes du jour", value: todayOrders.length.toString() }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { title: "Chiffre d'affaires", value: formatFCFA(revenue) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { title: "Article le + commandé", value: topItem }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { title: "Tables actives", value: activeTables.toString() })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 pb-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4", children: [
      sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 col-span-full text-center py-20", children: "Aucune commande pour le moment." }),
      sorted.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-tiger font-bold text-lg", children: [
              "Table ",
              o.tableId
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80", children: o.guestName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full", style: {
              background: STATUS_COLORS[o.status]
            } }),
            o.status
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-1 text-sm text-white/80", children: o.items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            i.qty,
            "× ",
            i.name
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: formatFCFA(i.price * i.qty) })
        ] }, i.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border mt-3 pt-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50 text-xs", children: timeAgo(o.timestamp) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-tiger-light text-lg", children: formatFCFA(o.total) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
          o.status === "En attente" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStatus(o.id, "En préparation"), className: "flex-1 bg-jungle-mid hover:bg-jungle-light text-white text-sm py-2 rounded-full", children: "Prendre en charge" }),
          o.status === "En préparation" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStatus(o.id, "Servi"), className: "flex-1 bg-tiger hover:bg-tiger-light text-night text-sm font-semibold py-2 rounded-full", children: "Marquer Servi" }),
          o.status === "Servi" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-center text-white/50 text-sm py-2", children: "Archivage auto…" })
        ] })
      ] }, o.id))
    ] })
  ] });
}
function Stat({
  title,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs uppercase tracking-wider", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl text-tiger-light mt-1 truncate", children: value })
  ] });
}
export {
  ReceptionPage as component
};
