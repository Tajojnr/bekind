// src/app/admin/layout.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  DollarSign,
  Award,
  Activity,
  LogOut,
  ShieldCheck,
} from "lucide-react";

const ADMIN_NAV = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Admissions", href: "/admin/admissions", icon: Users },
  { name: "Courses", href: "/admin/courses", icon: GraduationCap },
  { name: "Finance & Sales", href: "/admin/finance", icon: DollarSign },
  { name: "Certificates", href: "/admin/certificates", icon: Award },
  { name: "Audit Logs", href: "/admin/audit-logs", icon: Activity },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Overview only matches exactly; other sections also stay highlighted on their sub-pages
  const isActive = (href: string) =>
    href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* ─── Left Admin Sidebar ─── */}
      <aside className="w-64 lg:w-72 bg-slate-950 border-r border-slate-800/80 flex-col justify-between shrink-0 hidden md:flex">
        <div>
          <div className="h-20 px-6 flex items-center gap-3 border-b border-slate-800/80">
            {/* Logo is already a circle: no box, no border, just bigger */}
            <div className="relative h-14 w-14 shrink-0">
              <Image
                src="/logo.webp"
                alt="AJ Academy"
                fill
                priority
                sizes="56px"
                className="object-contain drop-shadow-[0_4px_12px_rgba(245,158,11,0.25)]"
              />
            </div>
            <div>
              <span className="font-extrabold text-sm text-white tracking-tight block">
                AJ ACADEMY
              </span>
              <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" aria-hidden /> Admin Portal
              </span>
            </div>
          </div>

          {/* Admin Nav */}
          <nav aria-label="Admin" className="p-4 space-y-1.5">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all group ${
                    active
                      ? "bg-gradient-to-r from-amber-500/20 to-amber-500/5 text-amber-300 border border-amber-500/30 shadow-md shadow-amber-500/5"
                      : "text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${active ? "text-amber-400" : "text-slate-400 group-hover:text-amber-400"}`}
                    aria-hidden
                  />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Admin User */}
        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
            <p className="text-xs font-bold text-white">Adam Jeta (Lead Admin)</p>
            <p className="text-[10px] text-emerald-400 font-medium">Superadministrator</p>
          </div>

          <Link
            href="/login"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900/60 hover:bg-rose-950/30 border border-slate-800 hover:border-rose-500/40 text-slate-400 hover:text-rose-300 text-xs font-semibold transition-all"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden />
            <span>Switch Role / Exit Demo</span>
          </Link>
        </div>
      </aside>

      {/* ─── Main Admin Canvas ─── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-30">
          <div className="h-20 px-4 sm:px-6 flex items-center justify-between gap-3">
            {/* On phones the sidebar is hidden, so the logo moves up here */}
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 md:hidden">
                <Image
                  src="/logo.webp"
                  alt="AJ Academy"
                  fill
                  sizes="48px"
                  className="object-contain drop-shadow-[0_4px_12px_rgba(245,158,11,0.25)]"
                />
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-300">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" aria-hidden />
                Admin Demo Active
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="md:hidden px-3 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition-all"
              >
                Exit Demo
              </Link>
              <Link
                href="/"
                className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-all"
              >
                Public Site →
              </Link>
            </div>
          </div>

          {/* Phone navigation: the sidebar is hidden below md, so this keeps every section reachable */}
          <nav
            aria-label="Admin"
            className="md:hidden flex gap-2 overflow-x-auto border-t border-slate-800/80 px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
                    active
                      ? "border-amber-500/30 bg-amber-500/15 text-amber-300"
                      : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="p-4 sm:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}