import { createFileRoute } from "@tanstack/react-router";
import { PageTransition, FloatingLeaves } from "@/components/PageTransition";
import { useSettings, buildWhatsAppUrl } from "@/store/settingsStore";
import { Send, Clock, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/reserver")({
  head: () => ({
    meta: [
      { title: "Réserver une table — The Jungle Rooftop Lomé" },
      { name: "description", content: "Réservez votre table au Jungle Rooftop, skybar au 4ème étage de Maison Mayaki, Adidogomé. Cocktails, dîner, buffet du dimanche." },
    ],
  }),
  component: ReserverPage,
});

const HOURS_EVENING = ["17h00","17h30","18h00","18h30","19h00","19h30","20h00","20h30","21h00","21h30","22h00","22h30"];
const HOURS_BUFFET = ["12h00","12h30","13h00","13h30","14h00","14h30","15h00"];

function ReserverPage() {
  const { whatsapp } = useSettings();
  const [buffet, setBuffet] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", date: "", time: "19h00", guests: "2", occasion: "Rien de particulier", notes: "",
  });

  const handle = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Bonjour The Jungle Rooftop,\n\nJe souhaite réserver une table :\n\nNom : ${form.name}\nTéléphone : ${form.phone}\nDate : ${form.date}\nHeure : ${form.time}\nPersonnes : ${form.guests}\nOccasion : ${form.occasion}${buffet ? "\nFormule : Buffet du dimanche" : ""}\nNotes : ${form.notes || "—"}\n\nMerci !`;
    window.open(buildWhatsAppUrl(whatsapp, msg), "_blank");
  };

  const hours = buffet ? HOURS_BUFFET : HOURS_EVENING;

  return (
    <PageTransition>
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1920&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-night/50 to-night" />
        <FloatingLeaves count={4} />
        <div className="relative max-w-5xl mx-auto text-center">
          <p className="font-accent text-tiger-light text-2xl">Une table vous attend</p>
          <h1 className="font-display text-5xl md:text-7xl mt-2">Réservez Votre Table</h1>
          <p className="text-white/70 mt-4">Confirmez votre venue en quelques secondes via WhatsApp.</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 pb-16">
        <form onSubmit={submit} className="bg-night-mid border border-border rounded-2xl p-6 md:p-10 space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Nom complet"><input required value={form.name} onChange={handle("name")} className="input" /></Field>
            <Field label="Téléphone"><input required type="tel" value={form.phone} onChange={handle("phone")} className="input" /></Field>
          </div>

          <label className="flex items-center gap-3 cursor-pointer text-white/80">
            <input type="checkbox" checked={buffet} onChange={(e) => setBuffet(e.target.checked)} className="accent-tiger w-4 h-4" />
            Je réserve pour le buffet du dimanche (dès 12h)
          </label>

          <div className="grid sm:grid-cols-3 gap-5">
            <Field label="Date">
              <input required type="date" min={new Date().toISOString().split("T")[0]} value={form.date} onChange={handle("date")} className="input" />
            </Field>
            <Field label="Heure">
              <select value={form.time} onChange={handle("time")} className="input">
                {hours.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            </Field>
            <Field label="Personnes">
              <select value={form.guests} onChange={handle("guests")} className="input">
                {["1","2","3","4","5","6","7","8+"].map((n) => <option key={n}>{n}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Occasion spéciale">
            <select value={form.occasion} onChange={handle("occasion")} className="input">
              {["Rien de particulier","Anniversaire","Romantique","Événement professionnel","Autre"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>

          <Field label="Message / Notes (optionnel)">
            <textarea rows={3} value={form.notes} onChange={handle("notes")} className="input resize-none" />
          </Field>

          <button type="submit" className="w-full bg-tiger hover:bg-tiger-light text-night font-semibold py-4 rounded-full flex items-center justify-center gap-2 transition">
            <Send className="w-5 h-5" /> Confirmer via WhatsApp
          </button>
        </form>

        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {[
            { icon: Clock, title: "Horaires", text: "Lundi au Dimanche · 17h à Minuit" },
            { icon: MapPin, title: "Adresse", text: "4ème étage, Maison Mayaki, Adidogomé" },
            { icon: Phone, title: "Contact", text: "+228 97 07 77 77" },
          ].map((c) => (
            <div key={c.title} className="bg-night-mid border border-border rounded-xl p-5 text-center">
              <c.icon className="w-7 h-7 text-tiger-light mx-auto mb-2" />
              <h4 className="font-display text-lg">{c.title}</h4>
              <p className="text-white/70 text-sm mt-1">{c.text}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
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
      `}</style>
    </PageTransition>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm text-white/70 mb-1.5">{label}</span>
      {children}
    </label>
  );
}
