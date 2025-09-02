import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { http } from "./utils/api";

// Components
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Tasks from "./pages/Tasks";
import Goals from "./pages/Goals";
import Email from "./pages/Email";
import Profile from "./pages/Profile";
import Login from "./pages/Login";

export default function App() {
  const [view, setView] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [metrics, setMetrics] = useState({ 
    goalsSet: 0, 
    goalsCompleted: 0, 
    tasksDone: 0, 
    totalTimeSpent: 0 
  });
  const [timeline, setTimeline] = useState([]);

  useEffect(() => {
    const me = localStorage.getItem('cf_user');
    const token = localStorage.getItem('cf_token');
    if (me) setUser(JSON.parse(me));
  }, []);

  const refreshMetrics = async () => {
    if (!user) return;
    try {
      const r = await http.get(`/api/reports/weekly/${user.id}`);
      setMetrics({ 
        goalsSet: r.goalsSet, 
        goalsCompleted: r.goalsCompleted, 
        tasksDone: r.tasksDone, 
        totalTimeSpent: r.totalTimeSpent 
      });
      
      // Generate dummy timeline from weekly total
      const avg = Math.round((r.totalTimeSpent || 0) / 7);
      setTimeline([
        { day: 'Mon', minutes: avg },
        { day: 'Tue', minutes: avg },
        { day: 'Wed', minutes: avg },
        { day: 'Thu', minutes: avg },
        { day: 'Fri', minutes: avg },
        { day: 'Sat', minutes: avg },
        { day: 'Sun', minutes: avg },
      ]);
    } catch (e) {
      console.warn('metrics error', e);
    }
  };

  useEffect(() => { 
    if (user) refreshMetrics(); 
  }, [user]);

  const login = async (email, password) => {
    try {
      const res = await http.post('/api/auth/login', { email, password });
      if (res.token) localStorage.setItem('cf_token', res.token);
      localStorage.setItem('cf_user', JSON.stringify(res));
      setUser(res);
      setView('dashboard');
      refreshMetrics();
    } catch (e) {
      alert('Login failed: ' + (e?.response?.data?.message || e.message));
    }
  };

  const register = async (name, email, role, password) => {
    try {
      await http.post('/api/auth/register', { name, email, role, password });
      alert('Registered. Please login.');
    } catch (e) {
      alert('Register failed: ' + (e?.response?.data?.message || e.message));
    }
  };

  const logout = () => {
    localStorage.removeItem('cf_user');
    localStorage.removeItem('cf_token');
    setUser(null);
    setView('login');
  };

  const refreshUser = async () => {
    if (!user) return;
    const u = await http.get(`/api/users/${user.id}`);
    setUser(u);
    localStorage.setItem('cf_user', JSON.stringify(u));
  };

  const loadWeeklyReport = async () => {
    return await http.get(`/api/reports/weekly/${user.id}`);
  };

  // Show login if not authenticated
  if (!user) {
    return <Login onLogin={login} onRegister={register} />;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(1000px_600px_at_-20%_-10%,rgba(99,102,241,.2),transparent),radial-gradient(1000px_600px_at_120%_10%,rgba(236,72,153,.2),transparent),linear-gradient(180deg,#0b1020,#0b1224)] text-white">
      <Topbar user={user} onLogout={logout} />
      <div className="max-w-7xl mx-auto flex gap-4 px-4 py-6">
        <Sidebar view={view} setView={setView} />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {view === 'dashboard' && (
              <motion.div 
                key="dashboard" 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -8 }}
              >
                <Dashboard metrics={metrics} timeline={timeline} />
              </motion.div>
            )}
            {view === 'reports' && (
              <motion.div 
                key="reports" 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -8 }}
              >
                <Reports userId={user.id} loadWeekly={loadWeeklyReport} />
              </motion.div>
            )}
            {view === 'tasks' && (
              <motion.div 
                key="tasks" 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -8 }}
              >
                <Tasks user={user} refreshMetrics={refreshMetrics} />
              </motion.div>
            )}
            {view === 'goals' && (
              <motion.div 
                key="goals" 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -8 }}
              >
                <Goals user={user} refreshMetrics={refreshMetrics} />
              </motion.div>
            )}
            {view === 'email' && (
              <motion.div 
                key="email" 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -8 }}
              >
                <Email />
              </motion.div>
            )}
            {view === 'profile' && (
              <motion.div 
                key="profile" 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -8 }}
              >
                <Profile user={user} refreshUser={refreshUser} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}















// import React, { useEffect, useMemo, useRef, useState } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   Legend,
// } from "recharts";

// /*
// =====================================================================
//   CompleteFocus — Futuristic React + Tailwind single-file dashboard
// =====================================================================

// ✅ Drop this file in:  src/App.jsx

// Requires:
//   - Vite + React project (recommended) or CRA
//   - TailwindCSS configured
//   - Packages: axios, framer-motion, recharts

// .env (Vite):
//   VITE_API_URL=http://localhost:8080

// The app expects your Spring Boot backend with endpoints:
//   - POST   /api/auth/login
//   - POST   /api/auth/register
//   - GET    /api/users/{id}
//   - PUT    /api/users/{id}
//   - GET    /api/tasks/user/{userId}
//   - POST   /api/tasks
//   - PUT    /api/tasks/{id}/complete
//   - DELETE /api/tasks/{id}
//   - GET    /api/goals/user/{userId}
//   - POST   /api/goals
//   - PUT    /api/goals/{id}/close
//   - GET    /api/reports/weekly/{userId}
//   - GET    /api/reports/daily/{userId}
//   - POST   /api/email/send (plain)
//   - POST   /api/email/send-html?to=...&template=...

// Design highlights:
//   - Glassmorphism, gradients, neon accents
//   - Subtle parallax hover, buttery transitions
//   - Chart cards with Recharts
//   - API helper with axios + auth token management

// NOTE: This file is intentionally single-file to reduce copy/paste friction.
//       You can refactor into components later if you prefer.
// */

// /* ----------------------------- API Helper ----------------------------- */
// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

// const api = axios.create({ baseURL: API_URL });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("cf_token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// const http = {
//   get: async (url) => (await api.get(url)).data,
//   post: async (url, body) => (await api.post(url, body)).data,
//   put: async (url, body) => (await api.put(url, body)).data,
//   del: async (url) => (await api.delete(url)).data,
// };

// /* --------------------------- Small utilities -------------------------- */
// const cx = (...cls) => cls.filter(Boolean).join(" ");
// const card = "bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl shadow-black/20";
// const btn =
//   "px-6 py-3 rounded-xl font-medium transition-all duration-300 active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-black/20";

// /* ------------------------------- Topbar ------------------------------- */
// function Topbar({ onLogout, user }) {
//   return (
//     <header className="sticky top-0 z-30 bg-gradient-to-r from-indigo-600/90 via-purple-600/90 to-yellow-500/90 backdrop-blur-xl border-b border-white/20 shadow-2xl shadow-black/20">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <div className="w-9 h-9 rounded-xl bg-white/10 grid place-items-center shadow">
//             <span className="text-lg">⚡</span>
//           </div>
//           <div>
//             <div className="text-3xl text-yellow-500">CompleteFocus</div>
//             <div className="text-sm opacity-90 -mt-1 font-medium">Remote Team Productivity</div>
//           </div>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <div className="text-sm font-bold">{user?.name || "Guest"}</div>
//             <div className="text-xs opacity-80">{user?.email || "not logged in"}</div>
//           </div>
//           <button onClick={onLogout} className={cx(btn, "bg-gradient-to-r from-red-500/80 to-red-600/80 hover:from-red-400/90 hover:to-red-500/90 text-white font-semibold")}>Logout</button>
//         </div>
//       </div>
//     </header>
//   );
// }

// /* ------------------------------- Sidebar ------------------------------ */
// function Sidebar({ view, setView }) {
//   const nav = [
//     ["dashboard", "Dashboard", "📊"],
//     ["reports", "Reports", "📈"],
//     ["tasks", "Tasks", "✅"],
//     ["goals", "Goals", "🎯"],
//     ["email", "Email", "📧"],
//     ["profile", "Profile", "👤"],
//   ];

//   return (
//     <aside className="w-72 shrink-0 p-6 text-white/90">
//       <nav className="space-y-3">
//         {nav.map(([k, label, icon]) => (
//           <motion.button
//             key={k}
//             onClick={() => setView(k)}
//             whileHover={{ x: 6, scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             className={cx(
//               card,
//               "w-full flex items-center gap-4 px-4 py-3 text-left hover:bg-white/[.08] transition-all duration-300",
//               view === k && "bg-gradient-to-r from-indigo-500/30 to-purple-500/30 ring-2 ring-indigo-400/60 shadow-lg"
//             )}
//           >
//             <span className="text-xl">{icon}</span>
//             <span className="text-base font-medium">{label}</span>
//           </motion.button>
//         ))}
//       </nav>
//     </aside>
//   );
// }

// /* ------------------------------ Dashboard ----------------------------- */
// function Dashboard({ metrics, timeline }) {
//   return (
//     <div className="p-6 space-y-6">
//       <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Dashboard</h2>
//       <p className="text-white/60 mb-6">Track your productivity and focus metrics</p>
//       <div className="grid md:grid-cols-3 gap-4">
//         <StatCard title="Goals Set" value={metrics.goalsSet} />
//         <StatCard title="Goals Completed" value={metrics.goalsCompleted} highlight />
//         <StatCard title="Tasks Done" value={metrics.tasksDone} />
//       </div>

//       <div className={cx(card, "p-6")}> 
//         <div className="flex items-center justify-between mb-4">
//           <h3 className="text-xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Focus Timeline</h3>
//           <span className="text-sm opacity-70 bg-white/10 px-3 py-1 rounded-full">weekly trend</span>
//         </div>
//         <div className="h-64">
//           <ResponsiveContainer width="100%" height="100%">
//             <AreaChart data={timeline} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
//               <defs>
//                 <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
//                   <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
//                 </linearGradient>
//               </defs>
//               <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.1)" />
//               <XAxis dataKey="day" stroke="#e2e8f0" fontSize={12} fontWeight={600}/>
//               <YAxis stroke="#e2e8f0" fontSize={12} fontWeight={600}/>
//               <Tooltip 
//                 contentStyle={{ 
//                   background: "rgba(15, 23, 42, 0.95)", 
//                   border: "1px solid rgba(255,255,255,0.2)", 
//                   borderRadius: "12px",
//                   backdropFilter: "blur(10px)"
//                 }} 
//               />
//               <Area type="monotone" dataKey="minutes" stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#g1)" />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StatCard({ title, value, highlight }) {
//   return (
//     <motion.div
//       whileHover={{ y: -4, scale: 1.02 }}
//       className={cx(card, "p-6 relative overflow-hidden")}
//     >
//       <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-full -translate-y-10 translate-x-10"></div>
//       <div className="relative z-10">
//         <div className="text-sm opacity-80 font-medium mb-2">{title}</div>
//         <div className={cx("text-4xl font-black", highlight ? "bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent" : "text-white")}>
//           {value ?? 0}
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// /* -------------------------------- Reports ----------------------------- */
// function Reports({ userId, loadWeekly }) {
//   const [week, setWeek] = useState(null);
//   const [daily, setDaily] = useState([]);

//   useEffect(() => {
//     if (!userId) return;
//     loadWeekly().then((w) => setWeek(w));
//     // Optional: hydrate a 7-day spark from weekly
//     // daily: array of { day, minutes }
//   }, [userId]);

//   const chartData = useMemo(() => {
//     if (!week) return [];
//     const days = [
//       { day: "Mon", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
//       { day: "Tue", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
//       { day: "Wed", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
//       { day: "Thu", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
//       { day: "Fri", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
//       { day: "Sat", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
//       { day: "Sun", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
//     ];
//     return days;
//   }, [week]);

//   return (
//     <div className="p-6 space-y-6">
//       <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Reports</h2>
//       <p className="text-white/60 mb-6">Analytics and insights from your work</p>

//       <div className="grid md:grid-cols-3 gap-4">
//         <StatCard title="Goals Set" value={week?.goalsSet} />
//         <StatCard title="Goals Completed" value={week?.goalsCompleted} highlight />
//         <StatCard title="Tasks Done" value={week?.tasksDone} />
//       </div>

//       <div className={cx(card, "p-6")}> 
//         <div className="flex items-center justify-between mb-4">
//           <h3 className="text-xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Weekly Time Spent</h3>
//           <span className="text-sm opacity-70 bg-white/10 px-3 py-1 rounded-full">auto-generated</span>
//         </div>
//         <div className="h-64">
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.1)" />
//               <XAxis dataKey="day" stroke="#e2e8f0" fontSize={12} fontWeight={600}/>
//               <YAxis stroke="#e2e8f0" fontSize={12} fontWeight={600}/>
//               <Tooltip 
//                 contentStyle={{ 
//                   background: "rgba(15, 23, 42, 0.95)", 
//                   border: "1px solid rgba(255,255,255,0.2)", 
//                   borderRadius: "12px",
//                   backdropFilter: "blur(10px)"
//                 }} 
//               />
//               <Legend />
//               <Bar dataKey="minutes" name="Focus Minutes" fill="#06b6d4" radius={[4, 4, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* --------------------------------- Tasks ------------------------------ */
// function Tasks({ user, refreshMetrics }) {
//   const [tasks, setTasks] = useState([]);
//   const [form, setForm] = useState({ title: "", description: "", timeSpent: 0, goalId: null });

//   const load = async () => {
//     const data = await http.get(`/api/tasks/user/${user.id}`);
//     setTasks(data);
//   };
//   useEffect(() => { if (user) load(); }, [user]);

//   const create = async () => {
//     const t = await http.post(`/api/tasks`, { ...form, userId: user.id });
//     setTasks([t, ...tasks]);
//     setForm({ title: "", description: "", timeSpent: 0, goalId: null });
//     refreshMetrics();
//   };
//   const complete = async (id) => {
//     const t = await http.put(`/api/tasks/${id}/complete`);
//     setTasks(tasks.map(x => x.id === id ? t : x));
//     refreshMetrics();
//   };
//   const del = async (id) => {
//     await http.del(`/api/tasks/${id}`);
//     setTasks(tasks.filter(x => x.id !== id));
//     refreshMetrics();
//   };

//   return (
//     <div className="p-6 space-y-4">
//       <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Tasks</h2>
//       <p className="text-white/60 mb-6">Manage and track your daily tasks</p>

//       <motion.div className={cx(card, "p-6")}
//         whileHover={{ scale: 1.01 }}>
//         <div className="grid md:grid-cols-4 gap-3">
//           <input placeholder="Title" className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
//           <input placeholder="Description" className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300 md:col-span-2" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
//           <input type="number" min={0} placeholder="mins" className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" value={form.timeSpent} onChange={e => setForm({ ...form, timeSpent: parseInt(e.target.value || 0) })} />
//         </div>
//         <div className="mt-4 flex gap-3">
//           <button onClick={create} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold")}>
//             ✨ Add Task
//           </button>
//         </div>
//       </motion.div>

//       <div className="space-y-3">
//         {tasks.map(task => (
//           <TaskItem key={task.id} task={task} onComplete={complete} onDelete={del} />
//         ))}
//       </div>
//     </div>
//   );
// }

// function TaskItem({ task, onComplete, onDelete }) {
//   const [running, setRunning] = useState(false);
//   const [secs, setSecs] = useState(0);
//   const timerRef = useRef(null);

//   useEffect(() => {
//     if (running) {
//       timerRef.current = setInterval(() => setSecs(s => s + 1), 1000);
//     } else clearInterval(timerRef.current);
//     return () => clearInterval(timerRef.current);
//   }, [running]);

//   const format = (s) => {
//     const m = Math.floor(s / 60); const ss = s % 60; return `${m}m ${ss}s`;
//   };

//   return (
//     <motion.div
//       whileHover={{ y: -4, scale: 1.01 }}
//       className={cx(card, "p-4 flex items-center justify-between")}
//     >
//       <div className="flex-1">
//         <div className="font-bold text-lg">
//           {task.title} <span className="text-xs opacity-70 bg-white/10 px-2 py-1 rounded-full ml-2">({task.goalId ? `Goal:${task.goalId}` : 'No Goal'})</span>
//         </div>
//         <div className="text-sm opacity-80 mt-1">{task.description}</div>
//         <div className="text-xs opacity-70 mt-1">⏱️ Time spent: {task.timeSpent} mins</div>
//       </div>
//       <div className="flex items-center gap-3">
//         <div className={cx("px-3 py-1 rounded-full text-xs font-semibold", task.status === 'COMPLETED' ? 'bg-gradient-to-r from-emerald-500/80 to-emerald-600/80' : 'bg-gradient-to-r from-yellow-500/80 to-orange-500/80')}>{task.status}</div>
//         <div className="text-sm opacity-80 mr-3 bg-white/10 px-3 py-1 rounded-full">⏰ {format(secs)}</div>
//         <button onClick={() => setRunning(r => !r)} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>{running ? '⏸️ Stop' : '▶️ Start'}</button>
//         {task.status !== 'COMPLETED' && <button onClick={() => onComplete(task.id)} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold")}>✅ Done</button>}
//         <button onClick={() => onDelete(task.id)} className={cx(btn, "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-semibold")}>🗑️ Del</button>
//       </div>
//     </motion.div>
//   );
// }

// /* --------------------------------- Goals ------------------------------ */
// function Goals({ user, refreshMetrics }) {
//   const [goals, setGoals] = useState([]);
//   const [form, setForm] = useState({ title: "", description: "", date: new Date().toISOString().slice(0, 10) });

//   const load = async () => setGoals(await http.get(`/api/goals/user/${user.id}`));
//   useEffect(() => { if (user) load(); }, [user]);

//   const create = async () => {
//     const g = await http.post('/api/goals', { ...form, userId: user.id });
//     setGoals([g, ...goals]);
//     refreshMetrics();
//   };
//   const closeGoal = async (id) => {
//     const g = await http.put(`/api/goals/${id}/close`);
//     setGoals(goals.map(x => x.id === id ? g : x));
//     refreshMetrics();
//   };

//   return (
//     <div className="p-6 space-y-4">
//       <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Goals</h2>
//       <p className="text-white/60 mb-6">Set and achieve your objectives</p>

//       <div className={cx(card, "p-6")}> 
//         <div className="grid md:grid-cols-3 gap-3">
//           <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//           <input placeholder="Date" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//           <button onClick={create} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>
//             🎯 Add Goal
//           </button>
//         </div>
//         <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full mt-3 p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300 resize-none" rows="3" />
//       </div>

//       <div className="space-y-3">
//         {goals.map(g => (
//           <motion.div key={g.id} whileHover={{ y: -4, scale: 1.01 }} className={cx(card, "p-4 flex justify-between items-center")}
//           >
//             <div className="flex-1">
//               <div className="font-bold text-lg">{g.title} <span className="text-xs opacity-70 bg-white/10 px-2 py-1 rounded-full ml-2">{g.date}</span></div>
//               <div className="text-sm opacity-80 mt-1">{g.description}</div>
//             </div>
//             <div className="flex gap-3">
//               <div className={cx("px-3 py-1 rounded-full text-xs font-semibold", g.status === 'CLOSED' ? 'bg-gradient-to-r from-emerald-500/80 to-emerald-600/80' : 'bg-gradient-to-r from-yellow-500/80 to-orange-500/80')}>{g.status}</div>
//               {g.status !== 'CLOSED' && <button onClick={() => closeGoal(g.id)} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold")}>🎉 Close</button>}
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* --------------------------------- Email ------------------------------ */
// function EmailPanel() {
//   const [to, setTo] = useState("");
//   const [subject, setSubject] = useState("Your Daily Report");
//   const [body, setBody] = useState("");
//   const [template, setTemplate] = useState("daily-report");

//   const sendPlain = async () => {
//     const params = new URLSearchParams({ to, subject, body });
//     const res = await fetch(`${API_URL}/api/email/send?${params.toString()}`, { method: 'POST' });
//     const text = await res.text(); alert(text);
//   };

//   const sendHtml = async () => {
//     const params = new URLSearchParams({ to, template });
//     const res = await fetch(`${API_URL}/api/email/send-html?${params.toString()}`, { method: 'POST' });
//     const text = await res.text(); alert(text);
//   };

//   return (
//     <div className="p-6 space-y-4">
//       <h2 className="text-2xl font-bold">Email</h2>
//       <div className={cx(card, "p-6 space-y-4")}> 
//         <input placeholder="to@example.com" value={to} onChange={e => setTo(e.target.value)} className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//         <input placeholder="Subject (plain only)" value={subject} onChange={e => setSubject(e.target.value)} className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//         <textarea placeholder="Body (plain only)" value={body} onChange={e => setBody(e.target.value)} className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300 resize-none" rows="4" />

//         <div className="flex items-center gap-4">
//           <select value={template} onChange={e => setTemplate(e.target.value)} className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300">
//             <option value="daily-report">📅 Daily Report</option>
//             <option value="weekly-report">📊 Weekly Report</option>
//           </select>
//           <button onClick={sendHtml} className={cx(btn, "bg-gradient-to-r from-fuchsia-500 to-fuchsia-600 hover:from-fuchsia-400 hover:to-fuchsia-500 text-white font-semibold")}>
//             📧 Send HTML
//           </button>
//           <div className="opacity-60 text-sm">or</div>
//           <button onClick={sendPlain} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>
//             📤 Send Plain
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



// /* --------------------------------- Profile ---------------------------- */
// function Profile({ user, refreshUser }) {
//   const [form, setForm] = useState({ name: "", email: "" });
//   useEffect(() => setForm({ name: user?.name || "", email: user?.email || "" }), [user]);

//   const save = async () => {
//     await http.put(`/api/users/${user.id}`, form);
//     await refreshUser();
//     alert("Profile updated");
//   };

//   return (
//     <div className="p-6 space-y-4">
//       <h2 className="text-2xl font-bold">Profile</h2>
//       <div className={cx(card, "p-6 space-y-4")}>
//         <div>
//           <label className="block text-sm opacity-80 font-medium mb-2">👤 Name</label>
//           <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//         </div>
//         <div>
//           <label className="block text-sm opacity-80 font-medium mb-2">📧 Email</label>
//           <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//         </div>
//         <button onClick={save} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold")}>
//           💾 Save Profile
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ----------------------------- Login / Register ----------------------- */
// function LoginView({ onLogin, onRegister }) {
//   const [mode, setMode] = useState('login');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [name, setName] = useState('');
//   const [role, setRole] = useState('EMPLOYEE');

//   return (
    
//     <div className="min-h-screen text-white grid place-items-center bg-[radial-gradient(1200px_600px_at_10%_-10%,rgba(99,102,241,.4),transparent),radial-gradient(1200px_600px_at_110%_10%,rgba(236,72,153,.3),transparent)]">
//       <div className={cx(card, "w-full max-w-4xl p-8 grid md:grid-cols-2 gap-8")}
//         style={{ backgroundImage: "linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.03))" }}
//       >
//         <div>
//           <h1 className="text-4xl bg-red-300 text-yellow-500">CompleteFocus</h1>
//           <p className="opacity-90 mb-6 text-lg">Sign in and take control of your day. Track tasks, set goals, and receive reports.</p>
//           <ul className="space-y-3 text-base opacity-90">
//             <li className="flex items-center gap-3">✨ <span>Track tasks with timers</span></li>
//             <li className="flex items-center gap-3">✨ <span>Set & close goals</span></li>
//             <li className="flex items-center gap-3">✨ <span>Get weekly analytics + email reports</span></li>
//           </ul>
//         </div>
//         <div>
//           {mode === 'register' && (
//             <div className="space-y-3">
//               <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//             </div>
//           )}
//           <div className="mt-3 space-y-3">
//             <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//             <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" />
//             {mode === 'register' && (
//               <div className="flex gap-3">
//                 <select value={role} onChange={e => setRole(e.target.value)} className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300">
//                   <option value="EMPLOYEE">👤 EMPLOYEE</option>
//                   <option value="TEAM_LEAD">👨‍💼 TEAM_LEAD</option>
//                 </select>
//               </div>
//             )}
//             <div className="flex gap-3 mt-4">
//               {mode === 'login' ? (
//                 <>
//                   <button onClick={() => onLogin(email, password)} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold flex-1")}>
//                      Login
//                   </button>
//                   <button onClick={() => setMode('register')} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>
//                      Register
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <button onClick={() => onRegister(name, email, role, password)} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold flex-1")}>
//                     ✨ Create account
//                   </button>
//                   <button onClick={() => setMode('login')} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>
//                     ← Back to login
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// /* --------------------------------- App -------------------------------- */
// export default function App() {
//   const [view, setView] = useState('dashboard');
//   const [user, setUser] = useState(null);
//   const [metrics, setMetrics] = useState({ goalsSet: 0, goalsCompleted: 0, tasksDone: 0, totalTimeSpent: 0 });
//   const [timeline, setTimeline] = useState([]);

//   useEffect(() => {
//     const me = localStorage.getItem('cf_user');
//     const token = localStorage.getItem('cf_token');
//     if (me) setUser(JSON.parse(me));
//     if (!token && me) {
//       // if your backend returns token inside login response, we store it there in login()
//     }
//   }, []);

//   const refreshMetrics = async () => {
//     if (!user) return;
//     try {
//       const r = await http.get(`/api/reports/weekly/${user.id}`);
//       setMetrics({ goalsSet: r.goalsSet, goalsCompleted: r.goalsCompleted, tasksDone: r.tasksDone, totalTimeSpent: r.totalTimeSpent });
//       // dummy timeline from weekly total
//       const avg = Math.round((r.totalTimeSpent || 0) / 7);
//       setTimeline([
//         { day: 'Mon', minutes: avg },
//         { day: 'Tue', minutes: avg },
//         { day: 'Wed', minutes: avg },
//         { day: 'Thu', minutes: avg },
//         { day: 'Fri', minutes: avg },
//         { day: 'Sat', minutes: avg },
//         { day: 'Sun', minutes: avg },
//       ]);
//     } catch (e) {
//       console.warn('metrics error', e);
//     }
//   };

//   useEffect(() => { if (user) refreshMetrics(); }, [user]);

//   const login = async (email, password) => {
//     try {
//       const res = await http.post('/api/auth/login', { email, password });
//       // Assuming your backend returns a user + token like { token, id, name, email, ... }
//       if (res.token) localStorage.setItem('cf_token', res.token);
//       localStorage.setItem('cf_user', JSON.stringify(res));
//       setUser(res);
//       setView('dashboard');
//       refreshMetrics();
//     } catch (e) {
//       alert('Login failed: ' + (e?.response?.data?.message || e.message));
//     }
//   };

//   const register = async (name, email, role, password) => {
//     try {
//       await http.post('/api/auth/register', { name, email, role, password });
//       alert('Registered. Please login.');
//     } catch (e) {
//       alert('Register failed: ' + (e?.response?.data?.message || e.message));
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('cf_user');
//     localStorage.removeItem('cf_token');
//     setUser(null);
//     setView('login');
//   };

//   const refreshUser = async () => {
//     if (!user) return;
//     const u = await http.get(`/api/users/${user.id}`);
//     setUser(u);
//     localStorage.setItem('cf_user', JSON.stringify(u));
//   };

//   if (!user) return <LoginView onLogin={login} onRegister={register} />;

//   return (
//     <div className="min-h-screen bg-[radial-gradient(1000px_600px_at_-20%_-10%,rgba(99,102,241,.2),transparent),radial-gradient(1000px_600px_at_120%_10%,rgba(236,72,153,.2),transparent),linear-gradient(180deg,#0b1020,#0b1224)] text-white">
//       <Topbar user={user} onLogout={logout} />
//       <div className="max-w-7xl mx-auto flex gap-4 px-4 py-6">
//         <Sidebar view={view} setView={setView} />
//         <main className="flex-1">
//           <AnimatePresence mode="wait">
//             {view === 'dashboard' && (
//               <motion.div key="dashboard" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
//                 <Dashboard metrics={metrics} timeline={timeline} />
//               </motion.div>
//             )}
//             {view === 'reports' && (
//               <motion.div key="reports" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
//                 <Reports userId={user.id} loadWeekly={async () => await http.get(`/api/reports/weekly/${user.id}`)} />
//               </motion.div>
//             )}
//             {view === 'tasks' && (
//               <motion.div key="tasks" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
//                 <Tasks user={user} refreshMetrics={refreshMetrics} />
//               </motion.div>
//             )}
//             {view === 'goals' && (
//               <motion.div key="goals" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
//                 <Goals user={user} refreshMetrics={refreshMetrics} />
//               </motion.div>
//             )}
//             {view === 'email' && (
//               <motion.div key="email" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
//                 <EmailPanel />
//               </motion.div>
//             )}
//             {view === 'profile' && (
//               <motion.div key="profile" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
//                 <Profile user={user} refreshUser={refreshUser} />
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </main>
//       </div>
//     </div>
//   );
// }
