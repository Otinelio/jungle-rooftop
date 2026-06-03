import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Leaf, ChevronDown, GlassWater, Music, Wind, Clock, Building, Eye, Calendar, MessageCircle, ArrowRight,
} from "lucide-react";
import { PageTransition, FloatingLeaves } from "@/components/PageTransition";
import { useMenu } from "@/store/menuStore";
import { useEvents } from "@/store/eventsStore";
import { formatFCFA, useSettings, buildWhatsAppUrl } from "@/store/settingsStore";
import { useCart } from "@/store/cartStore";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Jungle Rooftop — Skybar Urbain Tropical à Lomé" },
      { name: "description", content: "Cocktails artisanaux, DJ live, gastronomie et vue panoramique au 4ème étage de Maison Mayaki, Adidogomé. Réservez votre table." },
    ],
  }),
  component: HomePage,
});

const HERO = "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1920&q=80";

function HomePage() {
  const { items } = useMenu();
  const { events } = useEvents();
  const { add, open } = useCart();
  const { whatsapp } = useSettings();
  const [tab, setTab] = useState<"Cocktails Signature" | "Food" | "Cigares & Hookah">("Cocktails Signature");

  const featured = items.filter((i) => i.category === tab && i.available).slice(0, 4);
  const nextEvent = events.find((e) => e.featured) ?? events[0];

  const rsvp = () => {
    const msg = `Bonjour The Jungle Rooftop, je souhaite participer à l'événement ${nextEvent.name} le ${nextEvent.date}. Réservation pour 2 personnes. Merci !`;
    window.open(buildWhatsAppUrl(whatsapp, msg), "_blank");
  };

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: `url(${HERO})` }}
        />
        <div className="absolute inset-0 hero-overlay" />
        <FloatingLeaves count={6} />

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 bg-jungle-deep/70 backdrop-blur border border-jungle-light/30 rounded-full px-4 py-2 text-sm text-white/90 mb-8">
            <Leaf className="w-4 h-4 text-tiger-light" />
            Skybar & Rooftop · Adidogomé, Lomé
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="font-display font-black text-white leading-none"
            style={{ fontSize: "clamp(3rem, 12vw, 8rem)" }}
          >
            THE JUNGLE
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="font-accent text-tiger-light text-3xl md:text-5xl mt-2">
            Perché au-dessus de Lomé
          </motion.p>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-white/80 mt-6 max-w-2xl mx-auto">
            Cocktails artisanaux · DJs live · Gastronomie · Cigares · Vue panoramique
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reserver" className="bg-tiger hover:bg-tiger-light text-night font-semibold px-8 py-4 rounded-full transition-all hover:scale-105">
              Réserver une Table
            </Link>
            <Link to="/menu" className="border border-white/60 hover:bg-white/10 text-white font-medium px-8 py-4 rounded-full transition">
              Voir le Menu
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 bounce-soft">
          <ChevronDown className="w-8 h-8 text-white/70" />
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-night-mid border-y border-jungle-deep py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Clock, label: "17h–00h", sub: "Lun–Dim" },
            { icon: Building, label: "4ème Étage", sub: "Maison Mayaki" },
            { icon: Eye, label: "Vue 360°", sub: "Sur Lomé" },
            { icon: Calendar, label: "Ouvert 7j/7", sub: "Toute l'année" },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <s.icon className="w-7 h-7 text-tiger mx-auto mb-2" />
              <div className="font-display text-2xl text-white">{s.label}</div>
              <div className="text-white/60 text-sm">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-accent text-tiger-light text-2xl">Une parenthèse tropicale</p>
            <h2 className="font-display text-4xl md:text-5xl mt-2">L'Expérience Jungle</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: GlassWater, title: "Cocktails Signature", desc: "Compositions artisanales élaborées par nos mixologistes, chaque verre raconte une histoire." },
              { icon: Music, title: "DJ Sets & Ambiance", desc: "Des sets soigneusement sélectionnés pour chaque soirée — jazz, afrobeats, lounge, et plus encore." },
              { icon: Wind, title: "Vue Panoramique", desc: "Perché au 4ème étage de Maison Mayaki, découvrez Lomé depuis les hauteurs." },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group relative bg-night-mid border-l-4 border-jungle-mid rounded-xl p-8 hover:-translate-y-1 transition-all hover:shadow-2xl">
                <div className="absolute top-0 inset-x-0 h-0.5 bg-tiger scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <c.icon className="w-10 h-10 text-tiger-light mb-4" />
                <h3 className="font-display text-2xl mb-2">{c.title}</h3>
                <p className="text-white/70">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU APERÇU */}
      <section className="py-24 px-6 bg-night-mid">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <p className="font-accent text-tiger-light text-2xl">Sélection du moment</p>
              <h2 className="font-display text-4xl md:text-5xl mt-1">Ce Soir au Menu</h2>
            </div>
            <div className="flex gap-2 flex-wrap">
              {(["Cocktails Signature", "Food", "Cigares & Hookah"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition ${tab === t ? "bg-tiger text-night" : "bg-night border border-border text-white/80 hover:border-tiger"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-night rounded-xl overflow-hidden border border-border group hover:border-tiger transition">
                <div className="aspect-[4/3] bg-jungle-deep overflow-hidden">
                  {item.image ? (
                    <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-tiger-light"><Leaf className="w-12 h-12" /></div>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="font-display text-lg leading-tight">{item.name}</h4>
                  {item.description && <p className="text-white/60 text-sm mt-1 line-clamp-2">{item.description}</p>}
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-tiger-light font-semibold">{formatFCFA(item.price)}</span>
                    <button onClick={() => { add({ id: item.id, name: item.name, price: item.price, category: item.category }); open(); }}
                      className="text-night bg-tiger hover:bg-tiger-light px-3 py-1.5 rounded-full text-sm font-medium">Ajouter</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/menu" className="inline-flex items-center gap-2 border border-tiger text-tiger hover:bg-tiger hover:text-night px-6 py-3 rounded-full font-medium transition">
              Voir le Menu Complet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* EVENT */}
      {nextEvent && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden relative jungle-gradient border border-jungle-light/30">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video md:aspect-auto">
                <img src={nextEvent.image} alt={nextEvent.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-10 md:p-14 flex flex-col justify-center">
                <span className="text-tiger-light text-sm font-medium tracking-widest uppercase">Événement à venir</span>
                <h3 className="font-display text-4xl md:text-5xl mt-2">{nextEvent.name}</h3>
                <p className="text-tiger mt-3">{nextEvent.date} · {nextEvent.time}</p>
                <p className="text-white/80 mt-4">{nextEvent.description}</p>
                <button onClick={rsvp} className="mt-8 self-start inline-flex items-center gap-2 bg-tiger hover:bg-tiger-light text-night font-semibold px-7 py-3 rounded-full">
                  <MessageCircle className="w-5 h-5" /> Je viens
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SUNDAY BUFFET */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-tiger/20 via-night-mid to-jungle-deep border border-tiger/30 rounded-3xl p-10 md:p-16 text-center">
          <p className="font-accent text-tiger-light text-2xl">Tradition hebdomadaire</p>
          <h3 className="font-display text-4xl md:text-6xl mt-2">Grand Buffet du Dimanche</h3>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">Chaque dimanche à partir de 12h — Buffet festif & tropical, dans une ambiance lounge sous le ciel de Lomé.</p>
          <Link to="/reserver" className="mt-8 inline-flex bg-tiger hover:bg-tiger-light text-night font-semibold px-8 py-3 rounded-full">
            Réserver pour le Buffet
          </Link>
        </div>
      </section>

      {/* GALLERY TEASER */}
      <section className="py-20 px-6 bg-night-mid">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-accent text-tiger-light text-2xl">Aperçu</p>
            <h2 className="font-display text-4xl md:text-5xl mt-1">La Jungle en Images</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "photo-1551024709-8f23befc6f87",
              "photo-1566417713940-fe7c737a9ef2",
              "photo-1514933651103-005eec06c04b",
              "photo-1470337458703-46ad1756a187",
              "photo-1571266028243-e1f6c5fa4b6c",
              "photo-1543007630-9710e4a00a20",
            ].map((p) => (
              <div key={p} className="aspect-square overflow-hidden rounded-xl group">
                <img src={`https://images.unsplash.com/${p}?w=600&q=80`} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/galerie" className="inline-flex items-center gap-2 border border-tiger text-tiger hover:bg-tiger hover:text-night px-6 py-3 rounded-full font-medium transition">
              Voir la Galerie <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
