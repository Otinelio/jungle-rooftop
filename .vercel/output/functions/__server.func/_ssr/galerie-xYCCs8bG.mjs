import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-DelHpYcD.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { Z as ZoomIn, X, f as ChevronLeft, g as ChevronRight } from "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext
}) {
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (index === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onPrev, onNext]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: index !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "fixed inset-0 bg-black/95 z-[80] flex items-center justify-center",
      onClick: onClose,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
          e.stopPropagation();
          onClose();
        }, className: "absolute top-6 right-6 w-12 h-12 rounded-full bg-night-mid/70 flex items-center justify-center text-white hover:bg-night-mid", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
          e.stopPropagation();
          onPrev();
        }, className: "absolute left-6 w-12 h-12 rounded-full bg-night-mid/70 flex items-center justify-center text-white hover:bg-night-mid", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
          e.stopPropagation();
          onNext();
        }, className: "absolute right-6 w-12 h-12 rounded-full bg-night-mid/70 flex items-center justify-center text-white hover:bg-night-mid", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.img,
          {
            initial: { scale: 0.95, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            src: images[index].src,
            className: "max-w-[90vw] max-h-[85vh] object-contain rounded-xl",
            onClick: (e) => e.stopPropagation()
          },
          index
        )
      ]
    }
  ) });
}
const PHOTOS = [{
  src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1200&q=80",
  cat: "Cocktails",
  caption: "Le Jungle Fever"
}, {
  src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80",
  cat: "Cocktails",
  caption: "Lomé Sunset"
}, {
  src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200&q=80",
  cat: "Cocktails",
  caption: "Night Safari"
}, {
  src: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1200&q=80",
  cat: "Ambiance",
  caption: "Atmosphère tropicale"
}, {
  src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=80",
  cat: "Ambiance",
  caption: "Soirée bar"
}, {
  src: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1200&q=80",
  cat: "Ambiance",
  caption: "Lounge"
}, {
  src: "https://images.unsplash.com/photo-1571266028243-e1f6c5fa4b6c?w=1200&q=80",
  cat: "Soirées",
  caption: "DJ Set"
}, {
  src: "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=1200&q=80",
  cat: "Soirées",
  caption: "Afrobeats Night"
}, {
  src: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=1200&q=80",
  cat: "Soirées",
  caption: "Jazz Night"
}, {
  src: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&q=80",
  cat: "Buffet",
  caption: "Brunch dominical"
}, {
  src: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1200&q=80",
  cat: "Buffet",
  caption: "Planche à partager"
}, {
  src: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=1200&q=80",
  cat: "Vue Panoramique",
  caption: "Coucher de soleil"
}, {
  src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80",
  cat: "Vue Panoramique",
  caption: "Vue 360° sur Lomé"
}, {
  src: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1200&q=80",
  cat: "Ambiance",
  caption: "Cigar Lounge"
}];
const CATS = ["Tout", "Cocktails", "Ambiance", "Soirées", "Buffet", "Vue Panoramique"];
function GaleriePage() {
  const [filter, setFilter] = reactExports.useState("Tout");
  const [idx, setIdx] = reactExports.useState(null);
  const filtered = PHOTOS.filter((p) => filter === "Tout" || p.cat === filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-32 pb-16 px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center opacity-25", style: {
        backgroundImage: "url(https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=1920&q=80)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-night/40 to-night" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-5xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl", children: "Souvenirs visuels" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-7xl mt-2", children: "La Jungle en Images" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap justify-center mb-10", children: CATS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(c), className: `px-4 py-2 rounded-full text-sm font-medium transition ${filter === c ? "bg-tiger text-night" : "bg-night-mid text-white/70 hover:text-white border border-border"}`, children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4", children: filtered.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.button, { layout: true, initial: {
        opacity: 0,
        scale: 0.95
      }, animate: {
        opacity: 1,
        scale: 1
      }, transition: {
        delay: i * 0.04
      }, onClick: () => setIdx(i), className: "block w-full break-inside-avoid relative group rounded-xl overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.src, alt: p.caption, loading: "lazy", className: "w-full h-auto group-hover:scale-105 transition duration-500" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-night/0 group-hover:bg-night/70 transition flex items-end p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "opacity-0 group-hover:opacity-100 transition flex items-center gap-2 text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "w-5 h-5 text-tiger-light" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.caption })
        ] }) })
      ] }, p.src)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbox, { images: filtered, index: idx, onClose: () => setIdx(null), onPrev: () => setIdx((i) => i === null ? null : (i - 1 + filtered.length) % filtered.length), onNext: () => setIdx((i) => i === null ? null : (i + 1) % filtered.length) })
  ] });
}
export {
  GaleriePage as component
};
