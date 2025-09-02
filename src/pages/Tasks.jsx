import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cx, card, btn } from "../utils/styles";
import { http } from "../utils/api";
import TaskItem from "../components/TaskItem";

export default function Tasks({ user, refreshMetrics }) {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", timeSpent: 0, goalId: null });

  const load = async () => {
    const data = await http.get(`/api/tasks/user/${user.id}`);
    setTasks(data);
  };
  
  useEffect(() => { 
    if (user) load(); 
  }, [user]);

  const create = async () => {
    const t = await http.post(`/api/tasks`, { ...form, userId: user.id });
    setTasks([t, ...tasks]);
    setForm({ title: "", description: "", timeSpent: 0, goalId: null });
    refreshMetrics();
  };

  const complete = async (id) => {
    const t = await http.put(`/api/tasks/${id}/complete`);
    setTasks(tasks.map(x => x.id === id ? t : x));
    refreshMetrics();
  };

  const del = async (id) => {
    await http.del(`/api/tasks/${id}`);
    setTasks(tasks.filter(x => x.id !== id));
    refreshMetrics();
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Tasks</h2>
      <p className="text-white/60 mb-6">Manage and track your daily tasks</p>

      <motion.div className={cx(card, "p-6")}
        whileHover={{ scale: 1.01 }}>
        <div className="grid md:grid-cols-4 gap-3">
          <input 
            placeholder="Title" 
            className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" 
            value={form.title} 
            onChange={e => setForm({ ...form, title: e.target.value })} 
          />
          <input 
            placeholder="Description" 
            className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300 md:col-span-2" 
            value={form.description} 
            onChange={e => setForm({ ...form, description: e.target.value })} 
          />
          <input 
            type="number" 
            min={0} 
            placeholder="mins" 
            className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" 
            value={form.timeSpent} 
            onChange={e => setForm({ ...form, timeSpent: parseInt(e.target.value || 0) })} 
          />
        </div>
        <div className="mt-4 flex gap-3">
          <button onClick={create} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold")}>
            ✨ Add Task
          </button>
        </div>
      </motion.div>

      <div className="space-y-3">
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} onComplete={complete} onDelete={del} />
        ))}
      </div>
    </div>
  );
}