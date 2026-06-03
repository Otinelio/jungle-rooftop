import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition, F as FloatingLeaves } from "./PageTransition-DelHpYcD.mjs";
import { u as useSettings, b as buildWhatsAppUrl } from "./router-DmWMll1Z.mjs";
import { e as Send, C as Clock, a as MapPin, P as Phone } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
const HOURS_EVENING = ["17h00", "17h30", "18h00", "18h30", "19h00", "19h30", "20h00", "20h30", "21h00", "21h30", "22h00", "22h30"];
const HOURS_BUFFET = ["12h00", "12h30", "13h00", "13h30", "14h00", "14h30", "15h00"];
function ReserverPage() {
  const {
    whatsapp
  } = useSettings();
  const [buffet, setBuffet] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    date: "",
    time: "19h00",
    guests: "2",
    occasion: "Rien de particulier",
    notes: ""
  });
  const handle = (k) => (e) => setForm((f) => ({
    ...f,
    [k]: e.target.value
  }));
  const submit = (e) => {
    e.preventDefault();
    const msg = `Bonjour The Jungle Rooftop,

Je souhaite réserver une table :

Nom : ${form.name}
Téléphone : ${form.phone}
Date : ${form.date}
Heure : ${form.time}
Personnes : ${form.guests}
Occasion : ${form.occasion}${buffet ? "\nFormule : Buffet du dimanche" : ""}
Notes : ${form.notes || "—"}

Merci !`;
    window.open(buildWhatsAppUrl(whatsapp, msg), "_blank");
  };
  const hours = buffet ? HOURS_BUFFET : HOURS_EVENING;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-32 pb-16 px-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center opacity-25", style: {
        backgroundImage: "url(https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1920&q=80)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-night/50 to-night" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingLeaves, { count: 4 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-5xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-tiger-light text-2xl", children: "Une table vous attend" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-7xl mt-2", children: "Réservez Votre Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 mt-4", children: "Confirmez votre venue en quelques secondes via WhatsApp." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-6 pb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "bg-night-mid border border-border rounded-2xl p-6 md:p-10 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Nom complet", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.name, onChange: handle("name"), className: "input" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Téléphone", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "tel", value: form.phone, onChange: handle("phone"), className: "input" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-3 cursor-pointer text-white/80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: buffet, onChange: (e) => setBuffet(e.target.checked), className: "accent-tiger w-4 h-4" }),
          "Je réserve pour le buffet du dimanche (dès 12h)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Date", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "date", min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0], value: form.date, onChange: handle("date"), className: "input" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Heure", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.time, onChange: handle("time"), className: "input", children: hours.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h, children: h }, h)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Personnes", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.guests, onChange: handle("guests"), className: "input", children: ["1", "2", "3", "4", "5", "6", "7", "8+"].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: n }, n)) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Occasion spéciale", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.occasion, onChange: handle("occasion"), className: "input", children: ["Rien de particulier", "Anniversaire", "Romantique", "Événement professionnel", "Autre"].map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Message / Notes (optionnel)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: form.notes, onChange: handle("notes"), className: "input resize-none" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", className: "w-full bg-tiger hover:bg-tiger-light text-night font-semibold py-4 rounded-full flex items-center justify-center gap-2 transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-5 h-5" }),
          " Confirmer via WhatsApp"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-4 mt-8", children: [{
        icon: Clock,
        title: "Horaires",
        text: "Lundi au Dimanche · 17h à Minuit"
      }, {
        icon: MapPin,
        title: "Adresse",
        text: "4ème étage, Maison Mayaki, Adidogomé"
      }, {
        icon: Phone,
        title: "Contact",
        text: "+228 97 07 77 77"
      }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-night-mid border border-border rounded-xl p-5 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { className: "w-7 h-7 text-tiger-light mx-auto mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg", children: c.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm mt-1", children: c.text })
      ] }, c.title)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        .input {
          width: 100%;
          background: var(--night);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 0.75rem 1rem;
          color: var(--white);
          font-family: var(--font-body);
        }
        .input:focus { outline: none; border-color: var(--tiger); }
      ` })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm text-white/70 mb-1.5", children: label }),
    children
  ] });
}
export {
  ReserverPage as component
};
