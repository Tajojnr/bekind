// src/app/dashboard/live/page.tsx  (use your existing path)
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Video, Calendar, Clock, Users, ExternalLink, MessageCircle, Radio } from "lucide-react";

type Pose = "welcome" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajl2-float",
  excited: "ajl2-bounce",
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
          sizes="(max-width: 640px) 128px, 192px"
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

const TIMETABLE = [
  {
    day: "TUESDAY",
    title: "Grammar & Sentence Construction",
    who: "Instructor: Mallam Ibrahim",
    tone: "amber",
    next: false,
  },
  {
    day: "THURSDAY",
    title: "Vocabulary & Hausa-English Idioms",
    who: "Instructor: Mr. Ahmad Jamilu",
    tone: "amber",
    next: false,
  },
  {
    day: "SUNDAY",
    title: "1-on-1 Spoken English Practice",
    who: "Open Mic with Student Cohort",
    tone: "emerald",
    next: true,
  },
];

export default function StudentLivePage() {
  // Mr. AJ celebrates for 2 seconds on arrival, and whenever the student reaches for Join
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

  return (
    <div className="space-y-8">
      <style>{`
        @keyframes ajl2-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes ajl2-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-20px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-10px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-4px)}}
        @keyframes ajl2-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajl2-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajl2-float{animation:ajl2-float 3.2s ease-in-out infinite}
        .ajl2-bounce{animation:ajl2-bounce 1s ease-out both}
        .ajl2-glow{animation:ajl2-glow 3.2s ease-in-out infinite}
        .ajl2-pop{animation:ajl2-pop .45s ease-out .2s both}
        @media (prefers-reduced-motion: reduce){.ajl2-float,.ajl2-bounce,.ajl2-glow,.ajl2-pop,.animate-pulse{animation:none}}
      `}</style>

      {/* Live hero */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-600/20 via-slate-900 to-slate-950 shadow-2xl shadow-amber-500/10">
        <div className="pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative px-5 pt-5 sm:px-8 sm:pt-6">
          <span className="inline-flex animate-pulse items-center gap-2 rounded-full border border-red-500/40 bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-400">
            <Radio className="h-3.5 w-3.5" aria-hidden />
            NEXT LIVE SESSION
          </span>

          {/* Mr. AJ announces the session */}
          <div className="mt-3 flex items-end gap-3 sm:gap-6">
            <div className="relative -mb-px h-40 w-32 shrink-0 sm:h-56 sm:w-48">
              <div
                aria-hidden
                className="ajl2-glow pointer-events-none absolute bottom-3 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl sm:h-40 sm:w-40"
              />
              <MrAj pose={pose} />
            </div>

            <div className="min-w-0 flex-1 pb-5 sm:pb-7">
              <div className="ajl2-pop relative rounded-3xl rounded-bl-md bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:p-5">
                <span
                  aria-hidden
                  className="absolute -left-[7px] bottom-6 h-4 w-4 rotate-45 rounded-sm bg-amber-50"
                />
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 sm:text-xs">
                  Weekly Interactive Clinic
                </span>
                <h1 className="mt-1 text-base font-extrabold leading-snug sm:text-2xl">
                  Spoken Fluency & Pronunciation Clinic with Mr. AJ
                </h1>
                <p className="mt-1.5 text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm">
                  Shiga kai-tsaye tare da Malami Ahmad Jamilu don yin tambayoyi, gyaran furuci, da tattaunawa
                  kai-tsaye a harshen Turanci.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Session details + join, directly under Mr. AJ's feet */}
        <div className="relative border-t border-amber-500/20 bg-slate-950/70 px-5 py-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5">
              <Calendar className="h-4 w-4 text-amber-400" aria-hidden />
              Sunday, 8:00 PM (WAT)
            </span>
            <span className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5">
              <Clock className="h-4 w-4 text-amber-400" aria-hidden />
              Duration: 1 hr 30 mins
            </span>
            <span className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5">
              <Users className="h-4 w-4 text-amber-400" aria-hidden />
              Cohort 12 Only
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="https://meet.google.com"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={celebrate}
              onFocus={celebrate}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/20 transition hover:bg-amber-300"
            >
              <Video className="h-4 w-4" aria-hidden />
              Join Google Meet Classroom
              <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href="https://wa.me/2349035105110"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-600/20 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-600/30"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden />
              WhatsApp Study Group
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Weekly timetable */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
        <h2 className="mb-4 text-lg font-bold text-white">Weekly Live Timetable (Jadawalin Darussa)</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TIMETABLE.map((s) => (
            <div
              key={s.day}
              className={`rounded-xl border p-4 ${
                s.next ? "border-amber-500/40 bg-amber-500/5" : "border-slate-800 bg-slate-950/60"
              }`}
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <div
                  className={`text-xs font-semibold ${
                    s.tone === "emerald" ? "text-emerald-400" : "text-amber-400"
                  }`}
                >
                  {s.day} • 8:00 PM
                </div>
                {s.next && (
                  <span className="rounded-full border border-red-500/40 bg-red-500/15 px-2 py-0.5 text-[10px] font-bold text-red-400">
                    NEXT
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-white">{s.title}</h3>
              <p className="mt-1 text-xs text-slate-400">{s.who}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}