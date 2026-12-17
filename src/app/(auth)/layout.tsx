import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-950">
      {/* Background ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        {children}
      </main>

      {/* Clean Mr. AJ Academy Footer */}
      <footer className="relative z-10 py-6 border-t border-slate-900/80 bg-slate-950/80 backdrop-blur-md text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="relative w-5 h-5 rounded-full overflow-hidden border border-amber-400/40">
              <Image src="/logo.webp" alt="AJ Academy" fill className="object-cover" />
            </div>
            <span className="font-semibold text-slate-400">
              Ahmad Jamilu (Mr. AJ) English Academy
            </span>
          </div>
          <p className="text-slate-500">
            © {new Date().getFullYear()} Mr. AJ Academy • Kano, Nigeria. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}