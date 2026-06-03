import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition, F as FloatingLeaves } from "./PageTransition-DelHpYcD.mjs";
import { u as useEvents } from "./eventsStore-C9NmZE0F.mjs";
import { u as useSettings, b as buildWhatsAppUrl } from "./router-DmWMll1Z.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { h as Calendar, C as Clock, d as MessageCircle, i as ChevronDown } from "../_libs/lucide-react.mjs";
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
const PAST = ["https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=800&q=80", "https://images.unsplash.com/photo-1571266028243-e1f6c5fa4b6c?w=800&q=80", "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80", "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80", "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80", "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80"];
function EvenementsPage() {
  const {
    events
  } = useEvents();
  const {
    whatsapp
  } = useSettings();
  const [archiveOpen, setArchiveOpen] = reactExports.useState(false);
  const rsvp = (name, date) => {
    const msg = `Bonjour, je souhaite participer à l'événement ${name} le ${date}. Réservation pour 2 personnes. Merci !`;
    window.open(buildWhatsAppUrl(whatsapp, msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-32 pb-16 px-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center opacity-25", style: {
        backgroundImage: "url(https://images.unsplash.com/photo-1571266028243-e1f6c5fa4b6c?w=1920&q=80)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-night/60 to-night" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingLeaves, { count: 5 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-5xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl", children: "Programmation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-7xl mt-2", children: "Nos Prochaines Soirées" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6", children: events.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.08
      }, className: "bg-night-mid border-l-4 border-jungle-mid rounded-xl overflow-hidden hover:border-tiger transition group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: e.image, alt: e.name, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-105 transition duration-500" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest bg-jungle-deep text-tiger-light px-3 py-1 rounded-full", children: e.type }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl", children: e.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-tiger mt-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
              " ",
              e.date
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
              " ",
              e.time
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 mt-3", children: e.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => rsvp(e.name, e.date), className: "mt-5 inline-flex items-center gap-2 bg-tiger hover:bg-tiger-light text-night font-semibold px-6 py-2.5 rounded-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
            " Je viens"
          ] })
        ] })
      ] }, e.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setArchiveOpen((o) => !o), className: "w-full flex items-center justify-between bg-night-mid border border-border rounded-xl p-5 hover:border-tiger transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl", children: "Nos Dernières Soirées" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `w-6 h-6 transition ${archiveOpen ? "rotate-180" : ""}` })
        ] }),
        archiveOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          opacity: 0,
          height: 0
        }, animate: {
          opacity: 1,
          height: "auto"
        }, className: "grid grid-cols-2 md:grid-cols-3 gap-4 mt-6", children: PAST.map((src) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square overflow-hidden rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", loading: "lazy", className: "w-full h-full object-cover hover:scale-110 transition duration-500" }) }, src)) })
      ] })
    ] })
  ] });
}
export {
  EvenementsPage as component
};
