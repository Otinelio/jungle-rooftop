import { createFileRoute } from "@tanstack/react-router";
import { PageTransition, FloatingLeaves } from "@/components/PageTransition";
import { useEvents } from "@/store/eventsStore";
import { useSettings, buildWhatsAppUrl } from "@/store/settingsStore";
import { Calendar, Clock, MessageCircle, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export const Route = createFileRoute("/evenements")({
  head: () => ({
    meta: [
      { title: "Événements & Soirées — The Jungle Rooftop" },
      { name: "description", content: "Jazz Night, DJ sets afrobeats, buffet du dimanche, soirées thématiques — découvrez les prochaines soirées du Jungle Rooftop à Lomé." },
    ],
  }),
  component: EvenementsPage,
});

const PAST = [
  "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=800&q=80",
  "https://images.unsplash.com/photo-1571266028243-e1f6c5fa4b6c?w=800&q=80",
  "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80",
  "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80",
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
];

function EvenementsPage() {
  const { events } = useEvents();
  const { whatsapp } = useSettings();
  const [archiveOpen, setArchiveOpen] = useState(false);

  const rsvp = (name: string, date: string) => {
    const msg = `Bonjour, je souhaite participer à l'événement ${name} le ${date}. Réservation pour 2 personnes. Merci !`;
    window.open(buildWhatsAppUrl(whatsapp, msg), "_blank");
  };

  return (
    <PageTransition>
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1571266028243-e1f6c5fa4b6c?w=1920&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-night/60 to-night" />
        <FloatingLeaves count={5} />
        <div className="relative max-w-5xl mx-auto text-center">
          <p className="font-accent text-tiger-light text-2xl">Programmation</p>
          <h1 className="font-display text-5xl md:text-7xl mt-2">Nos Prochaines Soirées</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          {events.map((e, i) => (
            <motion.div key={e.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="bg-night-mid border-l-4 border-jungle-mid rounded-xl overflow-hidden hover:border-tiger transition group">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={e.image} alt={e.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs uppercase tracking-widest bg-jungle-deep text-tiger-light px-3 py-1 rounded-full">{e.type}</span>
                </div>
                <h3 className="font-display text-3xl">{e.name}</h3>
                <div className="flex flex-wrap items-center gap-4 text-tiger mt-2 text-sm">
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {e.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {e.time}</span>
                </div>
                <p className="text-white/70 mt-3">{e.description}</p>
                <button onClick={() => rsvp(e.name, e.date)}
                  className="mt-5 inline-flex items-center gap-2 bg-tiger hover:bg-tiger-light text-night font-semibold px-6 py-2.5 rounded-full">
                  <MessageCircle className="w-4 h-4" /> Je viens
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <button onClick={() => setArchiveOpen((o) => !o)} className="w-full flex items-center justify-between bg-night-mid border border-border rounded-xl p-5 hover:border-tiger transition">
            <span className="font-display text-2xl">Nos Dernières Soirées</span>
            <ChevronDown className={`w-6 h-6 transition ${archiveOpen ? "rotate-180" : ""}`} />
          </button>
          {archiveOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              {PAST.map((src) => (
                <div key={src} className="aspect-square overflow-hidden rounded-xl">
                  <img src={src} alt="" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition duration-500" />
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
