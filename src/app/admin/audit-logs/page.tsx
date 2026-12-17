// src/app/admin/audit-logs/page.tsx  (use your existing path)
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Terminal, Search, RefreshCw } from "lucide-react";

type Pose = "welcome" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajg-float",
  excited: "ajg-bounce",
};

/** Mr. AJ with no frame. Poses cross-fade, and a missing file falls back to the welcome pose. */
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
          sizes="(max-width: 640px) 112px, 144px"
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

type Log = { id: number; time: string; actor: string; action: string; ip: string; type: string };

const INITIAL_LOGS: Log[] = [
  { id: 1, time: "14:12:05 WAT", actor: "Admin (Adam Jeta)", action: "Approved applicant APP-01 (Ibrahim Sani)", ip: "102.89.23.11", type: "ADMISSION" },
  { id: 2, time: "13:40:22 WAT", actor: "System Engine", action: "Generated Certificate AJ-CERT-2026-0982 with QR Hash", ip: "127.0.0.1", type: "CERTIFICATE" },
  { id: 3, time: "12:05:19 WAT", actor: "Finance Bot", action: "Moniepoint Webhook: Verified ₦15,000 transfer", ip: "196.200.4.15", type: "FINANCE" },
  { id: 4, time: "09:15:00 WAT", actor: "Admin (Adam Jeta)", action: "Updated Cohort 12 Live Clinic Timetable", ip: "102.89.23.11", type: "CONFIG" },
];

// Fresh events the refresh button cycles through, so the demo shows a live stream
const INCOMING: Omit<Log, "id" | "time">[] = [
  { actor: "Finance Bot", action: "Moniepoint Webhook: Verified ₦15,000 transfer", ip: "196.200.4.15", type: "FINANCE" },
  { actor: "System Engine", action: "Student Aisha Bello completed Lesson 4", ip: "127.0.0.1", type: "LEARNING" },
  { actor: "Admin (Adam Jeta)", action: "Approved applicant APP-03 (Kabiru Usman)", ip: "102.89.23.11", type: "ADMISSION" },
];

const nowWat = () =>
  new Date().toLocaleTimeString("en-GB", { hour12: false, timeZone: "Africa/Lagos" }) + " WAT";

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<Log[]>(INITIAL_LOGS);
  const [filter, setFilter] = useState("");
  const [latestId, setLatestId] = useState<number | null>(null);
  const nextIncoming = useRef(0);
  const nextId = useRef(INITIAL_LOGS.length + 1);

  // Mr. AJ celebrates for 2 seconds on arrival and when a new event arrives
  const [pose, setPose] = useState<Pose>("excited");
  const calmTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const celebrate = () => {
    clearTimeout(calmTimer.current);
    setPose("excited");
    calmTimer.current = setTimeout(() => setPose("welcome"), 2000);
  };

  useEffect(() => {
    celebrate();
    return () => clearTimeout(calmTimer.current);
  }, []);

  const refresh = () => {
    const template = INCOMING[nextIncoming.current % INCOMING.length];
    nextIncoming.current += 1;
    const entry: Log = { ...template, id: nextId.current++, time: nowWat() };
    setLogs((prev) => [entry, ...prev]);
    setLatestId(entry.id);
    celebrate();
  };

  const q = filter.trim().toLowerCase();
  const filteredLogs = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(q) ||
      l.type.toLowerCase().includes(q) ||
      l.actor.toLowerCase().includes(q)
  );

  const latest = latestId ? logs.find((l) => l.id === latestId) : null;

  const bubbleTitle = latest
    ? "Sabon abu ya shigo! New event recorded."
    : "Komai lafiya. Everything looks healthy.";
  const bubbleBody = latest
    ? `${latest.type}: ${latest.action}`
    : `${logs.length} events logged today, with no failed logins and no suspicious activity.`;

  return (
    <div className="space-y-6">
      <style>{`
        @keyframes ajg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes ajg-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-18px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-9px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
        @keyframes ajg-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajg-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes ajg-flash{0%{background-color:rgba(251,191,36,.25)}100%{background-color:transparent}}
        .ajg-float{animation:ajg-float 3.2s ease-in-out infinite}
        .ajg-bounce{animation:ajg-bounce 1s ease-out both}
        .ajg-glow{animation:ajg-glow 3.2s ease-in-out infinite}
        .ajg-pop{animation:ajg-pop .4s ease-out both}
        .ajg-flash{animation:ajg-flash 2s ease-out both}
        @media (prefers-reduced-motion: reduce){.ajg-float,.ajg-bounce,.ajg-glow,.ajg-pop,.ajg-flash{animation:none}}
      `}</style>

      <div>
        <h1 className="text-2xl font-bold text-white">System Audit & Security Logs</h1>
        <p className="text-sm text-slate-400">Rikodin dukkan ayyukan da aka gudanar a manhajar.</p>
      </div>

      {/* Mr. AJ reports on the stream */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 to-slate-950 px-5 pt-5 shadow-2xl shadow-amber-500/10 sm:px-8 sm:pt-6">
        <div className="pointer-events-none absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative flex items-end gap-3 sm:gap-6">
          <div className="relative -mb-1 h-36 w-28 shrink-0 sm:h-44 sm:w-36">
            <div
              aria-hidden
              className="ajg-glow pointer-events-none absolute bottom-3 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
            />
            <MrAj pose={pose} />
          </div>

          <div className="min-w-0 flex-1 pb-5 sm:pb-6" aria-live="polite">
            <div
              key={bubbleTitle + (latestId ?? "")}
              className="ajg-pop relative rounded-3xl rounded-bl-md bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:p-5"
            >
              <span
                aria-hidden
                className="absolute -left-[7px] bottom-6 h-4 w-4 rotate-45 rounded-sm bg-amber-50"
              />
              <p className="text-base font-extrabold sm:text-lg">{bubbleTitle}</p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm">{bubbleBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter + refresh */}
      <div className="flex items-center gap-3 md:justify-end">
        <div className="relative flex-1 md:w-72 md:flex-none">
          <label htmlFor="audit-filter" className="sr-only">
            Filter logs
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden
          />
          <input
            id="audit-filter"
            type="search"
            placeholder="Filter logs..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-9 pr-4 text-base text-white focus:border-amber-400 focus:outline-none md:text-xs"
          />
        </div>
        <button
          type="button"
          onClick={refresh}
          aria-label="Refresh logs"
          className="rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:text-white"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
        </button>
      </div>

      {/* Log stream */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 p-4 text-slate-400">
          <span className="flex items-center gap-2 font-bold text-emerald-400">
            <Terminal className="h-4 w-4" aria-hidden />
            Active Audit Stream (Demo)
          </span>
          <span>Showing {filteredLogs.length} events</span>
        </div>

        <div className="divide-y divide-slate-800/80">
          {filteredLogs.length === 0 && (
            <p className="p-8 text-center text-slate-500">Babu wani abu. No events match your filter.</p>
          )}
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className={`flex flex-col justify-between gap-2 p-4 transition hover:bg-slate-800/40 md:flex-row md:items-center ${
                log.id === latestId ? "ajg-flash" : ""
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="text-slate-500">[{log.time}]</span>
                <span className="rounded border border-amber-400/20 bg-amber-400/10 px-2 py-0.5 font-bold text-amber-300">
                  {log.type}
                </span>
                <span className="break-words text-slate-200">{log.action}</span>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                <span>
                  By: <strong className="text-slate-400">{log.actor}</strong>
                </span>
                <span>IP: {log.ip}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}