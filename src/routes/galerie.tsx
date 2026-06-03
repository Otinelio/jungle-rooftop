import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { Lightbox } from "@/components/Lightbox";
import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: [
      { title: "Galerie — The Jungle Rooftop Lomé" },
      { name: "description", content: "Découvrez l'ambiance du Jungle Rooftop en images : cocktails, soirées, vue panoramique, buffet dominical." },
    ],
  }),
  component: GaleriePage,
});

type Cat = "Tout" | "Cocktails" | "Ambiance" | "Soirées" | "Buffet" | "Vue Panoramique";

const PHOTOS: { src: string; cat: Exclude<Cat, "Tout">; caption: string }[] = [
  { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1200&q=80", cat: "Cocktails", caption: "Le Jungle Fever" },
  { src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80", cat: "Cocktails", caption: "Lomé Sunset" },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200&q=80", cat: "Cocktails", caption: "Night Safari" },
  { src: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1200&q=80", cat: "Ambiance", caption: "Atmosphère tropicale" },
  { src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=80", cat: "Ambiance", caption: "Soirée bar" },
  { src: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1200&q=80", cat: "Ambiance", caption: "Lounge" },
  { src: "https://images.unsplash.com/photo-1571266028243-e1f6c5fa4b6c?w=1200&q=80", cat: "Soirées", caption: "DJ Set" },
  { src: "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=1200&q=80", cat: "Soirées", caption: "Afrobeats Night" },
  { src: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=1200&q=80", cat: "Soirées", caption: "Jazz Night" },
  { src: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&q=80", cat: "Buffet", caption: "Brunch dominical" },
  { src: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1200&q=80", cat: "Buffet", caption: "Planche à partager" },
  { src: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=1200&q=80", cat: "Vue Panoramique", caption: "Coucher de soleil" },
  { src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80", cat: "Vue Panoramique", caption: "Vue 360° sur Lomé" },
  { src: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1200&q=80", cat: "Ambiance", caption: "Cigar Lounge" },
];

const CATS: Cat[] = ["Tout", "Cocktails", "Ambiance", "Soirées", "Buffet", "Vue Panoramique"];

function GaleriePage() {
  const [filter, setFilter] = useState<Cat>("Tout");
  const [idx, setIdx] = useState<number | null>(null);

  const filtered = PHOTOS.filter((p) => filter === "Tout" || p.cat === filter);

  return (
    <PageTransition>
      <section className="relative pt-32 pb-16 px-6">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=1920&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 to-night" />
        <div className="relative max-w-5xl mx-auto text-center">
          <p className="font-accent text-tiger-light text-2xl">Souvenirs visuels</p>
          <h1 className="font-display text-5xl md:text-7xl mt-2">La Jungle en Images</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-2 flex-wrap justify-center mb-10">
          {CATS.map((c) => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === c ? "bg-tiger text-night" : "bg-night-mid text-white/70 hover:text-white border border-border"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4">
          {filtered.map((p, i) => (
            <motion.button key={p.src} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
              onClick={() => setIdx(i)}
              className="block w-full break-inside-avoid relative group rounded-xl overflow-hidden">
              <img src={p.src} alt={p.caption} loading="lazy" className="w-full h-auto group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-night/0 group-hover:bg-night/70 transition flex items-end p-4">
                <div className="opacity-0 group-hover:opacity-100 transition flex items-center gap-2 text-white">
                  <ZoomIn className="w-5 h-5 text-tiger-light" />
                  <span>{p.caption}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="h-20" />

      <Lightbox
        images={filtered}
        index={idx}
        onClose={() => setIdx(null)}
        onPrev={() => setIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))}
        onNext={() => setIdx((i) => (i === null ? null : (i + 1) % filtered.length))}
      />
    </PageTransition>
  );
}
