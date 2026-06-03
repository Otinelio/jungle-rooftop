import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, b as useRouterState, O as Outlet, H as HeadContent, S as Scripts, d as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as create, p as persist } from "../_libs/zustand.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import { L as Leaf, X, M as Menu, I as Instagram, F as Facebook, a as MapPin, P as Phone, C as Clock, S as ShoppingBag, b as Minus, c as Plus, d as MessageCircle } from "../_libs/lucide-react.mjs";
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
const appCss = "/assets/styles-DseuFMyv.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/galerie", label: "Galerie" },
  { to: "/evenements", label: "Événements" },
  { to: "/reserver", label: "Réserver" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => setOpen(false), [pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-night/95 backdrop-blur-md border-b border-border" : "bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 text-white", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex w-9 h-9 rounded-full bg-jungle-deep items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-5 h-5 text-tiger-light" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl tracking-wide", children: "THE JUNGLE" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden md:flex items-center gap-8", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: l.to,
              className: "text-sm font-medium text-white/85 hover:text-white relative py-2",
              activeProps: { className: "text-white" },
              activeOptions: { exact: l.to === "/" },
              children: ({ isActive }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: l.label }),
                isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.span,
                  {
                    layoutId: "nav-underline",
                    className: "absolute left-0 right-0 -bottom-0.5 h-0.5 bg-tiger"
                  }
                )
              ] })
            },
            l.to
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/reserver",
              className: "bg-tiger hover:bg-tiger-light text-night font-semibold px-5 py-2.5 rounded-full transition-colors text-sm",
              children: "Réserver une Table"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              "aria-label": "Menu",
              onClick: () => setOpen((o) => !o),
              className: "md:hidden text-white p-2",
              children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, {})
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -20 },
            className: "md:hidden bg-night border-t border-border",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6 flex flex-col gap-4", children: [
              links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: l.to,
                  className: "text-white/90 text-lg font-medium",
                  activeProps: { className: "text-tiger" },
                  activeOptions: { exact: l.to === "/" },
                  children: l.label
                },
                l.to
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/reserver",
                  className: "mt-2 bg-tiger text-night text-center font-semibold py-3 rounded-full",
                  children: "Réserver une Table"
                }
              )
            ] })
          }
        ) })
      ]
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "relative bg-night border-t border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 opacity-[0.04] pointer-events-none", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "absolute -top-10 -left-10 w-72 h-72 text-jungle-light rotate-12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "absolute bottom-0 right-0 w-96 h-96 text-jungle-light -rotate-45" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-3 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex w-9 h-9 rounded-full bg-jungle-deep items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-5 h-5 text-tiger-light" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl", children: "THE JUNGLE" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-xl", children: "Perché au-dessus de Lomé" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", "aria-label": "Instagram", className: "w-10 h-10 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center justify-center transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", "aria-label": "Facebook", className: "w-10 h-10 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center justify-center transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { className: "w-5 h-5" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm uppercase tracking-widest text-tiger mb-4", children: "Navigation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-white/80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-white", children: "Accueil" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "hover:text-white", children: "Menu" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/galerie", className: "hover:text-white", children: "Galerie" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/evenements", className: "hover:text-white", children: "Événements" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserver", className: "hover:text-white", children: "Réserver" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm uppercase tracking-widest text-tiger mb-4", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-white/80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-tiger-light shrink-0" }),
            " Maison Mayaki, 4ème étage, Adidogomé, face à SAVANIA, Lomé"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5 text-tiger-light shrink-0" }),
            " +228 97 07 77 77"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-tiger-light shrink-0" }),
            " Lun–Dim : 17h–00h"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative border-t border-border py-6 text-center text-white/50 text-sm", children: "© 2025 The Jungle Rooftop — Maison Mayaki" })
  ] });
}
const useCart = create()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      add: (item) => set((s) => {
        const existing = s.items.find((i) => i.id === item.id);
        if (existing) {
          return {
            items: s.items.map(
              (i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i
            )
          };
        }
        return { items: [...s.items, { ...item, qty: 1 }], isOpen: true };
      }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      inc: (id) => set((s) => ({
        items: s.items.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i)
      })),
      dec: (id) => set((s) => ({
        items: s.items.map((i) => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter((i) => i.qty > 0)
      })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      total: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),
      count: () => get().items.reduce((s, i) => s + i.qty, 0)
    }),
    { name: "jungle_cart" }
  )
);
const useSettings = create()(
  persist(
    (set) => ({
      whatsapp: "22897077777",
      hours: "Lun–Dim : 17h–00h",
      receptionPin: "9999",
      adminPin: "9999",
      maintenance: false,
      publicBaseUrl: "",
      setSettings: (patch) => set((s) => ({ ...s, ...patch }))
    }),
    { name: "jungle_settings" }
  )
);
const formatFCFA = (n) => `${n.toLocaleString("fr-FR")} FCFA`;
const buildWhatsAppUrl = (phone, message) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
function CartDrawer() {
  const { items, isOpen, close, inc, dec, remove, total, clear } = useCart();
  const { whatsapp } = useSettings();
  const sendWhatsApp = () => {
    const lines = items.map((i) => `- ${i.qty} x ${i.name} — ${formatFCFA(i.price * i.qty)}`).join("\n");
    const msg = `Bonjour The Jungle Rooftop,

Voici ma commande :
${lines}

Total estimé : ${formatFCFA(total())}

Merci !`;
    window.open(buildWhatsAppUrl(whatsapp, msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 bg-black/70 z-[60]",
        onClick: close
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "spring", damping: 28, stiffness: 220 },
        className: "fixed right-0 top-0 bottom-0 w-full max-w-md bg-night-mid border-l border-border z-[61] flex flex-col",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 border-b border-border flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-5 h-5 text-tiger" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl", children: "Votre commande" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: close, className: "p-2 hover:bg-night rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5 space-y-3", children: [
            items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-center py-12", children: "Votre panier est vide." }),
            items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night border border-border rounded-xl p-4 flex gap-3 items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: i.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-tiger-light text-sm", children: formatFCFA(i.price) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => dec(i.id), className: "w-8 h-8 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center", children: i.qty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => inc(i.id), className: "w-8 h-8 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(i.id), className: "text-white/50 hover:text-red-400 p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }) })
            ] }, i.id))
          ] }),
          items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 border-t border-border space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/70", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-tiger-light text-2xl", children: formatFCFA(total()) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: sendWhatsApp, className: "w-full bg-tiger hover:bg-tiger-light text-night font-semibold py-3 rounded-full flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
              " Commander via WhatsApp"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: clear, className: "w-full text-white/60 hover:text-white text-sm py-2", children: "Vider le panier" })
          ] })
        ]
      }
    )
  ] }) });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-night px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-8xl text-tiger", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-display text-2xl", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-white/60", children: "Cette page s'est perdue dans la jungle." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "mt-6 inline-flex bg-tiger text-night font-semibold px-6 py-3 rounded-full", children: "Retour à l'accueil" })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-night px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl", children: "Une erreur est survenue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-white/60", children: "Réessayez ou retournez à l'accueil." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        router2.invalidate();
        reset();
      }, className: "bg-tiger text-night font-semibold px-5 py-2.5 rounded-full", children: "Réessayer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "border border-border px-5 py-2.5 rounded-full", children: "Accueil" })
    ] })
  ] }) });
}
const Route$8 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "The Jungle Rooftop — Skybar & Lounge Lomé" },
      { name: "description", content: "Urban Tropical Escape — Perché au-dessus de Lomé. Cocktails, DJ live, gastronomie, cigares et vue panoramique au 4ème étage de Maison Mayaki, Adidogomé." },
      { name: "theme-color", content: "#1F4D3A" },
      { property: "og:title", content: "The Jungle Rooftop — Skybar & Lounge Lomé" },
      { property: "og:description", content: "Urban Tropical Escape — Perché au-dessus de Lomé." },
      { property: "og:type", content: "website" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@1,400;1,600&display=swap"
      },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$8.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bare = pathname.startsWith("/table") || pathname.startsWith("/reception") || pathname.startsWith("/admin");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    !bare && /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: !bare ? "min-h-screen" : "", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }, pathname) }),
    !bare && /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    !bare && /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {})
  ] });
}
const $$splitComponentImporter$7 = () => import("./reserver-IWE0ltw1.mjs");
const Route$7 = createFileRoute("/reserver")({
  head: () => ({
    meta: [{
      title: "Réserver une table — The Jungle Rooftop Lomé"
    }, {
      name: "description",
      content: "Réservez votre table au Jungle Rooftop, skybar au 4ème étage de Maison Mayaki, Adidogomé. Cocktails, dîner, buffet du dimanche."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./reception-BulyIUnm.mjs");
const Route$6 = createFileRoute("/reception")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./menu-An0MVIqq.mjs");
const Route$5 = createFileRoute("/menu")({
  head: () => ({
    meta: [{
      title: "Menu & Boissons — The Jungle Rooftop Lomé"
    }, {
      name: "description",
      content: "Cocktails signature, classiques, food, cigares et hookah. Découvrez le menu complet du rooftop The Jungle à Adidogomé, Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./galerie-xYCCs8bG.mjs");
const Route$4 = createFileRoute("/galerie")({
  head: () => ({
    meta: [{
      title: "Galerie — The Jungle Rooftop Lomé"
    }, {
      name: "description",
      content: "Découvrez l'ambiance du Jungle Rooftop en images : cocktails, soirées, vue panoramique, buffet dominical."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./evenements-CBcrlcKj.mjs");
const Route$3 = createFileRoute("/evenements")({
  head: () => ({
    meta: [{
      title: "Événements & Soirées — The Jungle Rooftop"
    }, {
      name: "description",
      content: "Jazz Night, DJ sets afrobeats, buffet du dimanche, soirées thématiques — découvrez les prochaines soirées du Jungle Rooftop à Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./admin-BQ6WeujW.mjs");
const Route$2 = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-CkBbeFeu.mjs");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "The Jungle Rooftop — Skybar Urbain Tropical à Lomé"
    }, {
      name: "description",
      content: "Cocktails artisanaux, DJ live, gastronomie et vue panoramique au 4ème étage de Maison Mayaki, Adidogomé. Réservez votre table."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./table._tableId-sK4JJ8t4.mjs");
const Route = createFileRoute("/table/$tableId")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ReserverRoute = Route$7.update({
  id: "/reserver",
  path: "/reserver",
  getParentRoute: () => Route$8
});
const ReceptionRoute = Route$6.update({
  id: "/reception",
  path: "/reception",
  getParentRoute: () => Route$8
});
const MenuRoute = Route$5.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => Route$8
});
const GalerieRoute = Route$4.update({
  id: "/galerie",
  path: "/galerie",
  getParentRoute: () => Route$8
});
const EvenementsRoute = Route$3.update({
  id: "/evenements",
  path: "/evenements",
  getParentRoute: () => Route$8
});
const AdminRoute = Route$2.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$8
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$8
});
const TableTableIdRoute = Route.update({
  id: "/table/$tableId",
  path: "/table/$tableId",
  getParentRoute: () => Route$8
});
const rootRouteChildren = {
  IndexRoute,
  AdminRoute,
  EvenementsRoute,
  GalerieRoute,
  MenuRoute,
  ReceptionRoute,
  ReserverRoute,
  TableTableIdRoute
};
const routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route as R,
  useCart as a,
  buildWhatsAppUrl as b,
  formatFCFA as f,
  router as r,
  useSettings as u
};
