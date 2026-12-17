"use client";

import React, { useState } from "react";
import { Save, Check } from "lucide-react";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Institute & AI Configuration</h1>
        <p className="text-sm text-slate-400">Saitunan makaranta da manhajar Mr. AJ AI.</p>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-5">
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Standard Tuition Fee (Level 1)</label>
          <input
            type="text"
            defaultValue="₦15,000"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Institute WhatsApp Support Line</label>
          <input
            type="text"
            defaultValue="+234 903 510 5110"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">AI Teacher Personality Mode</label>
          <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400">
            <option>Encouraging Hausa-English Bilingual Mentor</option>
            <option>Strict English Only Grammar Coach</option>
          </select>
        </div>

        <button
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
          }}
          className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-6 py-2.5 rounded-xl transition text-sm"
        >
          {saved ? <Check className="w-4 h-4 text-emerald-950" /> : <Save className="w-4 h-4" />}
          {saved ? "Settings Saved!" : "Save Settings"}
        </button>
      </div>
    </div>
  );
}