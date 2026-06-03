import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PinLogin } from "./PinLogin-3WVXGBW6.mjs";
import { u as useSettings, f as formatFCFA } from "./router-DmWMll1Z.mjs";
import { u as useMenu } from "./menuStore-bjFeNSlW.mjs";
import { u as useEvents } from "./eventsStore-C9NmZE0F.mjs";
import { u as useOrders } from "./ordersStore-CwDPGK-R.mjs";
import { Q as QRCodeSVG } from "../_libs/qrcode.react.mjs";
import { u as useQrSessions, b as buildTableScanUrl } from "./qrSessionsStore-DGUu8DHL.mjs";
import { L as Leaf, j as LayoutDashboard, U as UtensilsCrossed, h as Calendar, k as ClipboardList, Q as QrCode, l as Settings, c as Plus, m as PenLine, T as Trash2, X, n as ChevronUp, i as ChevronDown, o as Check, p as Copy, E as ExternalLink } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, B as BarChart, X as XAxis, Y as YAxis, T as Tooltip, a as Bar } from "../_libs/recharts.mjs";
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
import "../_libs/zustand.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/clsx.mjs";
import "../_libs/lodash.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
function TableQrCard({ sessionId, tableId, label, active }) {
  const { publicBaseUrl } = useSettings();
  const { updateTable, removeTable } = useQrSessions();
  const [copied, setCopied] = reactExports.useState(false);
  const url = buildTableScanUrl(tableId, publicBaseUrl || void 0);
  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `bg-night border border-border rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-center ${!active ? "opacity-50" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white p-2 rounded-lg shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeSVG, { value: url, size: 120, level: "M" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 text-center sm:text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg text-tiger-light", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs mt-1 truncate", children: url }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs mt-2", children: "Scan → menu table → commande vers l'accueil" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-3 justify-center sm:justify-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => updateTable(sessionId, tableId, { active: !active }),
            className: `text-xs px-3 py-1 rounded-full ${active ? "bg-jungle-mid text-white" : "bg-night-mid text-white/60"}`,
            children: active ? "Active" : "Inactive"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: copy, className: "text-xs px-3 py-1 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center gap-1", children: [
          copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3 h-3" }),
          " ",
          copied ? "Copié" : "Copier le lien"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: url, target: "_blank", rel: "noopener noreferrer", className: "text-xs px-3 py-1 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" }),
          " Tester"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => removeTable(sessionId, tableId), className: "text-xs px-3 py-1 rounded-full hover:text-red-400 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" }),
          " Supprimer"
        ] })
      ] })
    ] })
  ] });
}
function SessionCard({ sessionId }) {
  const session = useQrSessions((s) => s.sessions.find((item) => item.id === sessionId));
  const { activeSessionId, setActiveSession, updateSession, removeSession, addTable } = useQrSessions();
  const [expanded, setExpanded] = reactExports.useState(activeSessionId === sessionId);
  const [tableId, setTableId] = reactExports.useState("");
  const [tableLabel, setTableLabel] = reactExports.useState("");
  const add = () => {
    const id = tableId.trim();
    const label = tableLabel.trim() || `Table ${id}`;
    if (!id) return;
    if (session.tables.some((table) => table.id === id)) {
      alert("Cette table existe déjà dans la session.");
      return;
    }
    addTable(sessionId, { id, label });
    setTableId("");
    setTableLabel("");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setExpanded((v) => !v), className: "p-1 hover:text-tiger", children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-5 h-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: session.name,
            onChange: (e) => updateSession(sessionId, { name: e.target.value }),
            className: "font-display text-xl bg-transparent border-b border-transparent hover:border-border focus:border-tiger outline-none w-full"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/50 text-xs mt-1", children: [
          session.tables.length,
          " table(s) · ",
          session.tables.filter((t) => t.active).length,
          " QR actifs"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setActiveSession(sessionId),
          className: `text-xs px-3 py-1.5 rounded-full ${activeSessionId === sessionId ? "bg-tiger text-night font-semibold" : "bg-night text-white/60"}`,
          children: activeSessionId === sessionId ? "Session active" : "Activer"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => updateSession(sessionId, { active: !session.active }),
          className: `text-xs px-3 py-1.5 rounded-full ${session.active ? "bg-jungle-mid" : "bg-night text-white/50"}`,
          children: session.active ? "En service" : "Hors service"
        }
      ),
      sessionId !== "default" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeSession(sessionId), className: "p-2 hover:text-red-400", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
    ] }),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border p-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-[1fr_1fr_auto] gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            placeholder: "ID table (ex: 5, terrasse-a)",
            value: tableId,
            onChange: (e) => setTableId(e.target.value),
            className: "bg-night border border-border rounded-lg px-3 py-2 text-sm"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            placeholder: "Libellé (ex: Table Terrasse 5)",
            value: tableLabel,
            onChange: (e) => setTableLabel(e.target.value),
            className: "bg-night border border-border rounded-lg px-3 py-2 text-sm"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: add, className: "bg-tiger text-night font-semibold px-4 py-2 rounded-full flex items-center justify-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          " Ajouter"
        ] })
      ] }),
      session.tables.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-center py-8", children: "Aucune table. Ajoutez-en pour générer les QR codes." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid lg:grid-cols-2 gap-3", children: session.tables.map((table) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableQrCard, { sessionId, tableId: table.id, label: table.label, active: table.active }, table.id)) })
    ] })
  ] });
}
function QrSessionsAdmin() {
  const { sessions, addSession } = useQrSessions();
  const { publicBaseUrl, setSettings } = useSettings();
  const [baseUrl, setBaseUrl] = reactExports.useState(publicBaseUrl);
  const saveBaseUrl = () => {
    setSettings({ publicBaseUrl: baseUrl.trim() });
    alert("URL de base enregistrée");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6 flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Codes QR — Tables" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm mt-1", children: "Chaque QR ouvre le menu scan de la table. Les commandes arrivent sur l'écran accueil." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => {
            const name = prompt("Nom de la session (ex: Soirée VIP, Brunch dimanche)");
            if (name?.trim()) addSession(name.trim());
          },
          className: "bg-tiger text-night px-5 py-2 rounded-full font-semibold flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            " Nouvelle session"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm text-white/70 mb-1", children: "URL publique du site (pour les QR imprimés)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            placeholder: "https://jungle-rooftop.vercel.app",
            value: baseUrl,
            onChange: (e) => setBaseUrl(e.target.value),
            className: "flex-1 min-w-[240px] bg-night border border-border rounded-lg px-3 py-2 text-sm"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: saveBaseUrl, className: "bg-jungle-mid hover:bg-jungle-light px-4 py-2 rounded-full text-sm", children: "Enregistrer" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/40 text-xs mt-2 flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-3 h-3" }),
        " Laissez vide pour utiliser l'URL actuelle (",
        typeof window !== "undefined" ? window.location.origin : "…",
        ")"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: sessions.map((session) => /* @__PURE__ */ jsxRuntimeExports.jsx(SessionCard, { sessionId: session.id }, session.id)) })
  ] });
}
function AdminPage() {
  const {
    adminPin
  } = useSettings();
  const [unlocked, setUnlocked] = reactExports.useState(false);
  const [tab, setTab] = reactExports.useState("dashboard");
  if (!unlocked) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinLogin, { label: "Code Admin", expected: adminPin, onUnlock: () => setUnlocked(true) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-night flex flex-col md:flex-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "md:w-64 bg-jungle-deep md:min-h-screen p-5 border-b md:border-b-0 md:border-r border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-6 h-6 text-tiger-light" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl", children: "Admin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex md:flex-col gap-1 overflow-x-auto", children: [{
        id: "dashboard",
        label: "Tableau de Bord",
        icon: LayoutDashboard
      }, {
        id: "menu",
        label: "Gestion Menu",
        icon: UtensilsCrossed
      }, {
        id: "events",
        label: "Événements",
        icon: Calendar
      }, {
        id: "orders",
        label: "Historique",
        icon: ClipboardList
      }, {
        id: "qr",
        label: "Codes QR",
        icon: QrCode
      }, {
        id: "settings",
        label: "Paramètres",
        icon: Settings
      }].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(i.id), className: `flex items-center gap-3 px-4 py-2.5 rounded-lg text-left whitespace-nowrap transition ${tab === i.id ? "bg-tiger text-night font-semibold" : "text-white/80 hover:bg-jungle-mid"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(i.icon, { className: "w-4 h-4" }),
        " ",
        i.label
      ] }, i.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 p-6 md:p-10 overflow-x-auto", children: [
      tab === "dashboard" && /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, {}),
      tab === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuAdmin, {}),
      tab === "events" && /* @__PURE__ */ jsxRuntimeExports.jsx(EventsAdmin, {}),
      tab === "orders" && /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersAdmin, {}),
      tab === "qr" && /* @__PURE__ */ jsxRuntimeExports.jsx(QrSessionsAdmin, {}),
      tab === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsAdmin, {})
    ] })
  ] });
}
function Dashboard() {
  const {
    orders
  } = useOrders();
  const {
    events
  } = useEvents();
  const today = orders.filter((o) => Date.now() - o.timestamp < 864e5);
  const revenue = today.reduce((s, o) => s + o.total, 0);
  const next = events[0];
  const byHour = Array.from({
    length: 12
  }, (_, h) => {
    const hour = h + 12;
    const n = today.filter((o) => new Date(o.timestamp).getHours() === hour).length;
    return {
      hour: `${hour}h`,
      commandes: n
    };
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl mb-6", children: "Tableau de Bord" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { label: "Commandes aujourd'hui", value: today.length.toString() }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { label: "Revenus du jour", value: formatFCFA(revenue) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { label: "Prochain événement", value: next?.name ?? "—" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KPI, { label: "Heure d'ouverture", value: "17h00" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl mb-4", children: "Commandes par heure" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
        width: "100%",
        height: 280
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: byHour, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "hour", stroke: "var(--sand)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { stroke: "var(--sand)", allowDecimals: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
          background: "var(--night-mid)",
          border: "1px solid var(--border)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "commandes", fill: "var(--tiger)", radius: [6, 6, 0, 0] })
      ] }) }) })
    ] })
  ] });
}
function KPI({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs uppercase tracking-wider", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl text-tiger-light mt-2 truncate", children: value })
  ] });
}
function MenuAdmin() {
  const {
    items,
    add,
    update,
    remove
  } = useMenu();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const save = (m) => {
    if (editing) update(editing.id, m);
    else add({
      ...m,
      id: `m${Date.now()}`
    });
    setShowForm(false);
    setEditing(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Gestion Menu" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setEditing(null);
        setShowForm(true);
      }, className: "bg-tiger text-night px-5 py-2 rounded-full font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
        " Ajouter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: items.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `bg-night-mid border border-border rounded-lg p-3 flex items-center gap-3 ${!m.available ? "opacity-60" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: m.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/50", children: m.category })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-tiger-light font-semibold", children: formatFCFA(m.price) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => update(m.id, {
        available: !m.available
      }), className: `text-xs px-3 py-1 rounded-full ${m.available ? "bg-jungle-mid text-white" : "bg-night text-white/60"}`, children: m.available ? "Disponible" : "Épuisé" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        setEditing(m);
        setShowForm(true);
      }, className: "p-2 hover:text-tiger", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(m.id), className: "p-2 hover:text-red-400", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
    ] }, m.id)) }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuFormModal, { initial: editing, onSave: save, onClose: () => {
      setShowForm(false);
      setEditing(null);
    } })
  ] });
}
function MenuFormModal({
  initial,
  onSave,
  onClose
}) {
  const [m, setM] = reactExports.useState(initial ?? {
    id: "",
    category: "Cocktails Signature",
    name: "",
    description: "",
    price: 0,
    image: "",
    available: true
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-2xl p-6 w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl", children: initial ? "Modifier" : "Nouvel article" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Nom", value: m.name, onChange: (e) => setM({
        ...m,
        name: e.target.value
      }), className: "w-full bg-night border border-border rounded-lg px-3 py-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: m.category, onChange: (e) => setM({
        ...m,
        category: e.target.value
      }), className: "w-full bg-night border border-border rounded-lg px-3 py-2", children: ["Cocktails Signature", "Cocktails Classiques", "Softs & Jus", "Bières & Vins", "Food", "Cigares & Hookah"].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", placeholder: "Prix (FCFA)", value: m.price, onChange: (e) => setM({
        ...m,
        price: Number(e.target.value)
      }), className: "w-full bg-night border border-border rounded-lg px-3 py-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Description", value: m.description ?? "", onChange: (e) => setM({
        ...m,
        description: e.target.value
      }), rows: 2, className: "w-full bg-night border border-border rounded-lg px-3 py-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "URL image", value: m.image ?? "", onChange: (e) => setM({
        ...m,
        image: e.target.value
      }), className: "w-full bg-night border border-border rounded-lg px-3 py-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: m.available, onChange: (e) => setM({
          ...m,
          available: e.target.checked
        }), className: "accent-tiger" }),
        " Disponible"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSave(m), className: "w-full bg-tiger text-night font-semibold py-2.5 rounded-full", children: "Enregistrer" })
    ] })
  ] }) });
}
function EventsAdmin() {
  const {
    events,
    add,
    update,
    remove
  } = useEvents();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const save = (e) => {
    if (editing) update(editing.id, e);
    else add({
      ...e,
      id: `e${Date.now()}`
    });
    setShowForm(false);
    setEditing(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Événements" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setEditing(null);
        setShowForm(true);
      }, className: "bg-tiger text-night px-5 py-2 rounded-full font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
        " Ajouter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: events.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-4 flex gap-3 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: e.image, alt: "", className: "w-16 h-16 rounded-lg object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg truncate", children: e.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-tiger", children: [
          e.date,
          " · ",
          e.time
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => update(e.id, {
        featured: !e.featured
      }), className: `text-xs px-3 py-1 rounded-full ${e.featured ? "bg-tiger text-night" : "bg-night text-white/60"}`, children: e.featured ? "En vedette" : "Mettre en avant" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        setEditing(e);
        setShowForm(true);
      }, className: "p-2 hover:text-tiger", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(e.id), className: "p-2 hover:text-red-400", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
    ] }, e.id)) }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsx(EventFormModal, { initial: editing, onSave: save, onClose: () => {
      setShowForm(false);
      setEditing(null);
    } })
  ] });
}
function EventFormModal({
  initial,
  onSave,
  onClose
}) {
  const [e, setE] = reactExports.useState(initial ?? {
    id: "",
    name: "",
    date: "",
    time: "20h00",
    type: "DJ Set",
    description: "",
    image: "",
    featured: false
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-2xl p-6 w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl", children: initial ? "Modifier" : "Nouvel événement" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Nom", value: e.name, onChange: (ev) => setE({
        ...e,
        name: ev.target.value
      }), className: "w-full bg-night border border-border rounded-lg px-3 py-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Date", value: e.date, onChange: (ev) => setE({
          ...e,
          date: ev.target.value
        }), className: "w-full bg-night border border-border rounded-lg px-3 py-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Heure", value: e.time, onChange: (ev) => setE({
          ...e,
          time: ev.target.value
        }), className: "w-full bg-night border border-border rounded-lg px-3 py-2" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: e.type, onChange: (ev) => setE({
        ...e,
        type: ev.target.value
      }), className: "w-full bg-night border border-border rounded-lg px-3 py-2", children: ["DJ Set", "Buffet", "Soirée Thématique", "Jazz Night", "Saint-Valentin"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: t }, t)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Description", rows: 3, value: e.description, onChange: (ev) => setE({
        ...e,
        description: ev.target.value
      }), className: "w-full bg-night border border-border rounded-lg px-3 py-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "URL image", value: e.image, onChange: (ev) => setE({
        ...e,
        image: ev.target.value
      }), className: "w-full bg-night border border-border rounded-lg px-3 py-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: e.featured, onChange: (ev) => setE({
          ...e,
          featured: ev.target.checked
        }), className: "accent-tiger" }),
        " Mettre en avant"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSave(e), className: "w-full bg-tiger text-night font-semibold py-2.5 rounded-full", children: "Enregistrer" })
    ] })
  ] }) });
}
function OrdersAdmin() {
  const {
    orders,
    remove
  } = useOrders();
  const [statusFilter, setStatusFilter] = reactExports.useState("Tout");
  const filtered = orders.filter((o) => statusFilter === "Tout" || o.status === statusFilter);
  const exportClip = () => {
    const text = orders.map((o) => `${new Date(o.timestamp).toLocaleString("fr-FR")} - Table ${o.tableId} - ${o.guestName} - ${formatFCFA(o.total)} - ${o.status}`).join("\n");
    navigator.clipboard.writeText(text);
    alert("Historique copié dans le presse-papier");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6 flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Historique Commandes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: statusFilter, onChange: (e) => setStatusFilter(e.target.value), className: "bg-night-mid border border-border rounded-full px-4 py-2 text-sm", children: ["Tout", "En attente", "En préparation", "Servi"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: s }, s)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: exportClip, className: "bg-tiger text-night font-semibold px-4 py-2 rounded-full text-sm", children: "Exporter" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-center py-12", children: "Aucune commande." }),
      filtered.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-lg p-4 flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-tiger font-bold", children: [
          "Table ",
          o.tableId
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80", children: o.guestName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50 text-xs", children: new Date(o.timestamp).toLocaleString("fr-FR") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-tiger-light font-semibold", children: formatFCFA(o.total) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-night px-2 py-1 rounded-full", children: o.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(o.id), className: "p-2 hover:text-red-400", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
      ] }, o.id))
    ] })
  ] });
}
function SettingsAdmin() {
  const s = useSettings();
  const [form, setForm] = reactExports.useState({
    receptionPin: s.receptionPin,
    adminPin: s.adminPin,
    whatsapp: s.whatsapp,
    hours: s.hours,
    maintenance: s.maintenance
  });
  const save = () => {
    s.setSettings(form);
    alert("Paramètres enregistrés");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl mb-6", children: "Paramètres" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 bg-night-mid border border-border rounded-xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Code Accueil", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.receptionPin, onChange: (e) => setForm({
        ...form,
        receptionPin: e.target.value
      }), className: "input-admin" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Code Admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.adminPin, onChange: (e) => setForm({
        ...form,
        adminPin: e.target.value
      }), className: "input-admin" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Numéro WhatsApp (sans +)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.whatsapp, onChange: (e) => setForm({
        ...form,
        whatsapp: e.target.value
      }), className: "input-admin" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Horaires d'ouverture", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.hours, onChange: (e) => setForm({
        ...form,
        hours: e.target.value
      }), className: "input-admin" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: form.maintenance, onChange: (e) => setForm({
          ...form,
          maintenance: e.target.checked
        }), className: "accent-tiger" }),
        " Mode maintenance"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "w-full bg-tiger text-night font-semibold py-3 rounded-full", children: "Enregistrer" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `.input-admin { width: 100%; background: var(--night); border: 1px solid var(--border); border-radius: 10px; padding: 0.5rem 0.75rem; color: var(--white); }` })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm text-white/70 mb-1", children: label }),
    children
  ] });
}
export {
  AdminPage as component
};
