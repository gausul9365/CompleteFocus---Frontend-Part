import React, { useState, useEffect, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { cx, card } from "../utils/styles";
import StatCard from "../components/StatCard";

export default function Reports({ userId, loadWeekly }) {
  const [week, setWeek] = useState(null);
  const [daily, setDaily] = useState([]);

  useEffect(() => {
    if (!userId) return;
    loadWeekly().then((w) => setWeek(w));
  }, [userId, loadWeekly]);

  const chartData = useMemo(() => {
    if (!week) return [];
    const days = [
      { day: "Mon", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
      { day: "Tue", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
      { day: "Wed", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
      { day: "Thu", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
      { day: "Fri", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
      { day: "Sat", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
      { day: "Sun", minutes: Math.round((week.totalTimeSpent || 0) / 7) },
    ];
    return days;
  }, [week]);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Reports</h2>
      <p className="text-white/60 mb-6">Analytics and insights from your work</p>

      <div className="grid md:grid-cols-3 gap-4">
        <StatCard title="Goals Set" value={week?.goalsSet} />
        <StatCard title="Goals Completed" value={week?.goalsCompleted} highlight />
        <StatCard title="Tasks Done" value={week?.tasksDone} />
      </div>

      <div className={cx(card, "p-6")}> 
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Weekly Time Spent</h3>
          <span className="text-sm opacity-70 bg-white/10 px-3 py-1 rounded-full">auto-generated</span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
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
              <Legend />
              <Bar dataKey="minutes" name="Focus Minutes" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}