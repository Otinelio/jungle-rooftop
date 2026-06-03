import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
function PageTransition({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -12 },
      transition: { duration: 0.45, ease: "easeOut" },
      children
    }
  );
}
function FloatingLeaves({ count = 6 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: Array.from({ length: count }).map((_, i) => {
    const left = i * 17 % 100;
    const size = 30 + i * 13 % 40;
    const dur = 18 + i * 7 % 12;
    const delay = i * 3 % 15;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        className: "leaf-float absolute text-jungle-light",
        style: {
          left: `${left}%`,
          width: size,
          height: size,
          animationDuration: `${dur}s`,
          animationDelay: `${delay}s`
        },
        viewBox: "0 0 24 24",
        fill: "currentColor",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" })
      },
      i
    );
  }) });
}
export {
  FloatingLeaves as F,
  PageTransition as P
};
