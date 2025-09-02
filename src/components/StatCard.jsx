import React from "react";
import { motion } from "framer-motion";
import { cx, card } from "../utils/styles";

export default function StatCard({ title, value, highlight }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className={cx(card, "p-6 relative overflow-hidden")}
    >
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-full -translate-y-10 translate-x-10"></div>
      <div className="relative z-10">
        <div className="text-sm opacity-80 font-medium mb-2">{title}</div>
        <div className={cx("text-4xl font-black", highlight ? "bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent" : "text-white")}>
          {value ?? 0}
        </div>
      </div>
    </motion.div>
  );
}