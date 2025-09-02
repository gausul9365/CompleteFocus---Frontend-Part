import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cx, card, btn } from "../utils/styles";
import { http } from "../utils/api";

export default function Goals({ user, refreshMetrics }) {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", date: new Date().toISOString().slice(0, 10) });

  const load = async () => setGoals(await http.get(`/api/goals/user/${user.id}`));
  
  useEffect(() => { 
    if (user) load(); 
  }, [user]);

  const create = async () => {
    const g = await http.post('/api/goals', { ...form, userId: user.id });
    setGoals([g, ...goals]);
    setForm({ title: "", description: "", date: new Date().toISOString().slice(0, 10) });
    refreshMetrics();
  };

  const closeGoal = async (id) => {
    const g = await http.put(`/api/goals/${id}/close`);
    setGoals(goals.map(x => x.id === id ? g : x));
    refreshMetrics();
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Goals</h2>
      <p className="text-white/60 mb-6">Set and achieve your objectives</p>

      <div className={cx(card, "p-6")}> 
        <div className="grid md:grid-cols-3 gap-3">
          <input 
            placeholder="Title" 
            value={form.title} 
            onChange={e => setForm({ ...form, title: e.target.value })} 
            className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" 
          />
          <input 
            placeholder="Date" 
            type="date" 
            value={form.date} 
            onChange={e => setForm({ ...form, date: e.target.value })} 
            className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" 
          />
          <button onClick={create} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>
            🎯 Add Goal
          </button>
        </div>
        <textarea 
          placeholder="Description" 
          value={form.description} 
          onChange={e => setForm({ ...form, description: e.target.value })} 
          className="w-full mt-3 p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300 resize-none" 
          rows="3" 
        />
      </div>

      <div className="space-y-3">
        {goals.map(g => (
          <motion.div 
            key={g.id} 
            whileHover={{ y: -4, scale: 1.01 }} 
            className={cx(card, "p-4 flex justify-between items-center")}
          >
            <div className="flex-1">
              <div className="font-bold text-lg">{g.title} <span className="text-xs opacity-70 bg-white/10 px-2 py-1 rounded-full ml-2">{g.date}</span></div>
              <div className="text-sm opacity-80 mt-1">{g.description}</div>
            </div>
            <div className="flex gap-3">
              <div className={cx("px-3 py-1 rounded-full text-xs font-semibold", g.status === 'CLOSED' ? 'bg-gradient-to-r from-emerald-500/80 to-emerald-600/80' : 'bg-gradient-to-r from-yellow-500/80 to-orange-500/80')}>{g.status}</div>
              {g.status !== 'CLOSED' && (
                <button onClick={() => closeGoal(g.id)} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold")}>
                  🎉 Close
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}