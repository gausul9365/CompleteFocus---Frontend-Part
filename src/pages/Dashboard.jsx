import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cx, card } from "../utils/styles";
import StatCard from "../components/StatCard";

export default function Dashboard({ metrics, timeline }) {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Dashboard</h2>
      <p className="text-white/60 mb-6">Track your productivity and focus metrics</p>
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard title="Goals Set" value={metrics.goalsSet} />
        <StatCard title="Goals Completed" value={metrics.goalsCompleted} highlight />
        <StatCard title="Tasks Done" value={metrics.tasksDone} />
      </div>

      <div className={cx(card, "p-6")}> 
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Focus Timeline</h3>
          <span className="text-sm opacity-70 bg-white/10 px-3 py-1 rounded-full">weekly trend</span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timeline} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.1)" />
              <XAxis dataKey="day" stroke="#e2e8f0" fontSize={12} fontWeight={600}/>
              <YAxis stroke="#e2e8f0" fontSize={12} fontWeight={600}/>
              <Tooltip 
                contentStyle={{ 
                  background: "rgba(15, 23, 42, 0.95)", 
                  border: "1px solid rgba(255,255,255,0.2)", 
                  borderRadius: "12px",
                  backdropFilter: "blur(10px)"
                }} 
              />
              <Area type="monotone" dataKey="minutes" stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#g1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}