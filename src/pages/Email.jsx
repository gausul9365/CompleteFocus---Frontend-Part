import React, { useState } from "react";
import { cx, card, btn } from "../utils/styles";
import { API_URL } from "../utils/api";

export default function Email() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("Your Daily Report");
  const [body, setBody] = useState("");
  const [template, setTemplate] = useState("daily-report");

  const sendPlain = async () => {
    const params = new URLSearchParams({ to, subject, body });
    const res = await fetch(`${API_URL}/api/email/send?${params.toString()}`, { method: 'POST' });
    const text = await res.text(); 
    alert(text);
  };

  const sendHtml = async () => {
    const params = new URLSearchParams({ to, template });
    const res = await fetch(`${API_URL}/api/email/send-html?${params.toString()}`, { method: 'POST' });
    const text = await res.text(); 
    alert(text);
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-3xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">Email</h2>
      <p className="text-white/60 mb-6">Send reports and notifications</p>
      
      <div className={cx(card, "p-6 space-y-4")}> 
        <input 
          placeholder="to@example.com" 
          value={to} 
          onChange={e => setTo(e.target.value)} 
          className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" 
        />
        <input 
          placeholder="Subject (plain only)" 
          value={subject} 
          onChange={e => setSubject(e.target.value)} 
          className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300" 
        />
        <textarea 
          placeholder="Body (plain only)" 
          value={body} 
          onChange={e => setBody(e.target.value)} 
          className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300 resize-none" 
          rows="4" 
        />

        <div className="flex items-center gap-4">
          <select 
            value={template} 
            onChange={e => setTemplate(e.target.value)} 
            className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300"
          >
            <option value="daily-report">📅 Daily Report</option>
            <option value="weekly-report">📊 Weekly Report</option>
          </select>
          <button onClick={sendHtml} className={cx(btn, "bg-gradient-to-r from-fuchsia-500 to-fuchsia-600 hover:from-fuchsia-400 hover:to-fuchsia-500 text-white font-semibold")}>
            📧 Send HTML
          </button>
          <div className="opacity-60 text-sm">or</div>
          <button onClick={sendPlain} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>
            📤 Send Plain
          </button>
        </div>
      </div>
    </div>
)}