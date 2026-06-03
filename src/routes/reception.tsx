import { createFileRoute } from "@tanstack/react-router";
import { PinLogin } from "@/components/PinLogin";
import { useOrders, type OrderStatus } from "@/store/ordersStore";
import { useSettings, formatFCFA } from "@/store/settingsStore";
import { useEffect, useMemo, useRef, useState } from "react";
import { Leaf, Clock } from "lucide-react";

export const Route = createFileRoute("/reception")({
  component: ReceptionPage,
});

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `il y a ${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  return `il y a ${h}h`;
}

const STATUS_COLORS: Record<OrderStatus, string> = {
  "En attente": "#E8A04A",
  "En préparation": "#3B82F6",
  "Servi": "#3A7A5A",
};

function ReceptionPage() {
  const { receptionPin } = useSettings();
  const [unlocked, setUnlocked] = useState(false);
  const { orders, setStatus } = useOrders();
  const [now, setNow] = useState(Date.now());
  const lastCount = useRef(orders.length);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (orders.length > lastCount.current && unlocked) {
      try {
        const Ctx = (window.AudioContext || (window as any).webkitAudioContext);
        const ctx = new Ctx();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = 880; g.gain.value = 0.1;
        o.start(); o.stop(ctx.currentTime + 0.2);
      } catch {}
    }
    lastCount.current = orders.length;
  }, [orders.length, unlocked]);

  const sorted = useMemo(
    () => [...orders].filter(o => o.status !== "Servi" || (now - o.timestamp) < 120_000).sort((a, b) => b.timestamp - a.timestamp),
    [orders, now],
  );
  const pending = sorted.filter((o) => o.status !== "Servi").length;
  const todayOrders = orders.filter((o) => Date.now() - o.timestamp < 86_400_000);
  const revenue = todayOrders.reduce((s, o) => s + o.total, 0);
  const topItem = useMemo(() => {
    const m = new Map<string, number>();
    todayOrders.forEach((o) => o.items.forEach((i) => m.set(i.name, (m.get(i.name) ?? 0) + i.qty)));
    let best = "—", n = 0;
    m.forEach((v, k) => { if (v > n) { best = k; n = v; } });
    return best;
  }, [todayOrders]);
  const activeTables = new Set(sorted.filter((o) => o.status !== "Servi").map((o) => o.tableId)).size;

  if (!unlocked) return <PinLogin label="Code Accueil" expected={receptionPin} onUnlock={() => setUnlocked(true)} />;

  return (
    <div className="min-h-screen bg-night">
      <header className="bg-night-mid border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Leaf className="w-6 h-6 text-tiger-light" />
            <h1 className="font-display text-2xl">THE JUNGLE — Accueil</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/70 flex items-center gap-2"><Clock className="w-4 h-4" /> {new Date(now).toLocaleTimeString("fr-FR")}</span>
            <span className="bg-tiger text-night font-semibold rounded-full px-4 py-1 text-sm">{pending} en attente</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat title="Commandes du jour" value={todayOrders.length.toString()} />
        <Stat title="Chiffre d'affaires" value={formatFCFA(revenue)} />
        <Stat title="Article le + commandé" value={topItem} />
        <Stat title="Tables actives" value={activeTables.toString()} />
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.length === 0 && <p className="text-white/60 col-span-full text-center py-20">Aucune commande pour le moment.</p>}
        {sorted.map((o) => (
          <div key={o.id} className="bg-night-mid border border-border rounded-xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-tiger font-bold text-lg">Table {o.tableId}</p>
                <p className="text-white/80">{o.guestName}</p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 rounded-full" style={{ background: STATUS_COLORS[o.status] }} />
                {o.status}
              </div>
            </div>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              {o.items.map((i) => (
                <li key={i.id} className="flex justify-between">
                  <span>{i.qty}× {i.name}</span>
                  <span className="text-white/50">{formatFCFA(i.price * i.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-border mt-3 pt-3 flex items-center justify-between">
              <span className="text-white/50 text-xs">{timeAgo(o.timestamp)}</span>
              <span className="font-display text-tiger-light text-lg">{formatFCFA(o.total)}</span>
            </div>
            <div className="mt-4 flex gap-2">
              {o.status === "En attente" && (
                <button onClick={() => setStatus(o.id, "En préparation")} className="flex-1 bg-jungle-mid hover:bg-jungle-light text-white text-sm py-2 rounded-full">Prendre en charge</button>
              )}
              {o.status === "En préparation" && (
                <button onClick={() => setStatus(o.id, "Servi")} className="flex-1 bg-tiger hover:bg-tiger-light text-night text-sm font-semibold py-2 rounded-full">Marquer Servi</button>
              )}
              {o.status === "Servi" && <span className="flex-1 text-center text-white/50 text-sm py-2">Archivage auto…</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-night-mid border border-border rounded-xl p-4">
      <p className="text-white/60 text-xs uppercase tracking-wider">{title}</p>
      <p className="font-display text-2xl text-tiger-light mt-1 truncate">{value}</p>
    </div>
  );
}
