// src/app/(dashboard)/layout.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Video,
  Bot,
  Award,
  CreditCard,
  LogOut,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  { name: "Dashboard Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Academic Courses", href: "/dashboard/courses", icon: BookOpen },
  { name: "Live Virtual Classroom", href: "/dashboard/live", icon: Video },
  { name: "Mr. AJ AI Teacher", href: "/dashboard/ai-teacher", icon: Bot, badge: "AI" },
  { name: "My Certificates", href: "/dashboard/certificates", icon: Award },
  { name: "Billing & Invoices", href: "/dashboard/billing", icon: CreditCard },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* ─── Left Sidebar ─── */}
      <aside className="w-64 lg:w-72 bg-slate-950 border-r border-slate-800/80 flex flex-col justify-between shrink-0 hidden md:flex">
        
        {/* Brand Header */}
        <div>
          <div className="h-20 px-6 flex items-center gap-3 border-b border-slate-800/80">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-amber-400/40 bg-slate-900 p-1 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/10">
              <Image
                src="/logo.webp"
                alt="AJ Academy"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <span className="font-extrabold text-sm text-white tracking-tight block">
                AJ ACADEMY
              </span>
              <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider block">
                Student Portal
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all group ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500/20 to-amber-500/5 text-amber-300 border border-amber-500/30 shadow-md shadow-amber-500/5"
                      : "text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-colors ${isActive ? "text-amber-400" : "text-slate-400 group-hover:text-amber-400"}`} />
                    <span>{item.name}</span>
                  </div>

                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-amber-500 text-slate-950">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Student Profile Card */}
        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-amber-400/40 bg-slate-800 shrink-0">
              <Image
                src="/avatar/welcome.png"
                alt="Aisha Bello"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate">Aisha Bello</p>
              <p className="text-[10px] text-amber-400 font-medium truncate">Matric: AJ-2025-048</p>
            </div>
          </div>

          <Link
            href="/login"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900/60 hover:bg-rose-950/30 border border-slate-800 hover:border-rose-500/40 text-slate-400 hover:text-rose-300 text-xs font-semibold transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Switch Role / Exit Demo</span>
          </Link>
        </div>

      </aside>

      {/* ─── Main Content Canvas ─── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Floating App Bar */}
        <header className="h-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Demo Mode Active
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/quiz"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Level Quiz</span>
            </Link>

            <Link
              href="/"
              className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-all"
            >
              Public Site →
            </Link>
          </div>
        </header>

        {/* Dynamic Page Views */}
        <main className="p-6 sm:p-8 flex-1">
          {children}
        </main>
      </div>

    </div>
  );
}