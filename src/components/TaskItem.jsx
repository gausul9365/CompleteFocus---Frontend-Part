import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { cx, card, btn } from "../utils/styles";

export default function TaskItem({ task, onComplete, onDelete }) {
  const [running, setRunning] = useState(false);
  const [secs, setSecs] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => setSecs(s => s + 1), 1000);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [running]);

  const format = (s) => {
    const m = Math.floor(s / 60); 
    const ss = s % 60; 
    return `${m}m ${ss}s`;
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className={cx(card, "p-4 flex items-center justify-between")}
    >
      <div className="flex-1">
        <div className="font-bold text-lg">
          {task.title} <span className="text-xs opacity-70 bg-white/10 px-2 py-1 rounded-full ml-2">({task.goalId ? `Goal:${task.goalId}` : 'No Goal'})</span>
        </div>
        <div className="text-sm opacity-80 mt-1">{task.description}</div>
        <div className="text-xs opacity-70 mt-1">⏱️ Time spent: {task.timeSpent} mins</div>
      </div>
      <div className="flex items-center gap-3">
        <div className={cx("px-3 py-1 rounded-full text-xs font-semibold", task.status === 'COMPLETED' ? 'bg-gradient-to-r from-emerald-500/80 to-emerald-600/80' : 'bg-gradient-to-r from-yellow-500/80 to-orange-500/80')}>{task.status}</div>
        <div className="text-sm opacity-80 mr-3 bg-white/10 px-3 py-1 rounded-full">⏰ {format(secs)}</div>
        <button onClick={() => setRunning(r => !r)} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>{running ? '⏸️ Stop' : '▶️ Start'}</button>
        {task.status !== 'COMPLETED' && <button onClick={() => onComplete(task.id)} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold")}>✅ Done</button>}
        <button onClick={() => onDelete(task.id)} className={cx(btn, "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-semibold")}>🗑️ Del</button>
      </div>
    </motion.div>
  );
}