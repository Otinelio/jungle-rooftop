import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Leaf, q as Lock } from "../_libs/lucide-react.mjs";
function PinLogin({
  label,
  expected,
  onUnlock
}) {
  const [pin, setPin] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const submit = (e) => {
    e.preventDefault();
    if (pin === expected) {
      onUnlock();
    } else {
      setError("Code incorrect");
      setPin("");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-night flex items-center justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "w-full max-w-sm bg-night-mid border border-border rounded-2xl p-8 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-jungle-deep flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-7 h-7 text-tiger-light" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl mb-1", children: "THE JUNGLE" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-tiger text-sm mb-6 flex items-center justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }),
      " ",
      label
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "password",
        inputMode: "numeric",
        value: pin,
        onChange: (e) => {
          setPin(e.target.value);
          setError("");
        },
        placeholder: "••••",
        className: "w-full bg-night border border-border rounded-lg px-4 py-3 text-center text-2xl tracking-widest mb-3 focus:outline-none focus:border-tiger",
        autoFocus: true
      }
    ),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-400 text-sm mb-3", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "w-full bg-tiger hover:bg-tiger-light text-night font-semibold py-3 rounded-full transition", children: "Entrer" })
  ] }) });
}
export {
  PinLogin as P
};
