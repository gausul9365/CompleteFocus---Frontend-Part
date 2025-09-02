import React from "react";
import { motion } from "framer-motion";
import { cx, card } from "../utils/styles";

export default function Sidebar({ view, setView }) {
  const nav = [
    ["dashboard", "Dashboard", "📊"],
    ["reports", "Reports", "📈"],
    ["tasks", "Tasks", "✅"],
    ["goals", "Goals", "🎯"],
    ["email", "Email", "📧"],
    ["profile", "Profile", "👤"],
  ];

  return (
    <aside className="w-72 shrink-0 p-6 text-white/90">
      <nav className="space-y-3">
        {nav.map(([k, label, icon]) => (
          <motion.button
            key={k}
            onClick={() => setView(k)}
            whileHover={{ x: 6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cx(
              card,
              "w-full flex items-center gap-4 px-4 py-3 text-left hover:bg-white/[.08] transition-all duration-300",
              view === k && "bg-gradient-to-r from-indigo-500/30 to-purple-500/30 ring-2 ring-indigo-400/60 shadow-lg"
            )}
          >
            <span className="text-xl">{icon}</span>
            <span className="text-base font-medium">{label}</span>
          </motion.button>
        ))}
      </nav>
    </aside>
  );
}