import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Clock, Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-night border-t border-border overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <Leaf className="absolute -top-10 -left-10 w-72 h-72 text-jungle-light rotate-12" />
        <Leaf className="absolute bottom-0 right-0 w-96 h-96 text-jungle-light -rotate-45" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex w-9 h-9 rounded-full bg-jungle-deep items-center justify-center">
              <Leaf className="w-5 h-5 text-tiger-light" />
            </span>
            <span className="font-display text-xl">THE JUNGLE</span>
          </div>
          <p className="font-accent text-tiger-light text-xl">Perché au-dessus de Lomé</p>
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center justify-center transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center justify-center transition">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-tiger mb-4">Navigation</h4>
          <ul className="space-y-2 text-white/80">
            <li><Link to="/" className="hover:text-white">Accueil</Link></li>
            <li><Link to="/menu" className="hover:text-white">Menu</Link></li>
            <li><Link to="/galerie" className="hover:text-white">Galerie</Link></li>
            <li><Link to="/evenements" className="hover:text-white">Événements</Link></li>
            <li><Link to="/reserver" className="hover:text-white">Réserver</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-tiger mb-4">Contact</h4>
          <ul className="space-y-3 text-white/80">
            <li className="flex gap-3"><MapPin className="w-5 h-5 text-tiger-light shrink-0" /> Maison Mayaki, 4ème étage, Adidogomé, face à SAVANIA, Lomé</li>
            <li className="flex gap-3"><Phone className="w-5 h-5 text-tiger-light shrink-0" /> +228 97 07 77 77</li>
            <li className="flex gap-3"><Clock className="w-5 h-5 text-tiger-light shrink-0" /> Lun–Dim : 17h–00h</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-border py-6 text-center text-white/50 text-sm">
        © 2025 The Jungle Rooftop — Maison Mayaki
      </div>
    </footer>
  );
}
