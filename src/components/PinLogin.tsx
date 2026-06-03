import { useState, type FormEvent } from "react";
import { Leaf, Lock } from "lucide-react";

export function PinLogin({
  label,
  expected,
  onUnlock,
}: {
  label: string;
  expected: string;
  onUnlock: () => void;
}) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (pin === expected) {
      onUnlock();
    } else {
      setError("Code incorrect");
      setPin("");
    }
  };

  return (
    <div className="min-h-screen bg-night flex items-center justify-center px-6">
      <form onSubmit={submit} className="w-full max-w-sm bg-night-mid border border-border rounded-2xl p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-jungle-deep flex items-center justify-center mx-auto mb-4">
          <Leaf className="w-7 h-7 text-tiger-light" />
        </div>
        <h1 className="font-display text-2xl mb-1">THE JUNGLE</h1>
        <p className="text-tiger text-sm mb-6 flex items-center justify-center gap-2"><Lock className="w-4 h-4" /> {label}</p>
        <input
          type="password"
          inputMode="numeric"
          value={pin}
          onChange={(e) => { setPin(e.target.value); setError(""); }}
          placeholder="••••"
          className="w-full bg-night border border-border rounded-lg px-4 py-3 text-center text-2xl tracking-widest mb-3 focus:outline-none focus:border-tiger"
          autoFocus
        />
        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
        <button className="w-full bg-tiger hover:bg-tiger-light text-night font-semibold py-3 rounded-full transition">
          Entrer
        </button>
      </form>
    </div>
  );
}
