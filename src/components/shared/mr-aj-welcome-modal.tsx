// src/components/shared/mr-aj-welcome-modal.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function MrAjWelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("bekind_welcome_seen");
    if (!hasSeen) {
      const timer = setTimeout(() => setIsOpen(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    sessionStorage.setItem("bekind_welcome_seen", "true");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-md bg-[#0f141f] border border-slate-700/80 rounded-3xl p-6 sm:p-8 text-center shadow-2xl overflow-hidden">
        {/* Subtle metallic silver glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-slate-300/10 blur-3xl pointer-events-none" />

        <div className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border-2 border-slate-600 bg-slate-800 shadow-lg">
          <Image
            src="/avatar/welcome.png"
            alt="Teacher Mustapha"
            fill
            className="object-cover"
          />
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2">
          Head Instructor
        </span>

        <h3 className="text-xl sm:text-2xl font-black text-white">
          Welcome! I&apos;m Teacher Mustapha.
        </h3>

        <p className="text-xs sm:text-sm text-slate-300 mt-2 mb-6 leading-relaxed">
          Welcome to <strong className="text-white">Be-Kind English Academy</strong>. Whether you are starting from the alphabet or building everyday spoken fluency, our 3-month foundation programme will guide you step by step.
        </p>

        <div className="flex flex-col gap-2.5">
          <Link
            href="/quiz"
            onClick={handleClose}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-slate-100 via-white to-slate-200 text-slate-950 font-extrabold text-sm shadow-md hover:brightness-110 transition active:scale-95"
          >
            Take 3-Min Placement Quiz →
          </Link>
          <button
            onClick={handleClose}
            className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            Explore Curriculum First
          </button>
        </div>
      </div>
    </div>
  );
}