// src/app/dashboard/courses/[slug]/quiz/[lessonId]/page.tsx  (use your existing path)
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw } from "lucide-react";

type Pose = "welcome" | "thinking" | "excited" | "sad";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  thinking: "/avatar/thinking.png",
  excited: "/avatar/excited.png",
  sad: "/avatar/sad.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajq-float",
  thinking: "ajq-sway",
  excited: "ajq-bounce",
  sad: "ajq-shake",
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
          sizes="(max-width: 640px) 112px, 160px"
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

const REACTION_MS = 2000;

export default function LessonQuizPage() {
  const params = useParams();
  const rawSlug = params?.slug;
  const rawLesson = params?.lessonId;
  const slug = (Array.isArray(rawSlug) ? rawSlug[0] : rawSlug) || "level-1-spoken";
  const lessonId = (Array.isArray(rawLesson) ? rawLesson[0] : rawLesson) || "1";

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [pose, setPose] = useState<Pose>("thinking");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const question = {
    title: `Lesson ${lessonId} Quiz: Pronunciation & Grammar Check`,
    prompt: "Which sentence uses the correct polite greeting for a formal setting?",
    hausaPrompt: "Wacce jimla ce mafi dacewa wajen gaisuwa ta ladabi a ofis ko wurin aiki?",
    options: [
      "Hey guy, what's up?",
      "Good morning, Sir. How may I help you today?",
      "Give me the paper right now.",
      "I am wanting to talk to you.",
    ],
    correct: 1,
    explanation:
      "'Good morning, Sir' is the standard formal greeting. 'Hey guy' is informal street slang.",
  };

  /** Show a pose for 2 seconds, then settle back to welcome */
  const flash = useCallback((p: Pose) => {
    clearTimeout(timer.current);
    setPose(p);
    timer.current = setTimeout(() => setPose("welcome"), REACTION_MS);
  }, []);

  // Mr. AJ "thinks" for 2 seconds when the question appears
  useEffect(() => {
    flash("thinking");
    return () => clearTimeout(timer.current);
  }, [flash]);

  const handleChoose = useCallback(
    (idx: number) => {
      if (submitted) return;
      setSelectedOption(idx);
      setSubmitted(true);
      flash(idx === question.correct ? "excited" : "sad");
    },
    [submitted, flash, question.correct]
  );

  const handleRetry = () => {
    setSubmitted(false);
    setSelectedOption(null);
    flash("thinking");
  };

  // Keyboard: 1-4 to answer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (!submitted && n >= 1 && n <= question.options.length) handleChoose(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [submitted, handleChoose, question.options.length]);

  const isCorrect = selectedOption === question.correct;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <style>{`
        @keyframes ajq-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes ajq-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg) translateY(-3px)}}
        @keyframes ajq-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-20px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-10px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-4px)}}
        @keyframes ajq-shake{0%,100%{transform:translateX(0) rotate(0)}15%{transform:translateX(-8px) rotate(-3deg)}30%{transform:translateX(8px) rotate(3deg)}45%{transform:translateX(-6px) rotate(-2deg)}60%{transform:translateX(6px) rotate(2deg)}75%{transform:translateX(-3px)}}
        @keyframes ajq-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajq-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes ajq-rise{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:translateY(0)}}
        .ajq-float{animation:ajq-float 3.2s ease-in-out infinite}
        .ajq-sway{animation:ajq-sway 1.4s ease-in-out infinite}
        .ajq-bounce{animation:ajq-bounce 1s ease-out both}
        .ajq-shake{animation:ajq-shake .7s ease-in-out both}
        .ajq-glow{animation:ajq-glow 3.2s ease-in-out infinite}
        .ajq-pop{animation:ajq-pop .35s ease-out both}
        .ajq-rise{animation:ajq-rise .4s ease-out both}
        @media (prefers-reduced-motion: reduce){.ajq-float,.ajq-sway,.ajq-bounce,.ajq-shake,.ajq-glow,.ajq-pop,.ajq-rise{animation:none}}
      `}</style>

      <Link
        href={`/dashboard/courses/${slug}/lesson/${lessonId}`}
        className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-amber-400"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to Lesson Video
      </Link>

      <div className="space-y-6">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">{question.title}</span>

        {/* Mr. AJ asks the question */}
        <div className="flex items-end gap-2 sm:gap-4">
          <div className="relative h-40 w-28 shrink-0 sm:h-52 sm:w-40">
            <div
              aria-hidden
              className="ajq-glow pointer-events-none absolute bottom-3 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
            />
            <MrAj pose={pose} />
          </div>

          <div className="relative mb-6 min-w-0 flex-1" aria-live="polite">
            <div className="ajq-pop relative rounded-3xl rounded-bl-md bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:p-5">
              <span
                aria-hidden
                className="absolute -left-[7px] bottom-6 h-4 w-4 rotate-45 rounded-sm bg-amber-50"
              />
              <h1 className="text-base font-extrabold leading-snug sm:text-xl">{question.prompt}</h1>
              <p className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">{question.hausaPrompt}</p>

              {submitted && (
                <div className="ajq-rise mt-3 border-t border-amber-300/60 pt-3">
                  <p
                    className={`text-sm font-extrabold sm:text-base ${
                      isCorrect ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {isCorrect ? "Madalla! (Correct!)" : "A'a, ka kuskure kadan. Bari mu sake gwadawa! (Not quite, try again!)"}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">{question.explanation}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((opt, idx) => {
            let style =
              "border-slate-800 bg-slate-900 text-slate-200 hover:border-amber-400/60 hover:bg-slate-800";
            if (submitted) {
              if (idx === question.correct) {
                style = "border-emerald-500 bg-emerald-950/90 font-bold text-emerald-200 shadow-lg shadow-emerald-500/20";
              } else if (idx === selectedOption) {
                style = "border-rose-500 bg-rose-950/90 font-bold text-rose-200";
              } else {
                style = "border-slate-900 bg-slate-950/40 text-slate-600 opacity-40";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleChoose(idx)}
                disabled={submitted}
                style={{ animationDelay: `${idx * 70}ms` }}
                className={`ajq-rise flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm transition ${style}`}
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-950/70 text-xs font-extrabold text-amber-400">
                    {idx + 1}
                  </span>
                  <span>{opt}</span>
                </span>
                {submitted && idx === question.correct && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-label="Correct answer" />
                )}
                {submitted && idx === selectedOption && idx !== question.correct && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-400" aria-label="Your answer" />
                )}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div className="ajq-rise flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              Try Again
            </button>
            <Link
              href={`/dashboard/courses/${slug}`}
              className="rounded-xl bg-amber-400 px-5 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Return to Syllabus
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}