import { createFileRoute } from "@tanstack/react-router";
import { PinLogin } from "@/components/PinLogin";
import { useSettings, formatFCFA } from "@/store/settingsStore";
import { useMenu } from "@/store/menuStore";
import { useEvents, type Event } from "@/store/eventsStore";
import { useOrders } from "@/store/ordersStore";
import { useState } from "react";
import {
  LayoutDashboard, UtensilsCrossed, Calendar, ClipboardList, Settings, Leaf, Plus, Trash2, Edit3, X, QrCode,
} from "lucide-react";
import { QrSessionsAdmin } from "@/components/admin/QrSessionsAdmin";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import type { MenuItem } from "@/store/menuData";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

type Tab = "dashboard" | "menu" | "events" | "orders" | "qr" | "settings";

function AdminPage() {
  const { adminPin } = useSettings();
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState<Tab>("dashboard");

  if (!unlocked) return <PinLogin label="Code Admin" expected={adminPin} onUnlock={() => setUnlocked(true)} />;

  return (
    <div className="min-h-screen bg-night flex flex-col md:flex-row">
      <aside className="md:w-64 bg-jungle-deep md:min-h-screen p-5 border-b md:border-b-0 md:border-r border-border">
        <div className="flex items-center gap-2 mb-8">
          <Leaf className="w-6 h-6 text-tiger-light" />
          <span className="font-display text-xl">Admin</span>
        </div>
        <nav className="flex md:flex-col gap-1 overflow-x-auto">
          {[
            { id: "dashboard", label: "Tableau de Bord", icon: LayoutDashboard },
            { id: "menu", label: "Gestion Menu", icon: UtensilsCrossed },
            { id: "events", label: "Événements", icon: Calendar },
            { id: "orders", label: "Historique", icon: ClipboardList },
            { id: "qr", label: "Codes QR", icon: QrCode },
            { id: "settings", label: "Paramètres", icon: Settings },
          ].map((i) => (
            <button key={i.id} onClick={() => setTab(i.id as Tab)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-left whitespace-nowrap transition ${tab === i.id ? "bg-tiger text-night font-semibold" : "text-white/80 hover:bg-jungle-mid"}`}>
              <i.icon className="w-4 h-4" /> {i.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10 overflow-x-auto">
        {tab === "dashboard" && <Dashboard />}
        {tab === "menu" && <MenuAdmin />}
        {tab === "events" && <EventsAdmin />}
        {tab === "orders" && <OrdersAdmin />}
        {tab === "qr" && <QrSessionsAdmin />}
        {tab === "settings" && <SettingsAdmin />}
      </main>
    </div>
  );
}

function Dashboard() {
  const { orders } = useOrders();
  const { events } = useEvents();
  const today = orders.filter((o) => Date.now() - o.timestamp < 86_400_000);
  const revenue = today.reduce((s, o) => s + o.total, 0);
  const next = events[0];

  const byHour = Array.from({ length: 12 }, (_, h) => {
    const hour = h + 12;
    const n = today.filter((o) => new Date(o.timestamp).getHours() === hour).length;
    return { hour: `${hour}h`, commandes: n };
  });

  return (
    <div>
      <h2 className="font-display text-3xl mb-6">Tableau de Bord</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPI label="Commandes aujourd'hui" value={today.length.toString()} />
        <KPI label="Revenus du jour" value={formatFCFA(revenue)} />
        <KPI label="Prochain événement" value={next?.name ?? "—"} />
        <KPI label="Heure d'ouverture" value="17h00" />
      </div>
      <div className="bg-night-mid border border-border rounded-xl p-5">
        <h3 className="font-display text-xl mb-4">Commandes par heure</h3>
        <div style={{ width: "100%", height: 280 }}>
          <ResponsiveContainer>
            <BarChart data={byHour}>
              <XAxis dataKey="hour" stroke="var(--sand)" />
              <YAxis stroke="var(--sand)" allowDecimals={false} />
              <Tooltip contentStyle={{ background: "var(--night-mid)", border: "1px solid var(--border)" }} />
              <Bar dataKey="commandes" fill="var(--tiger)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function KPI({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-night-mid border border-border rounded-xl p-4">
      <p className="text-white/60 text-xs uppercase tracking-wider">{label}</p>
      <p className="font-display text-2xl text-tiger-light mt-2 truncate">{value}</p>
    </div>
  );
}

function MenuAdmin() {
  const { items, add, update, remove } = useMenu();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<MenuItem | null>(null);

  const save = (m: MenuItem) => {
    if (editing) update(editing.id, m);
    else add({ ...m, id: `m${Date.now()}` });
    setShowForm(false); setEditing(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-3xl">Gestion Menu</h2>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-tiger text-night px-5 py-2 rounded-full font-semibold flex items-center gap-2"><Plus className="w-4 h-4" /> Ajouter</button>
      </div>

      <div className="space-y-2">
        {items.map((m) => (
          <div key={m.id} className={`bg-night-mid border border-border rounded-lg p-3 flex items-center gap-3 ${!m.available ? "opacity-60" : ""}`}>
            <div className="flex-1">
              <p className="font-medium">{m.name}</p>
              <p className="text-xs text-white/50">{m.category}</p>
            </div>
            <span className="text-tiger-light font-semibold">{formatFCFA(m.price)}</span>
            <button onClick={() => update(m.id, { available: !m.available })} className={`text-xs px-3 py-1 rounded-full ${m.available ? "bg-jungle-mid text-white" : "bg-night text-white/60"}`}>
              {m.available ? "Disponible" : "Épuisé"}
            </button>
            <button onClick={() => { setEditing(m); setShowForm(true); }} className="p-2 hover:text-tiger"><Edit3 className="w-4 h-4" /></button>
            <button onClick={() => remove(m.id)} className="p-2 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>

      {showForm && <MenuFormModal initial={editing} onSave={save} onClose={() => { setShowForm(false); setEditing(null); }} />}
    </div>
  );
}

function MenuFormModal({ initial, onSave, onClose }: { initial: MenuItem | null; onSave: (m: MenuItem) => void; onClose: () => void }) {
  const [m, setM] = useState<MenuItem>(initial ?? {
    id: "", category: "Cocktails Signature", name: "", description: "", price: 0, image: "", available: true,
  });

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-night-mid border border-border rounded-2xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl">{initial ? "Modifier" : "Nouvel article"}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <input placeholder="Nom" value={m.name} onChange={(e) => setM({ ...m, name: e.target.value })} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
          <select value={m.category} onChange={(e) => setM({ ...m, category: e.target.value as MenuItem["category"] })} className="w-full bg-night border border-border rounded-lg px-3 py-2">
            {["Cocktails Signature","Cocktails Classiques","Softs & Jus","Bières & Vins","Food","Cigares & Hookah"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <input type="number" placeholder="Prix (FCFA)" value={m.price} onChange={(e) => setM({ ...m, price: Number(e.target.value) })} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
          <textarea placeholder="Description" value={m.description ?? ""} onChange={(e) => setM({ ...m, description: e.target.value })} rows={2} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
          <input placeholder="URL image" value={m.image ?? ""} onChange={(e) => setM({ ...m, image: e.target.value })} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={m.available} onChange={(e) => setM({ ...m, available: e.target.checked })} className="accent-tiger" /> Disponible
          </label>
          <button onClick={() => onSave(m)} className="w-full bg-tiger text-night font-semibold py-2.5 rounded-full">Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

function EventsAdmin() {
  const { events, add, update, remove } = useEvents();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Event | null>(null);

  const save = (e: Event) => {
    if (editing) update(editing.id, e);
    else add({ ...e, id: `e${Date.now()}` });
    setShowForm(false); setEditing(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-3xl">Événements</h2>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-tiger text-night px-5 py-2 rounded-full font-semibold flex items-center gap-2"><Plus className="w-4 h-4" /> Ajouter</button>
      </div>
      <div className="space-y-3">
        {events.map((e) => (
          <div key={e.id} className="bg-night-mid border border-border rounded-xl p-4 flex gap-3 items-center">
            <img src={e.image} alt="" className="w-16 h-16 rounded-lg object-cover" />
            <div className="flex-1 min-w-0">
              <p className="font-display text-lg truncate">{e.name}</p>
              <p className="text-xs text-tiger">{e.date} · {e.time}</p>
            </div>
            <button onClick={() => update(e.id, { featured: !e.featured })} className={`text-xs px-3 py-1 rounded-full ${e.featured ? "bg-tiger text-night" : "bg-night text-white/60"}`}>
              {e.featured ? "En vedette" : "Mettre en avant"}
            </button>
            <button onClick={() => { setEditing(e); setShowForm(true); }} className="p-2 hover:text-tiger"><Edit3 className="w-4 h-4" /></button>
            <button onClick={() => remove(e.id)} className="p-2 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
      {showForm && <EventFormModal initial={editing} onSave={save} onClose={() => { setShowForm(false); setEditing(null); }} />}
    </div>
  );
}

function EventFormModal({ initial, onSave, onClose }: { initial: Event | null; onSave: (e: Event) => void; onClose: () => void }) {
  const [e, setE] = useState<Event>(initial ?? { id: "", name: "", date: "", time: "20h00", type: "DJ Set", description: "", image: "", featured: false });
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-night-mid border border-border rounded-2xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl">{initial ? "Modifier" : "Nouvel événement"}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <input placeholder="Nom" value={e.name} onChange={(ev) => setE({ ...e, name: ev.target.value })} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
          <div className="grid grid-cols-2 gap-2">
            <input placeholder="Date" value={e.date} onChange={(ev) => setE({ ...e, date: ev.target.value })} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
            <input placeholder="Heure" value={e.time} onChange={(ev) => setE({ ...e, time: ev.target.value })} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
          </div>
          <select value={e.type} onChange={(ev) => setE({ ...e, type: ev.target.value })} className="w-full bg-night border border-border rounded-lg px-3 py-2">
            {["DJ Set","Buffet","Soirée Thématique","Jazz Night","Saint-Valentin"].map((t) => <option key={t}>{t}</option>)}
          </select>
          <textarea placeholder="Description" rows={3} value={e.description} onChange={(ev) => setE({ ...e, description: ev.target.value })} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
          <input placeholder="URL image" value={e.image} onChange={(ev) => setE({ ...e, image: ev.target.value })} className="w-full bg-night border border-border rounded-lg px-3 py-2" />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={e.featured} onChange={(ev) => setE({ ...e, featured: ev.target.checked })} className="accent-tiger" /> Mettre en avant
          </label>
          <button onClick={() => onSave(e)} className="w-full bg-tiger text-night font-semibold py-2.5 rounded-full">Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

function OrdersAdmin() {
  const { orders, remove } = useOrders();
  const [statusFilter, setStatusFilter] = useState<string>("Tout");
  const filtered = orders.filter((o) => statusFilter === "Tout" || o.status === statusFilter);

  const exportClip = () => {
    const text = orders.map((o) => `${new Date(o.timestamp).toLocaleString("fr-FR")} - Table ${o.tableId} - ${o.guestName} - ${formatFCFA(o.total)} - ${o.status}`).join("\n");
    navigator.clipboard.writeText(text);
    alert("Historique copié dans le presse-papier");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h2 className="font-display text-3xl">Historique Commandes</h2>
        <div className="flex gap-2">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-night-mid border border-border rounded-full px-4 py-2 text-sm">
            {["Tout","En attente","En préparation","Servi"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <button onClick={exportClip} className="bg-tiger text-night font-semibold px-4 py-2 rounded-full text-sm">Exporter</button>
        </div>
      </div>
      <div className="space-y-2">
        {filtered.length === 0 && <p className="text-white/60 text-center py-12">Aucune commande.</p>}
        {filtered.map((o) => (
          <div key={o.id} className="bg-night-mid border border-border rounded-lg p-4 flex items-center gap-3 flex-wrap">
            <span className="text-tiger font-bold">Table {o.tableId}</span>
            <span className="text-white/80">{o.guestName}</span>
            <span className="text-white/50 text-xs">{new Date(o.timestamp).toLocaleString("fr-FR")}</span>
            <span className="ml-auto text-tiger-light font-semibold">{formatFCFA(o.total)}</span>
            <span className="text-xs bg-night px-2 py-1 rounded-full">{o.status}</span>
            <button onClick={() => remove(o.id)} className="p-2 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsAdmin() {
  const s = useSettings();
  const [form, setForm] = useState({
    receptionPin: s.receptionPin, adminPin: s.adminPin, whatsapp: s.whatsapp, hours: s.hours, maintenance: s.maintenance,
  });

  const save = () => { s.setSettings(form); alert("Paramètres enregistrés"); };

  return (
    <div className="max-w-xl">
      <h2 className="font-display text-3xl mb-6">Paramètres</h2>
      <div className="space-y-4 bg-night-mid border border-border rounded-xl p-6">
        <Field label="Code Accueil"><input value={form.receptionPin} onChange={(e) => setForm({ ...form, receptionPin: e.target.value })} className="input-admin" /></Field>
        <Field label="Code Admin"><input value={form.adminPin} onChange={(e) => setForm({ ...form, adminPin: e.target.value })} className="input-admin" /></Field>
        <Field label="Numéro WhatsApp (sans +)"><input value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} className="input-admin" /></Field>
        <Field label="Horaires d'ouverture"><input value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} className="input-admin" /></Field>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.maintenance} onChange={(e) => setForm({ ...form, maintenance: e.target.checked })} className="accent-tiger" /> Mode maintenance</label>
        <button onClick={save} className="w-full bg-tiger text-night font-semibold py-3 rounded-full">Enregistrer</button>
      </div>
      <style>{`.input-admin { width: 100%; background: var(--night); border: 1px solid var(--border); border-radius: 10px; padding: 0.5rem 0.75rem; color: var(--white); }`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="block text-sm text-white/70 mb-1">{label}</span>{children}</label>;
}
