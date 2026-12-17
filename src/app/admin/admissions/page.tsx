// src/app/admin/admissions/page.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle2, MessageCircle, Search, MapPin, Phone } from "lucide-react";

type Pose = "welcome" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajad-float",
  excited: "ajad-bounce",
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
          sizes="(max-width: 640px) 96px, 144px"
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

type Status = "Pending" | "Approved";

const APPLICANTS: {
  id: string;
  name: string;
  phone: string;
  state: string;
  track: string;
  fee: string;
  status: Status;
}[] = [
  { id: "APP-01", name: "Ibrahim Sani", phone: "08031234567", state: "Kano", track: "Level 1: Spoken English", fee: "₦15,000 Paid", status: "Pending" },
  { id: "APP-02", name: "Fatima Aliyu", phone: "08098765432", state: "Kaduna", track: "Grammar Masterclass", fee: "₦15,000 Paid", status: "Approved" },
  { id: "APP-03", name: "Kabiru Usman", phone: "08123456789", state: "Katsina", track: "Business English", fee: "₦20,000 Paid", status: "Pending" },
  { id: "APP-04", name: "Zainab Haruna", phone: "07011223344", state: "Abuja", track: "Level 1: Spoken English", fee: "₦15,000 Paid", status: "Approved" },
];

type Filter = "All" | Status;

export default function AdminAdmissionsPage() {
  const [list, setList] = useState(APPLICANTS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [lastApproved, setLastApproved] = useState<string | null>(null);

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

  const approve = (id: string) => {
    const person = list.find((a) => a.id === id);
    setList((prev) => prev.map((a) => (a.id === id ? { ...a, status: "Approved" } : a)));
    setLastApproved(person?.name ?? null);
    celebrate();
  };

  const pendingCount = list.filter((a) => a.status === "Pending").length;
  const approvedCount = list.length - pendingCount;

  const q = search.trim().toLowerCase();
  const filtered = list.filter(
    (a) =>
      (filter === "All" || a.status === filter) &&
      (a.name.toLowerCase().includes(q) || a.phone.includes(q))
  );

  const bubbleTitle = lastApproved
    ? `Mabruk! An shigar da ${lastApproved}.`
    : pendingCount > 0
    ? `Masu neman shiga ${pendingCount} na jira.`
    : "Duk an gama! Babu mai jira.";

  const bubbleBody = lastApproved
    ? `${lastApproved} ya zama dalibi a Cohort 12. Yanzu yana iya shiga dashboard.`
    : pendingCount > 0
    ? `Akwai dalibai ${pendingCount} da suka biya kudin makaranta kuma suke jiran amincewarka.`
    : "Babu wani mai neman shiga da ke jiran amincewa a yanzu.";

  const FILTERS: { key: Filter; label: string; count: number }[] = [
    { key: "All", label: "All", count: list.length },
    { key: "Pending", label: "Pending", count: pendingCount },
    { key: "Approved", label: "Approved", count: approvedCount },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <style>{`
        @keyframes ajad-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes ajad-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-16px) scale(1.05)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-8px) scale(1.02)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
        @keyframes ajad-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajad-pop{0%{opacity:0;transform:scale(.94) translateY(6px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajad-float{animation:ajad-float 3.2s ease-in-out infinite}
        .ajad-bounce{animation:ajad-bounce 1s ease-out both}
        .ajad-glow{animation:ajad-glow 3.2s ease-in-out infinite}
        .ajad-pop{animation:ajad-pop .4s ease-out both}
        @media (prefers-reduced-motion: reduce){.ajad-float,.ajad-bounce,.ajad-glow,.ajad-pop{animation:none}}
      `}</style>

      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white">Student Admissions & Enrollment</h1>
        <p className="text-xs sm:text-sm text-slate-400">Duba da amincewa da sababbin daliban da suka nemi shiga.</p>
      </div>

      {/* Mr. AJ Responsive Banner */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 to-slate-950 px-4 pt-4 sm:px-8 sm:pt-6 shadow-2xl shadow-amber-500/10">
        <div className="pointer-events-none absolute -left-10 bottom-0 h-44 w-44 sm:h-56 sm:w-56 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative flex items-end gap-2.5 sm:gap-6">
          <div className="relative -mb-1 h-28 w-20 sm:h-44 sm:w-36 shrink-0">
            <div
              aria-hidden
              className="ajad-glow pointer-events-none absolute bottom-2 left-1/2 h-16 w-16 sm:h-24 sm:w-24 -translate-x-1/2 rounded-full bg-amber-500/30 blur-2xl sm:blur-3xl"
            />
            <MrAj pose={pose} />
          </div>

          <div className="min-w-0 flex-1 pb-4 sm:pb-6" aria-live="polite">
            <div
              key={bubbleTitle}
              className="ajad-pop relative rounded-2xl sm:rounded-3xl rounded-bl-sm sm:rounded-bl-md bg-amber-50 p-3 sm:p-5 text-slate-900 shadow-xl shadow-amber-500/10"
            >
              <span
                aria-hidden
                className="absolute -left-1.5 bottom-4 sm:-left-[7px] sm:bottom-6 h-3.5 w-3.5 sm:h-4 sm:w-4 rotate-45 rounded-sm bg-amber-50"
              />
              <p className="text-xs sm:text-lg font-extrabold leading-tight">{bubbleTitle}</p>
              <p className="mt-1 text-[11px] sm:text-sm font-semibold leading-snug sm:leading-relaxed text-slate-700">{bubbleBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Swipeable filter pills on phone */}
        <div role="group" aria-label="Filter by status" className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition shrink-0 ${
                filter === f.key
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                  : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
              }`}
            >
              {f.label} <span className="ml-1 text-[11px] text-slate-500 font-normal">({f.count})</span>
            </button>
          ))}
        </div>

        <div className="relative">
          <label htmlFor="admissions-search" className="sr-only">
            Search by name or phone
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden
          />
          <input
            id="admissions-search"
            type="search"
            placeholder="Search name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-9 pr-4 text-xs sm:text-sm text-white focus:border-amber-400 focus:outline-none sm:w-64"
          />
        </div>
      </div>

      {/* Mobile Card View (md:hidden) */}
      <div className="space-y-3 md:hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-slate-500 rounded-2xl border border-slate-800 bg-slate-900/40 text-xs">
            Babu wanda aka samu. No applicants match your search.
          </div>
        ) : (
          filtered.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white">{item.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {item.phone}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-amber-400" /> {item.state}</span>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold shrink-0 ${
                    item.status === "Approved"
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                      : "border-amber-500/20 bg-amber-500/10 text-amber-400"
                  }`}
                >
                  {item.status === "Approved" && <CheckCircle2 className="h-3 w-3" aria-hidden />}
                  {item.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs py-2 border-y border-slate-800/80">
                <span className="text-slate-300 font-medium">{item.track}</span>
                <span className="font-bold text-emerald-400 shrink-0 ml-2">{item.fee}</span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {item.status === "Pending" && (
                  <button
                    type="button"
                    onClick={() => approve(item.id)}
                    className="flex-1 rounded-xl bg-emerald-500 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                  >
                    Approve & Enroll
                  </button>
                )}
                <a
                  href={`https://wa.me/234${item.phone.replace(/^0/, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 py-2 text-xs text-slate-200 transition hover:bg-slate-700 ${
                    item.status === "Pending" ? "px-4" : "w-full"
                  }`}
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
                  WhatsApp
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Table View (hidden md:block) */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
            <tr>
              <th className="p-4">Applicant</th>
              <th className="p-4">Course Track</th>
              <th className="p-4">State</th>
              <th className="p-4">Tuition Status</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-500">
                  Babu wanda aka samu. No applicants match your search.
                </td>
              </tr>
            )}
            {filtered.map((item) => (
              <tr key={item.id} className="transition hover:bg-slate-800/40">
                <td className="p-4">
                  <p className="font-bold text-white">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.phone}</p>
                </td>
                <td className="p-4 text-slate-300">{item.track}</td>
                <td className="p-4 text-slate-400">{item.state}</td>
                <td className="p-4 font-semibold text-emerald-400">{item.fee}</td>
                <td className="p-4">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      item.status === "Approved"
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                        : "border-amber-500/20 bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {item.status === "Approved" && <CheckCircle2 className="h-3 w-3" aria-hidden />}
                    {item.status}
                  </span>
                </td>
                <td className="space-x-2 p-4 text-right">
                  {item.status === "Pending" && (
                    <button
                      type="button"
                      onClick={() => approve(item.id)}
                      className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                    >
                      Approve & Enroll
                    </button>
                  )}
                  <a
                    href={`https://wa.me/234${item.phone.replace(/^0/, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-200 transition hover:bg-slate-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
                    WhatsApp
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}