import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition, F as FloatingLeaves } from "./PageTransition-DelHpYcD.mjs";
import { u as useMenu } from "./menuStore-bjFeNSlW.mjs";
import { u as useEvents } from "./eventsStore-C9NmZE0F.mjs";
import { a as useCart, u as useSettings, f as formatFCFA, b as buildWhatsAppUrl } from "./router-DmWMll1Z.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { L as Leaf, i as ChevronDown, C as Clock, B as Building, r as Eye, h as Calendar, G as GlassWater, s as Music, W as Wind, A as ArrowRight, d as MessageCircle } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const HERO = "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1920&q=80";
function HomePage() {
  const {
    items
  } = useMenu();
  const {
    events
  } = useEvents();
  const {
    add,
    open
  } = useCart();
  const {
    whatsapp
  } = useSettings();
  const [tab, setTab] = reactExports.useState("Cocktails Signature");
  const featured = items.filter((i) => i.category === tab && i.available).slice(0, 4);
  const nextEvent = events.find((e) => e.featured) ?? events[0];
  const rsvp = () => {
    const msg = `Bonjour The Jungle Rooftop, je souhaite participer à l'événement ${nextEvent.name} le ${nextEvent.date}. Réservation pour 2 personnes. Merci !`;
    window.open(buildWhatsAppUrl(whatsapp, msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center scale-110", style: {
        backgroundImage: `url(${HERO})`
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 hero-overlay" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingLeaves, { count: 6 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-6 max-w-5xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.1
        }, className: "inline-flex items-center gap-2 bg-jungle-deep/70 backdrop-blur border border-jungle-light/30 rounded-full px-4 py-2 text-sm text-white/90 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-4 h-4 text-tiger-light" }),
          "Skybar & Rooftop · Adidogomé, Lomé"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.h1, { initial: {
          opacity: 0,
          y: 30
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.2
        }, className: "font-display font-black text-white leading-none", style: {
          fontSize: "clamp(3rem, 12vw, 8rem)"
        }, children: "THE JUNGLE" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0
        }, animate: {
          opacity: 1
        }, transition: {
          delay: 0.4
        }, className: "font-accent text-tiger-light text-3xl md:text-5xl mt-2", children: "Perché au-dessus de Lomé" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0
        }, animate: {
          opacity: 1
        }, transition: {
          delay: 0.5
        }, className: "text-white/80 mt-6 max-w-2xl mx-auto", children: "Cocktails artisanaux · DJs live · Gastronomie · Cigares · Vue panoramique" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.6
        }, className: "mt-10 flex flex-col sm:flex-row gap-4 justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserver", className: "bg-tiger hover:bg-tiger-light text-night font-semibold px-8 py-4 rounded-full transition-all hover:scale-105", children: "Réserver une Table" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "border border-white/60 hover:bg-white/10 text-white font-medium px-8 py-4 rounded-full transition", children: "Voir le Menu" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-10 bounce-soft", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-8 h-8 text-white/70" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-night-mid border-y border-jungle-deep py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8", children: [{
      icon: Clock,
      label: "17h–00h",
      sub: "Lun–Dim"
    }, {
      icon: Building,
      label: "4ème Étage",
      sub: "Maison Mayaki"
    }, {
      icon: Eye,
      label: "Vue 360°",
      sub: "Sur Lomé"
    }, {
      icon: Calendar,
      label: "Ouvert 7j/7",
      sub: "Toute l'année"
    }].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.1
    }, className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "w-7 h-7 text-tiger mx-auto mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-white", children: s.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/60 text-sm", children: s.sub })
    ] }, i)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl", children: "Une parenthèse tropicale" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl mt-2", children: "L'Expérience Jungle" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: [{
        icon: GlassWater,
        title: "Cocktails Signature",
        desc: "Compositions artisanales élaborées par nos mixologistes, chaque verre raconte une histoire."
      }, {
        icon: Music,
        title: "DJ Sets & Ambiance",
        desc: "Des sets soigneusement sélectionnés pour chaque soirée — jazz, afrobeats, lounge, et plus encore."
      }, {
        icon: Wind,
        title: "Vue Panoramique",
        desc: "Perché au 4ème étage de Maison Mayaki, découvrez Lomé depuis les hauteurs."
      }].map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.1
      }, className: "group relative bg-night-mid border-l-4 border-jungle-mid rounded-xl p-8 hover:-translate-y-1 transition-all hover:shadow-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 inset-x-0 h-0.5 bg-tiger scale-x-0 group-hover:scale-x-100 transition-transform origin-left" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { className: "w-10 h-10 text-tiger-light mb-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl mb-2", children: c.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70", children: c.desc })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6 bg-night-mid", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl", children: "Sélection du moment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl mt-1", children: "Ce Soir au Menu" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: ["Cocktails Signature", "Food", "Cigares & Hookah"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(t), className: `px-5 py-2 rounded-full text-sm font-medium transition ${tab === t ? "bg-tiger text-night" : "bg-night border border-border text-white/80 hover:border-tiger"}`, children: t }, t)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5", children: featured.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.08
      }, className: "bg-night rounded-xl overflow-hidden border border-border group hover:border-tiger transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] bg-jungle-deep overflow-hidden", children: item.image ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.image, alt: item.name, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-105 transition duration-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-tiger-light", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-12 h-12" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg leading-tight", children: item.name }),
          item.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm mt-1 line-clamp-2", children: item.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-tiger-light font-semibold", children: formatFCFA(item.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
              add({
                id: item.id,
                name: item.name,
                price: item.price,
                category: item.category
              });
              open();
            }, className: "text-night bg-tiger hover:bg-tiger-light px-3 py-1.5 rounded-full text-sm font-medium", children: "Ajouter" })
          ] })
        ] })
      ] }, item.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/menu", className: "inline-flex items-center gap-2 border border-tiger text-tiger hover:bg-tiger hover:text-night px-6 py-3 rounded-full font-medium transition", children: [
        "Voir le Menu Complet ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
      ] }) })
    ] }) }),
    nextEvent && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto rounded-3xl overflow-hidden relative jungle-gradient border border-jungle-light/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video md:aspect-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: nextEvent.image, alt: nextEvent.name, className: "w-full h-full object-cover" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-10 md:p-14 flex flex-col justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-tiger-light text-sm font-medium tracking-widest uppercase", children: "Événement à venir" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-4xl md:text-5xl mt-2", children: nextEvent.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-tiger mt-3", children: [
          nextEvent.date,
          " · ",
          nextEvent.time
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mt-4", children: nextEvent.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: rsvp, className: "mt-8 self-start inline-flex items-center gap-2 bg-tiger hover:bg-tiger-light text-night font-semibold px-7 py-3 rounded-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
          " Je viens"
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto bg-gradient-to-br from-tiger/20 via-night-mid to-jungle-deep border border-tiger/30 rounded-3xl p-10 md:p-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl", children: "Tradition hebdomadaire" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-4xl md:text-6xl mt-2", children: "Grand Buffet du Dimanche" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mt-4 max-w-2xl mx-auto", children: "Chaque dimanche à partir de 12h — Buffet festif & tropical, dans une ambiance lounge sous le ciel de Lomé." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserver", className: "mt-8 inline-flex bg-tiger hover:bg-tiger-light text-night font-semibold px-8 py-3 rounded-full", children: "Réserver pour le Buffet" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6 bg-night-mid", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl", children: "Aperçu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl mt-1", children: "La Jungle en Images" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3", children: ["photo-1551024709-8f23befc6f87", "photo-1566417713940-fe7c737a9ef2", "photo-1514933651103-005eec06c04b", "photo-1470337458703-46ad1756a187", "photo-1571266028243-e1f6c5fa4b6c", "photo-1543007630-9710e4a00a20"].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square overflow-hidden rounded-xl group", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `https://images.unsplash.com/${p}?w=600&q=80`, alt: "", loading: "lazy", className: "w-full h-full object-cover group-hover:scale-110 transition duration-500" }) }, p)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/galerie", className: "inline-flex items-center gap-2 border border-tiger text-tiger hover:bg-tiger hover:text-night px-6 py-3 rounded-full font-medium transition", children: [
        "Voir la Galerie ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
      ] }) })
    ] }) })
  ] });
}
export {
  HomePage as component
};
