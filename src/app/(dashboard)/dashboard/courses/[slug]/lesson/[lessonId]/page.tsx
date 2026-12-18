// src/app/dashboard/courses/[slug]/lessons/[lessonId]/page.tsx  (use your existing path)
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Play, HelpCircle } from "lucide-react";
import CompleteLessonButton from "@/components/shared/complete-lesson-button";

type Pose = "welcome" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajp-float",
  excited: "ajp-bounce",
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
          sizes="(max-width: 640px) 128px, 208px"
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export default function LessonPlayerPage() {
  const params = useParams();
  const slug = (params?.slug as string) || "level-1-spoken";
  const lessonId = (params?.lessonId as string) || "1";

  const [activeTab, setActiveTab] = useState<"notes" | "glossary">("notes");

  // Mr. AJ celebrates for 2 seconds on arrival and when the student presses Play
  const [pose, setPose] = useState<Pose>("excited");
  const [started, setStarted] = useState(false);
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

  const handlePlay = () => {
    setStarted(true);
    celebrate();
  };

  return (
    <div className="space-y-6">
      <style>{`
        @keyframes ajp-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes ajp-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-20px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-10px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-4px)}}
        @keyframes ajp-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajp-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajp-float{animation:ajp-float 3.2s ease-in-out infinite}
        .ajp-bounce{animation:ajp-bounce 1s ease-out both}
        .ajp-glow{animation:ajp-glow 3.2s ease-in-out infinite}
        .ajp-pop{animation:ajp-pop .4s ease-out both}
        @media (prefers-reduced-motion: reduce){.ajp-float,.ajp-bounce,.ajp-glow,.ajp-pop{animation:none}}
      `}</style>

      {/* Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/dashboard/courses/${slug}`}
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-amber-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to Course Curriculum
        </Link>

        <Link
          href={`/dashboard/courses/${slug}/quiz/${lessonId}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold text-amber-400 transition hover:text-amber-300"
        >
          <HelpCircle className="h-3.5 w-3.5" aria-hidden />
          Lesson {lessonId} Practice Quiz
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {/* Lecture stage: Mr. AJ stands on the bottom edge and introduces the lesson */}
          <div className="relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 to-slate-950 px-5 pt-6 shadow-2xl shadow-amber-500/10 sm:aspect-video sm:min-h-0 sm:px-8">
            <div className="pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative flex items-end gap-3 sm:gap-6">
              <div className="relative -mb-1 h-44 w-32 shrink-0 sm:h-64 sm:w-52">
                <div
                  aria-hidden
                  className="ajp-glow pointer-events-none absolute bottom-3 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl sm:h-40 sm:w-40"
                />
                <MrAj pose={pose} />
              </div>

              <div className="min-w-0 flex-1 pb-5 sm:pb-8" aria-live="polite">
                <div
                  key={started ? "started" : "intro"}
                  className="ajp-pop relative rounded-3xl rounded-bl-md bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:p-5"
                >
                  <span
                    aria-hidden
                    className="absolute -left-[7px] bottom-6 h-4 w-4 rotate-45 rounded-sm bg-amber-50"
                  />
                  {started ? (
                    <>
                      <p className="text-base font-extrabold sm:text-lg">Mu fara! Let&apos;s begin.</p>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm">
                        Listen carefully to the vowel sounds, then repeat after me. Open the notes on the side
                        if you want to follow along.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-base font-extrabold sm:text-lg">
                        Lesson {lessonId}: English Vowels vs Hausa Sounds
                      </p>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm">
                        Barka da zuwa! Yau zan yi bayanin bambancin sautin Turanci da Hausa. Press play when
                        you&apos;re ready.
                      </p>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handlePlay}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
                >
                  <Play className="h-4 w-4 fill-slate-950" aria-hidden />
                  {started ? "Play Again (18:40)" : "Play Video Lecture (18:40)"}
                </button>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <div>
              <span className="text-xs font-semibold text-amber-400">Lesson Progress</span>
              <p className="text-sm font-bold text-white">English Pronunciation Clinic</p>
            </div>
            <CompleteLessonButton lessonId={lessonId} />
          </div>
        </div>

        {/* Sidebar: Notes & Glossary */}
        <div className="flex h-full flex-col rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <div role="tablist" aria-label="Lesson resources" className="flex gap-2 border-b border-slate-800 pb-3">
            <button
              type="button"
              role="tab"
              id="tab-notes"
              aria-selected={activeTab === "notes"}
              aria-controls="panel-notes"
              onClick={() => setActiveTab("notes")}
              className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${
                activeTab === "notes" ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"
              }`}
            >
              Lesson Notes
            </button>
            <button
              type="button"
              role="tab"
              id="tab-glossary"
              aria-selected={activeTab === "glossary"}
              aria-controls="panel-glossary"
              onClick={() => setActiveTab("glossary")}
              className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${
                activeTab === "glossary" ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"
              }`}
            >
              Hausa Glossary
            </button>
          </div>

          <div
            role="tabpanel"
            id={activeTab === "notes" ? "panel-notes" : "panel-glossary"}
            aria-labelledby={activeTab === "notes" ? "tab-notes" : "tab-glossary"}
            className="mt-4 flex-1 space-y-3 text-xs leading-relaxed text-slate-300"
          >
            {activeTab === "notes" ? (
              <>
                <p className="text-sm font-semibold text-white">Key Takeaway:</p>
                <p>
                  In Hausa, vowels are generally pronounced crisply, whereas English features both <em>short</em>{" "}
                  and <em>long</em> vowels (e.g. <strong>Ship</strong> vs <strong>Sheep</strong>).
                </p>
                <div className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <span className="font-bold text-amber-400">Rule 1:</span>
                  <p>
                    Never rush the long &apos;ee&apos; sound in words like <em>Meet</em>, <em>Feel</em>, or <em>Seat</em>.
                  </p>
                </div>
              </>
            ) : (
              <div className="space-y-2.5">
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-2.5">
                  <p className="font-bold text-amber-300">Vowel = Haruffan Wasali</p>
                  <p className="text-[11px] text-slate-400">Sautin baki da ba a toshe shi ba yayin furuci.</p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-2.5">
                  <p className="font-bold text-amber-300">Stress = Karfafa Furuci</p>
                  <p className="text-[11px] text-slate-400">Daga murya kan wani yanki na kalma.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}