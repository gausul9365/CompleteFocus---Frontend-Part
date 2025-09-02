import React, { useState, useEffect } from "react";
import { cx, card, btn } from "../utils/styles";
import { http } from "../utils/api";

export default function Profile({ user, refreshUser }) {
  const [form, setForm] = useState({ name: "", email: "" });
  
  useEffect(() => {
    setForm({ name: user?.name || "", email: user?.email || "" });
  }, [user]);

  const save = async () => {
    await http.put(`/api/users/${user.id}`, form);
    await refreshUser();
    alert("Profile updated");
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Profile</h2>
      <p className="text-white/60 mb-6">Manage your account information</p>
      
      <div className={cx(card, "p-6 space-y-4")}>
        <div>
          <label className="block text-sm opacity-80 font-medium mb-2">👤 Name</label>
          <input 
            value={form.name} 
            onChange={(e) => setForm({ ...form, name: e.target.value })} 
            className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" 
          />
        </div>
        <div>
          <label className="block text-sm opacity-80 font-medium mb-2">📧 Email</label>
          <input 
            value={form.email} 
            onChange={(e) => setForm({ ...form, email: e.target.value })} 
            className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" 
          />
        </div>
        <button onClick={save} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold")}>
          💾 Save Profile
        </button>
      </div>
    </div>
  );
}