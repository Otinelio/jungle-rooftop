import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Plus, Trash2, Copy, Check, ChevronDown, ChevronUp, QrCode, ExternalLink } from "lucide-react";
import { buildTableScanUrl, useQrSessions } from "@/store/qrSessionsStore";
import { useSettings } from "@/store/settingsStore";

function TableQrCard({ sessionId, tableId, label, active }: { sessionId: string; tableId: string; label: string; active: boolean }) {
  const { publicBaseUrl } = useSettings();
  const { updateTable, removeTable } = useQrSessions();
  const [copied, setCopied] = useState(false);
  const url = buildTableScanUrl(tableId, publicBaseUrl || undefined);

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-night border border-border rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-center ${!active ? "opacity-50" : ""}`}>
      <div className="bg-white p-2 rounded-lg shrink-0">
        <QRCodeSVG value={url} size={120} level="M" />
      </div>
      <div className="flex-1 min-w-0 text-center sm:text-left">
        <p className="font-display text-lg text-tiger-light">{label}</p>
        <p className="text-white/50 text-xs mt-1 truncate">{url}</p>
        <p className="text-white/40 text-xs mt-2">Scan → menu table → commande vers l'accueil</p>
        <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
          <button
            onClick={() => updateTable(sessionId, tableId, { active: !active })}
            className={`text-xs px-3 py-1 rounded-full ${active ? "bg-jungle-mid text-white" : "bg-night-mid text-white/60"}`}
          >
            {active ? "Active" : "Inactive"}
          </button>
          <button onClick={copy} className="text-xs px-3 py-1 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center gap-1">
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} {copied ? "Copié" : "Copier le lien"}
          </button>
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1 rounded-full bg-night-mid hover:bg-jungle-mid flex items-center gap-1">
            <ExternalLink className="w-3 h-3" /> Tester
          </a>
          <button onClick={() => removeTable(sessionId, tableId)} className="text-xs px-3 py-1 rounded-full hover:text-red-400 flex items-center gap-1">
            <Trash2 className="w-3 h-3" /> Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

function SessionCard({ sessionId }: { sessionId: string }) {
  const session = useQrSessions((s) => s.sessions.find((item) => item.id === sessionId)!);
  const { activeSessionId, setActiveSession, updateSession, removeSession, addTable } = useQrSessions();
  const [expanded, setExpanded] = useState(activeSessionId === sessionId);
  const [tableId, setTableId] = useState("");
  const [tableLabel, setTableLabel] = useState("");

  const add = () => {
    const id = tableId.trim();
    const label = tableLabel.trim() || `Table ${id}`;
    if (!id) return;
    if (session.tables.some((table) => table.id === id)) {
      alert("Cette table existe déjà dans la session.");
      return;
    }
    addTable(sessionId, { id, label });
    setTableId("");
    setTableLabel("");
  };

  return (
    <div className="bg-night-mid border border-border rounded-xl overflow-hidden">
      <div className="p-4 flex items-center gap-3 flex-wrap">
        <button onClick={() => setExpanded((v) => !v)} className="p-1 hover:text-tiger">
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        <div className="flex-1 min-w-0">
          <input
            value={session.name}
            onChange={(e) => updateSession(sessionId, { name: e.target.value })}
            className="font-display text-xl bg-transparent border-b border-transparent hover:border-border focus:border-tiger outline-none w-full"
          />
          <p className="text-white/50 text-xs mt-1">{session.tables.length} table(s) · {session.tables.filter((t) => t.active).length} QR actifs</p>
        </div>
        <button
          onClick={() => setActiveSession(sessionId)}
          className={`text-xs px-3 py-1.5 rounded-full ${activeSessionId === sessionId ? "bg-tiger text-night font-semibold" : "bg-night text-white/60"}`}
        >
          {activeSessionId === sessionId ? "Session active" : "Activer"}
        </button>
        <button
          onClick={() => updateSession(sessionId, { active: !session.active })}
          className={`text-xs px-3 py-1.5 rounded-full ${session.active ? "bg-jungle-mid" : "bg-night text-white/50"}`}
        >
          {session.active ? "En service" : "Hors service"}
        </button>
        {sessionId !== "default" && (
          <button onClick={() => removeSession(sessionId)} className="p-2 hover:text-red-400">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {expanded && (
        <div className="border-t border-border p-4 space-y-4">
          <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-2">
            <input
              placeholder="ID table (ex: 5, terrasse-a)"
              value={tableId}
              onChange={(e) => setTableId(e.target.value)}
              className="bg-night border border-border rounded-lg px-3 py-2 text-sm"
            />
            <input
              placeholder="Libellé (ex: Table Terrasse 5)"
              value={tableLabel}
              onChange={(e) => setTableLabel(e.target.value)}
              className="bg-night border border-border rounded-lg px-3 py-2 text-sm"
            />
            <button onClick={add} className="bg-tiger text-night font-semibold px-4 py-2 rounded-full flex items-center justify-center gap-2 text-sm">
              <Plus className="w-4 h-4" /> Ajouter
            </button>
          </div>

          {session.tables.length === 0 && (
            <p className="text-white/50 text-center py-8">Aucune table. Ajoutez-en pour générer les QR codes.</p>
          )}

          <div className="grid lg:grid-cols-2 gap-3">
            {session.tables.map((table) => (
              <TableQrCard key={table.id} sessionId={sessionId} tableId={table.id} label={table.label} active={table.active} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function QrSessionsAdmin() {
  const { sessions, addSession } = useQrSessions();
  const { publicBaseUrl, setSettings } = useSettings();
  const [baseUrl, setBaseUrl] = useState(publicBaseUrl);

  const saveBaseUrl = () => {
    setSettings({ publicBaseUrl: baseUrl.trim() });
    alert("URL de base enregistrée");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="font-display text-3xl">Codes QR — Tables</h2>
          <p className="text-white/60 text-sm mt-1">Chaque QR ouvre le menu scan de la table. Les commandes arrivent sur l'écran accueil.</p>
        </div>
        <button
          onClick={() => {
            const name = prompt("Nom de la session (ex: Soirée VIP, Brunch dimanche)");
            if (name?.trim()) addSession(name.trim());
          }}
          className="bg-tiger text-night px-5 py-2 rounded-full font-semibold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Nouvelle session
        </button>
      </div>

      <div className="bg-night-mid border border-border rounded-xl p-4 mb-6">
        <label className="block text-sm text-white/70 mb-1">URL publique du site (pour les QR imprimés)</label>
        <div className="flex gap-2 flex-wrap">
          <input
            placeholder="https://jungle-rooftop.vercel.app"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            className="flex-1 min-w-[240px] bg-night border border-border rounded-lg px-3 py-2 text-sm"
          />
          <button onClick={saveBaseUrl} className="bg-jungle-mid hover:bg-jungle-light px-4 py-2 rounded-full text-sm">
            Enregistrer
          </button>
        </div>
        <p className="text-white/40 text-xs mt-2 flex items-center gap-1">
          <QrCode className="w-3 h-3" /> Laissez vide pour utiliser l'URL actuelle ({typeof window !== "undefined" ? window.location.origin : "…"})
        </p>
      </div>

      <div className="space-y-4">
        {sessions.map((session) => (
          <SessionCard key={session.id} sessionId={session.id} />
        ))}
      </div>
    </div>
  );
}
