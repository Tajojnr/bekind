"use client";

import React, { useState } from "react";
import { User, Phone, Mail, Globe, Save, Check } from "lucide-react";

export default function StudentSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Account & Profile Settings</h1>
        <p className="text-sm text-slate-400 mt-1">Saita bayananka, lambar WhatsApp, da yaren da kake so.</p>
      </div>

      <form onSubmit={handleSave} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Full Name</label>
            <input
              type="text"
              defaultValue="Aisha Bello"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Matriculation ID (Locked)</label>
            <input
              type="text"
              disabled
              defaultValue="AJ-2025-048"
              className="w-full bg-slate-950/50 border border-slate-800 text-slate-500 rounded-xl px-4 py-2.5 text-sm cursor-not-allowed"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">WhatsApp Number</label>
            <input
              type="text"
              defaultValue="+234 802 345 6789"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Email Address</label>
            <input
              type="email"
              defaultValue="aisha.bello@example.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-6 py-2.5 rounded-xl transition text-sm"
        >
          {saved ? <Check className="w-4 h-4 text-emerald-950" /> : <Save className="w-4 h-4" />}
          {saved ? "Changes Saved!" : "Save Profile"}
        </button>
      </form>
    </div>
  );
}