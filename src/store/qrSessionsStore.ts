import { create } from "zustand";
import { persist } from "zustand/middleware";

export type QrTable = {
  id: string;
  label: string;
  active: boolean;
};

export type QrSession = {
  id: string;
  name: string;
  active: boolean;
  createdAt: number;
  tables: QrTable[];
};

type QrSessionsState = {
  sessions: QrSession[];
  activeSessionId: string | null;
  setActiveSession: (id: string | null) => void;
  addSession: (name: string) => string;
  updateSession: (id: string, patch: Partial<Pick<QrSession, "name" | "active">>) => void;
  removeSession: (id: string) => void;
  addTable: (sessionId: string, table: Pick<QrTable, "id" | "label">) => void;
  updateTable: (sessionId: string, tableId: string, patch: Partial<QrTable>) => void;
  removeTable: (sessionId: string, tableId: string) => void;
  getTableLabel: (tableId: string) => string | undefined;
};

const defaultSessions: QrSession[] = [
  {
    id: "default",
    name: "Service standard",
    active: true,
    createdAt: Date.now(),
    tables: [
      { id: "1", label: "Table 1", active: true },
      { id: "2", label: "Table 2", active: true },
      { id: "3", label: "Table 3", active: true },
      { id: "4", label: "Table 4", active: true },
    ],
  },
];

export const buildTableScanUrl = (tableId: string, baseUrl?: string) => {
  const base = (baseUrl || (typeof window !== "undefined" ? window.location.origin : "")).replace(/\/$/, "");
  return `${base}/table/${encodeURIComponent(tableId)}`;
};

export const useQrSessions = create<QrSessionsState>()(
  persist(
    (set, get) => ({
      sessions: defaultSessions,
      activeSessionId: "default",

      setActiveSession: (id) => set({ activeSessionId: id }),

      addSession: (name) => {
        const id = `qr${Date.now()}`;
        set((s) => ({
          sessions: [...s.sessions, { id, name, active: true, createdAt: Date.now(), tables: [] }],
          activeSessionId: s.activeSessionId ?? id,
        }));
        return id;
      },

      updateSession: (id, patch) =>
        set((s) => ({
          sessions: s.sessions.map((session) => (session.id === id ? { ...session, ...patch } : session)),
        })),

      removeSession: (id) =>
        set((s) => ({
          sessions: s.sessions.filter((session) => session.id !== id),
          activeSessionId: s.activeSessionId === id ? (s.sessions.find((session) => session.id !== id)?.id ?? null) : s.activeSessionId,
        })),

      addTable: (sessionId, table) =>
        set((s) => ({
          sessions: s.sessions.map((session) =>
            session.id === sessionId
              ? {
                  ...session,
                  tables: [...session.tables, { ...table, active: true }],
                }
              : session,
          ),
        })),

      updateTable: (sessionId, tableId, patch) =>
        set((s) => ({
          sessions: s.sessions.map((session) =>
            session.id === sessionId
              ? {
                  ...session,
                  tables: session.tables.map((table) => (table.id === tableId ? { ...table, ...patch } : table)),
                }
              : session,
          ),
        })),

      removeTable: (sessionId, tableId) =>
        set((s) => ({
          sessions: s.sessions.map((session) =>
            session.id === sessionId ? { ...session, tables: session.tables.filter((table) => table.id !== tableId) } : session,
          ),
        })),

      getTableLabel: (tableId) => {
        const { sessions, activeSessionId } = get();
        const active = sessions.find((session) => session.id === activeSessionId);
        const fromActive = active?.tables.find((table) => table.id === tableId)?.label;
        if (fromActive) return fromActive;
        for (const session of sessions) {
          const label = session.tables.find((table) => table.id === tableId)?.label;
          if (label) return label;
        }
        return undefined;
      },
    }),
    { name: "jungle_qr_sessions" },
  ),
);
