// src/app/admin/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  GraduationCap,
  DollarSign,
  FileText,
  Activity,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3,
  ArrowRight,
} from "lucide-react";

type Pose = "welcome" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "aja-float",
  excited: "aja-bounce",
};

function MrAj({ pose }: { pose: Pose }) {
  const [missing, setMissing] = useState<Pose[]>([]);
  const shown: Pose = missing.includes(pose) ? "welcome" : pose;

  return (
    <div key={shown} className={`relative h-full w-full ${MOTION[shown]}`}>
      {(Object.keys(POSES) as Pose[]).map((p) => (
        <Image
          key={p}
          src={POSES[p]}
          alt={p === shown ? "Mr. AJ" : ""}
          fill
          unoptimized
          sizes="(max-width: 640px) 96px, 176px"
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

const TONES = {
  amber: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  blue: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  purple: "border-purple-500/30 bg-purple-500/10 text-purple-400",
} as const;

export default function DemoAdminDashboard() {
  const stats = {
    totalStudents: 1247,
    activeStudents: 892,
    totalCourses: 2,
    totalRevenue: 8450000,
    pendingApplications: 34,
    issuedCertificates: 156,
    avgCompletionRate: 78,
    newSignupsThisWeek: 89,
  };

  const recentApplications = [
    { id: "APP-001", name: "Fatima Ibrahim", program: "Mastering English Through Hausa", status: "pending", date: "2026-11-22", phone: "08012345678" },
    { id: "APP-002", name: "Chukwuma Okafor", program: "Complete Hausa Mastery", status: "approved", date: "2026-11-21", phone: "08098765432" },
    { id: "APP-003", name: "Amina Yusuf", program: "Mastering English Through Hausa", status: "pending", date: "2026-11-21", phone: "08055555555" },
    { id: "APP-004", name: "Emeka Nwosu", program: "Complete Hausa Mastery", status: "approved", date: "2026-11-20", phone: "08033333333" },
  ];

  const recentTransactions = [
    { id: "TXN-001", student: "Fatima Ibrahim", amount: 15000, course: "Mastering English Through Hausa", date: "2026-11-21", status: "completed" },
    { id: "TXN-002", student: "Chukwuma Okafor", amount: 15000, course: "Complete Hausa Mastery", date: "2026-11-19", status: "completed" },
    { id: "TXN-003", student: "Aisha Bello", amount: 15000, course: "Mastering English Through Hausa", date: "2026-10-02", status: "completed" },
  ];

  const recentAuditLogs = [
    { id: 1, action: "Certificate issued", user: "Admin", target: "Hauwa Sani", timestamp: "14:30 WAT", status: "success" },
    { id: 2, action: "Application approved", user: "Admin", target: "Chukwuma Okafor", timestamp: "09:15 WAT", status: "success" },
    { id: 3, action: "Payment verified", user: "System", target: "Fatima Ibrahim", timestamp: "Yesterday", status: "success" },
    { id: 4, action: "Login attempt", user: "admin@ajacademy.com", target: "Admin Panel", timestamp: "Yesterday", status: "success" },
  ];

  const quickActions = [
    { title: "Review Applications", value: String(stats.pendingApplications), href: "/admin/admissions", icon: Users, tone: "amber" as const },
    { title: "Manage Courses", value: String(stats.totalCourses), href: "/admin/courses", icon: GraduationCap, tone: "emerald" as const },
    { title: "View Finance", value: `₦${(stats.totalRevenue / 1000000).toFixed(1)}M`, href: "/admin/finance", icon: DollarSign, tone: "blue" as const },
    { title: "Audit Logs", value: "24 new", href: "/admin/audit-logs", icon: Activity, tone: "purple" as const },
  ];

  const [pose, setPose] = useState<Pose>("excited");
  useEffect(() => {
    const t = setTimeout(() => setPose("welcome"), 2000);
    return () => clearTimeout(t);
  }, []);

  const th = "px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-400";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      <style>{`
        @keyframes aja-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes aja-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-16px) scale(1.05)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-8px) scale(1.02)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
        @keyframes aja-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes aja-pop{0%{opacity:0;transform:scale(.94) translateY(6px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .aja-float{animation:aja-float 3.2s ease-in-out infinite}
        .aja-bounce{animation:aja-bounce 1s ease-out both}
        .aja-glow{animation:aja-glow 3.2s ease-in-out infinite}
        .aja-pop{animation:aja-pop .45s ease-out .2s both}
        @media (prefers-reduced-motion: reduce){.aja-float,.aja-bounce,.aja-glow,.aja-pop{animation:none}}
      `}</style>

      {/* Admin Mobile-Optimized Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="relative h-10 w-10 sm:h-14 sm:w-14 shrink-0 rounded-full overflow-hidden">
              <Image
                src="/logo.webp"
                alt="AJ Academy Logo"
                fill
                priority
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="truncate">
              <h1 className="text-sm sm:text-lg font-extrabold text-white truncate">Admin Dashboard</h1>
              <p className="text-[10px] sm:text-[11px] font-medium text-amber-400 truncate">AJ Academy Portal</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <AlertCircle className="h-3.5 w-3.5 text-amber-400" aria-hidden />
              Demo Mode
            </span>
            <Link
              href="/"
              className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
            >
              Home
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-3.5 py-6 sm:px-6 sm:py-8 lg:px-8 space-y-6">
        {/* Welcome Banner: Responsive Avatar + Speech Bubble */}
        <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 px-4 pt-4 sm:px-8 sm:pt-6 shadow-2xl shadow-amber-500/10">
          <div className="pointer-events-none absolute -left-10 bottom-0 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative flex items-end gap-2.5 sm:gap-6">
            <div className="relative -mb-1 h-32 w-24 sm:h-52 sm:w-44 shrink-0">
              <div
                aria-hidden
                className="aja-glow pointer-events-none absolute bottom-2 left-1/2 h-20 w-20 sm:h-28 sm:w-28 -translate-x-1/2 rounded-full bg-amber-500/30 blur-2xl sm:blur-3xl"
              />
              <MrAj pose={pose} />
            </div>

            <div className="min-w-0 flex-1 pb-4 sm:pb-6">
              <div className="aja-pop relative rounded-2xl sm:rounded-3xl rounded-bl-sm sm:rounded-bl-md bg-amber-50 p-3 sm:p-5 text-slate-900 shadow-xl shadow-amber-500/10">
                <span
                  aria-hidden
                  className="absolute -left-1.5 bottom-4 sm:-left-[7px] sm:bottom-6 h-3.5 w-3.5 sm:h-4 sm:w-4 rotate-45 rounded-sm bg-amber-50"
                />
                <h2 className="text-sm font-extrabold sm:text-2xl leading-tight">Sannu, Admin! Barka da zuwa.</h2>
                <p className="mt-1 text-[11px] sm:text-sm font-semibold leading-snug sm:leading-relaxed text-slate-700">
                  {stats.newSignupsThisWeek} sababbin dalibai sun shigo. Masu neman shiga {stats.pendingApplications} na jiran amincewa.
                </p>
              </div>

              <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 sm:px-4 sm:py-2 text-[11px] sm:text-sm font-semibold text-emerald-300">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
                  +12% Growth
                </span>
                <Link
                  href="/admin/admissions"
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-amber-400 px-3.5 py-1 sm:px-5 sm:py-2 text-xs sm:text-sm font-bold text-slate-950 shadow-md shadow-amber-500/20 transition hover:bg-amber-300"
                >
                  <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
                  Review ({stats.pendingApplications})
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid: 2 Columns on Phone, 4 on Desktop */}
        <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 sm:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-400">Total Students</p>
                <p className="mt-1 text-lg sm:text-2xl font-extrabold text-white">{stats.totalStudents.toLocaleString()}</p>
              </div>
              <div className={`flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border ${TONES.amber}`}>
                <Users className="h-4 w-4 sm:h-6 sm:w-6" aria-hidden />
              </div>
            </div>
            <p className="mt-2 text-[10px] sm:text-xs text-emerald-400">{stats.activeStudents} active</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 sm:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-400">Total Revenue</p>
                <p className="mt-1 text-lg sm:text-2xl font-extrabold text-white">₦{(stats.totalRevenue / 1000000).toFixed(1)}M</p>
              </div>
              <div className={`flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border ${TONES.emerald}`}>
                <DollarSign className="h-4 w-4 sm:h-6 sm:w-6" aria-hidden />
              </div>
            </div>
            <p className="mt-2 text-[10px] sm:text-xs text-emerald-400">+₦1.2M month</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 sm:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-400">Certificates</p>
                <p className="mt-1 text-lg sm:text-2xl font-extrabold text-white">{stats.issuedCertificates}</p>
              </div>
              <div className={`flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border ${TONES.blue}`}>
                <FileText className="h-4 w-4 sm:h-6 sm:w-6" aria-hidden />
              </div>
            </div>
            <p className="mt-2 text-[10px] sm:text-xs text-slate-400">+9 this month</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 sm:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-400">Avg. Completion</p>
                <p className="mt-1 text-lg sm:text-2xl font-extrabold text-white">{stats.avgCompletionRate}%</p>
              </div>
              <div className={`flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border ${TONES.purple}`}>
                <BarChart3 className="h-4 w-4 sm:h-6 sm:w-6" aria-hidden />
              </div>
            </div>
            <p className="mt-2 text-[10px] sm:text-xs text-emerald-400">High engagement</p>
          </div>
        </section>

        {/* Quick Actions Grid: 2 Columns on Phone, 4 on Desktop */}
        <section>
          <h3 className="mb-3 text-base sm:text-xl font-extrabold text-white">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="group rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 sm:p-5 transition hover:border-amber-500/40"
                >
                  <div className="mb-2 sm:mb-3 flex items-center justify-between">
                    <div className={`flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-xl border ${TONES[action.tone]}`}>
                      <Icon className="h-4 w-4 sm:h-6 sm:w-6" aria-hidden />
                    </div>
                    <span className="text-base sm:text-2xl font-extrabold text-white">{action.value}</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white transition-colors group-hover:text-amber-300">
                    {action.title}
                  </h4>
                  <p className="mt-0.5 text-[10px] sm:text-xs text-slate-400">Manage →</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Main Content Area: Split 2 Col / 1 Col */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Recent Applications */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-xl font-extrabold text-white">Recent Applications</h3>
                <Link href="/admin/admissions" className="text-xs font-semibold text-amber-400 hover:text-amber-300">
                  View all →
                </Link>
              </div>

              {/* Mobile Phone Cards (md:hidden) */}
              <div className="space-y-2.5 md:hidden">
                {recentApplications.map((app) => (
                  <div key={app.id} className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/90 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-white">{app.name}</p>
                        <p className="text-xs text-slate-400">{app.phone}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          app.status === "approved"
                            ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                        }`}
                      >
                        {app.status === "approved" ? "Approved" : "Pending"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/80">
                      <span className="text-slate-400 truncate max-w-[200px]">{app.program}</span>
                      <Link href="/admin/admissions" className="text-amber-400 font-semibold shrink-0 ml-2">
                        Review →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table (hidden md:block) */}
              <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
                <table className="w-full text-sm">
                  <thead className="border-b border-slate-800 bg-slate-950">
                    <tr>
                      <th className={th}>Applicant</th>
                      <th className={th}>Program</th>
                      <th className={th}>Date</th>
                      <th className={th}>Status</th>
                      <th className={th}>Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {recentApplications.map((app) => (
                      <tr key={app.id} className="transition-colors hover:bg-slate-900/50">
                        <td className="px-4 py-3">
                          <p className="font-medium text-white">{app.name}</p>
                          <p className="text-xs text-slate-400">{app.phone}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-300">{app.program}</td>
                        <td className="px-4 py-3 text-slate-400">{app.date}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                              app.status === "approved"
                                ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                : "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                            }`}
                          >
                            {app.status === "approved" ? (
                              <>
                                <CheckCircle className="h-3 w-3" aria-hidden /> Approved
                              </>
                            ) : (
                              <>
                                <Clock className="h-3 w-3" aria-hidden /> Pending
                              </>
                            )}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            href="/admin/admissions"
                            className="text-xs font-semibold text-amber-400 hover:text-amber-300"
                          >
                            Review
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Recent Transactions */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-xl font-extrabold text-white">Recent Transactions</h3>
                <Link href="/admin/finance" className="text-xs font-semibold text-amber-400 hover:text-amber-300">
                  View all →
                </Link>
              </div>

              {/* Mobile Phone Cards (md:hidden) */}
              <div className="space-y-2.5 md:hidden">
                {recentTransactions.map((txn) => (
                  <div key={txn.id} className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/90 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-white">{txn.student}</p>
                      <p className="text-xs text-slate-400">{txn.course}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{txn.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-emerald-400">₦{txn.amount.toLocaleString()}</p>
                      <span className="text-[10px] text-emerald-300 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        Paid
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table (hidden md:block) */}
              <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
                <table className="w-full text-sm">
                  <thead className="border-b border-slate-800 bg-slate-950">
                    <tr>
                      <th className={th}>Student</th>
                      <th className={th}>Course</th>
                      <th className={th}>Amount</th>
                      <th className={th}>Date</th>
                      <th className={th}>Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {recentTransactions.map((txn) => (
                      <tr key={txn.id} className="transition-colors hover:bg-slate-900/50">
                        <td className="px-4 py-3 font-medium text-white">{txn.student}</td>
                        <td className="px-4 py-3 text-slate-300">{txn.course}</td>
                        <td className="px-4 py-3 font-bold text-emerald-400">₦{txn.amount.toLocaleString()}</td>
                        <td className="px-4 py-3 text-slate-400">{txn.date}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                            <CheckCircle className="h-3 w-3" aria-hidden /> Completed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Column: Audit Logs & System Status */}
          <div className="space-y-6">
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-base sm:text-xl font-extrabold text-white">Audit Logs</h3>
                <Link href="/admin/audit-logs" className="text-xs font-semibold text-amber-400 hover:text-amber-300">
                  View all →
                </Link>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-3 sm:p-4">
                {recentAuditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950 p-2.5 sm:p-3"
                  >
                    <div className={`flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border ${TONES.emerald}`}>
                      <Activity className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate">{log.action}</p>
                      <p className="mt-0.5 truncate text-[10px] text-slate-400">
                        {log.user} → {log.target}
                      </p>
                      <p className="mt-0.5 text-[9px] text-slate-500">{log.timestamp}</p>
                    </div>
                    <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300 shrink-0">
                      Success
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* System Status */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5">
              <h4 className="mb-3 text-sm sm:text-base font-extrabold text-white">System Status</h4>
              <div className="space-y-2.5">
                {[
                  { label: "API Services", state: "Operational" },
                  { label: "Payment Gateway", state: "Connected" },
                  { label: "AI Teacher Service", state: "Online" },
                  { label: "Database Engine", state: "Healthy" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between text-xs">
                    <span className="text-slate-300">{s.label}</span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      <CheckCircle className="h-3 w-3" aria-hidden /> {s.state}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}