import React from "react";
import { cx, btn } from "../utils/styles";

export default function Topbar({ onLogout, user }) {
  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-indigo-600/90 via-purple-600/90 to-yellow-500/90 backdrop-blur-xl border-b border-white/20 shadow-2xl shadow-black/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/10 grid place-items-center shadow">
            <span className="text-lg">⚡</span>
          </div>
          <div>
            <div className="text-3xl text-yellow-500">CompleteFocus</div>
            <div className="text-sm opacity-90 -mt-1 font-medium">Remote Team Productivity</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm font-bold">{user?.name || "Guest"}</div>
            <div className="text-xs opacity-80">{user?.email || "not logged in"}</div>
          </div>
          <button onClick={onLogout} className={cx(btn, "bg-gradient-to-r from-red-500/80 to-red-600/80 hover:from-red-400/90 hover:to-red-500/90 text-white font-semibold")}>Logout</button>
        </div>
      </div>
    </header>
  );
}