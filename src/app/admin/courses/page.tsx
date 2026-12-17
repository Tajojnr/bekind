// src/app/admin/courses/page.tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { Edit2, Plus } from "lucide-react";

// ─── Mr. AJ mascot: frameless poses and a cream speech bubble, self-contained in this file ───
type Pose = "welcome" | "neutral" | "thinking" | "excited" | "sad";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  neutral: "/avatar/neutral.png",
  thinking: "/avatar/thinking.png",
  excited: "/avatar/excited.png",
  sad: "/avatar/sad.png",
};

// Excited bounces, every other pose floats gently
const MOTION: Record<Pose, string> = {
  welcome: "ajg-float",
  neutral: "ajg-float",
  thinking: "ajg-float",
  excited: "ajg-bounce",
  sad: "ajg-float",
};

const MASCOT_CSS = `
@keyframes ajg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ajg-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-18px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-9px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
@keyframes ajg-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
@keyframes ajg-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
.ajg-float{animation:ajg-float 3.2s ease-in-out infinite}
.ajg-bounce{animation:ajg-bounce 1s ease-out both}
.ajg-glow{animation:ajg-glow 3.2s ease-in-out infinite}
.ajg-pop{animation:ajg-pop .4s ease-out both}
@media (prefers-reduced-motion: reduce){.ajg-float,.ajg-bounce,.ajg-glow,.ajg-pop{animation:none}}
`;

interface Props {
  emotion: Pose;
  /** Bubble content. Style your own text, the bubble only supplies the shape and colour. */
  children: ReactNode;
  /** "thought" swaps the speech tail for trailing circles (used while thinking) */
  variant?: "speech" | "thought";
  /** Change this to replay the bubble's pop-in when the message changes */
  bubbleKey?: string | number;
  /** Smaller avatar, for tight spaces like the chat window */
  compact?: boolean;
  className?: string;
}

/**
 * Mr. AJ with no frame, standing on the bottom edge of whatever contains him,
 * with a cream speech bubble. Poses cross-fade, and a missing pose file falls
 * back to the welcome pose. Works best with transparent PNGs.
 */
function MrAjSpeaker({
  emotion,
  children,
  variant = "speech",
  bubbleKey,
  compact = false,
  className = "",
}: Props) {
  const [missing, setMissing] = useState<Pose[]>([]);
  const shown: Pose = missing.includes(emotion) ? "welcome" : emotion;
  const size = compact ? "h-28 w-24 sm:h-32 sm:w-28" : "h-36 w-28 sm:h-44 sm:w-36";

  return (
    <div className={`flex items-end gap-3 sm:gap-5 ${className}`}>
      <div className={`relative -mb-px shrink-0 ${size}`}>
        <span
          aria-hidden
          className="ajg-glow pointer-events-none absolute bottom-2 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
        />
        <div className={`relative h-full w-full ${MOTION[shown]}`}>
          {(Object.keys(POSES) as Pose[]).map((pose) => (
            <Image
              key={pose}
              src={POSES[pose]}
              alt={pose === shown ? "Mr. AJ" : ""}
              fill
              sizes="144px"
              onError={() => setMissing((m) => (m.includes(pose) ? m : [...m, pose]))}
              className={`object-contain object-bottom transition-opacity duration-300 ${
                pose === shown ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="min-w-0 flex-1 pb-4 sm:pb-5" aria-live="polite" aria-atomic="true">
        <div
          key={bubbleKey}
          className="ajg-pop relative rounded-3xl rounded-bl-md bg-amber-50 px-4 py-3 text-slate-900 shadow-xl shadow-black/20 sm:px-5 sm:py-4"
        >
          {children}
          {variant === "speech" ? (
            <span aria-hidden className="absolute -left-[7px] bottom-5 h-4 w-4 rotate-45 rounded-sm bg-amber-50" />
          ) : (
            <>
              <span aria-hidden className="absolute -left-3 bottom-3 h-2.5 w-2.5 rounded-full bg-amber-50" />
              <span aria-hidden className="absolute -left-5 bottom-1 h-1.5 w-1.5 rounded-full bg-amber-50" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type Course = {
  id: string;
  title: string;
  cohort: string;
  lessons: number;
  quizzes: number;
  finalExams: number;
  students: number;
  completion: number; // percent
};

// Sample data. Replace with your API/database.
const COURSES: Course[] = [
  {
    id: "spoken-english-1",
    title: "Level 1: Spoken English for Daily Life",
    cohort: "Cohort 12 active",
    lessons: 24,
    quizzes: 8,
    finalExams: 1,
    students: 842,
    completion: 78.4,
  },
  {
    id: "grammar-masterclass",
    title: "Grammar Masterclass: The 12 English Tenses",
    cohort: "Cohort 12 active",
    lessons: 20,
    quizzes: 6,
    finalExams: 1,
    students: 405,
    completion: 82.1,
  },
];

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default function AdminCoursesPage() {
  // Mr. AJ celebrates for 2 seconds when the page opens, then settles
  const [pose, setPose] = useState<"excited" | "welcome">("excited");
  useEffect(() => {
    const t = setTimeout(() => setPose("welcome"), 2000);
    return () => clearTimeout(t);
  }, []);

  const totalStudents = COURSES.reduce((sum, c) => sum + c.students, 0);
  const avgCompletion = totalStudents
    ? COURSES.reduce((sum, c) => sum + c.completion * c.students, 0) / totalStudents
    : 0;

  return (
    <div className="space-y-8">
      <style>{MASCOT_CSS}</style>

      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Courses and cohorts</h1>
          <p className="mt-1 text-sm aj-muted">Manage the curriculum and run new cohorts.</p>
        </div>
        {/* TODO: open your create-course flow */}
        <button type="button" className="aj-btn aj-btn-primary shrink-0 !py-2.5">
          <Plus className="h-4 w-4" aria-hidden />
          New course
        </button>
      </header>

      <section className="aj-card px-5 pt-5 sm:px-8">
        <MrAjSpeaker emotion={pose}>
          <p className="text-base font-extrabold sm:text-lg">Your courses at a glance.</p>
          <p className="mt-1 text-sm font-medium">
            {count(COURSES.length, "course", "courses")} running with {totalStudents.toLocaleString("en-NG")} students.
            Average completion is {avgCompletion.toFixed(1)}%, weighted by enrolment.
          </p>
        </MrAjSpeaker>
      </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {COURSES.map((c) => (
          <article key={c.id} className="aj-card flex flex-col p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full border aj-line px-2.5 py-0.5 text-xs aj-accent">{c.cohort}</span>
              {/* TODO: open your edit-course flow */}
              <button
                type="button"
                aria-label={`Edit ${c.title}`}
                className="aj-link flex items-center gap-1.5 text-xs"
              >
                <Edit2 className="h-3.5 w-3.5" aria-hidden />
                Edit
              </button>
            </div>

            <h2 className="mt-4 text-lg font-semibold leading-snug">{c.title}</h2>
            <p className="mt-1 text-xs aj-muted">
              {count(c.lessons, "lesson", "lessons")} · {count(c.quizzes, "quiz", "quizzes")} ·{" "}
              {count(c.finalExams, "final exam", "final exams")}
            </p>

            <div className="mt-auto pt-6">
            <dl className="grid grid-cols-2 gap-4 border-t aj-line pt-5 text-xs">
              <div>
                <dt className="aj-muted">Enrolled students</dt>
                <dd className="mt-0.5 text-lg font-semibold tabular-nums">{c.students.toLocaleString("en-NG")}</dd>
              </div>
              <div>
                <dt className="aj-muted">Completion rate</dt>
                <dd className="mt-0.5 text-lg font-semibold tabular-nums text-emerald-400">{c.completion.toFixed(1)}%</dd>
                <div aria-hidden className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--aj-line)]">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${c.completion}%` }} />
                </div>
              </div>
            </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}