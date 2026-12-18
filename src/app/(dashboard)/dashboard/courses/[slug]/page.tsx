// src/app/dashboard/courses/[slug]/page.tsx  (use your existing path)
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  PlayCircle,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowLeft,
  Volume2,
  HelpCircle,
} from "lucide-react";

type Pose = "welcome" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajv-float",
  excited: "ajv-bounce",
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
          sizes="(max-width: 640px) 128px, 176px"
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

const LESSONS = [
  { id: "1", title: "Lesson 1: English Vowels vs Hausa Sounds", duration: "18 mins", completed: true, hasQuiz: true, current: false },
  { id: "2", title: "Lesson 2: Formal & Informal Greetings in Nigeria", duration: "22 mins", completed: true, hasQuiz: true, current: false },
  { id: "3", title: "Lesson 3: Introducing Yourself with Confidence", duration: "25 mins", completed: true, hasQuiz: true, current: false },
  { id: "4", title: "Lesson 4: Bargaining and Buying Items at the Market", duration: "30 mins", completed: false, hasQuiz: true, current: true },
  { id: "5", title: "Lesson 5: Asking for & Giving Directions", duration: "20 mins", completed: false, hasQuiz: true, current: false },
  { id: "6", title: "Lesson 6: Telephoning & WhatsApp Etiquette", duration: "24 mins", completed: false, hasQuiz: true, current: false },
];

export default function CourseDetailsPage() {
  const params = useParams();
  const rawSlug = params?.slug;
  const slug = (Array.isArray(rawSlug) ? rawSlug[0] : rawSlug) || "level-1-spoken";

  const course = {
    title: "Level 1: Spoken English for Daily Life",
    hausaTitle: "Koyon Turancin Magana na Kullum Tare da Mr. AJ",
    description:
      "Wannan babban kwas ne da zai koya muku yadda zaku dinga furta kalmomin Turanci daidai, gaisuwa, cinikayya a kasuwa, da kuma magana da abokan aiki ba tare da tsoro ba.",
    lessons: LESSONS,
  };

  // Progress follows the lesson list, so the percentage and the ticks always agree
  const doneCount = course.lessons.filter((l) => l.completed).length;
  const progress = Math.round((doneCount / course.lessons.length) * 100);
  const currentLesson = course.lessons.find((l) => l.current) ?? course.lessons.find((l) => !l.completed);

  // Mr. AJ celebrates for 2 seconds when the page opens, then settles
  const [pose, setPose] = useState<Pose>("excited");
  useEffect(() => {
    const t = setTimeout(() => setPose("welcome"), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="space-y-8">
      <style>{`
        @keyframes ajv-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes ajv-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-18px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-9px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
        @keyframes ajv-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajv-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajv-float{animation:ajv-float 3.2s ease-in-out infinite}
        .ajv-bounce{animation:ajv-bounce 1s ease-out both}
        .ajv-glow{animation:ajv-glow 3.2s ease-in-out infinite}
        .ajv-pop{animation:ajv-pop .45s ease-out .2s both}
        @media (prefers-reduced-motion: reduce){.ajv-float,.ajv-bounce,.ajv-glow,.ajv-pop{animation:none}}
      `}</style>

      {/* Breadcrumb */}
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/courses"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-amber-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Komawa zuwa Kwasa-kwasai (Back to Courses)
        </Link>
      </div>

      {/* Course title */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Curriculum Outline</span>
        <h1 className="mt-1 text-2xl font-extrabold text-white lg:text-3xl">{course.title}</h1>
        <p className="mt-1 text-sm font-medium text-amber-400/80">{course.hausaTitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">{course.description}</p>
      </div>

      {/* Mr. AJ banner with progress and Resume */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 to-slate-950 px-5 pt-5 shadow-2xl shadow-amber-500/10 sm:px-8 sm:pt-6">
        <div className="pointer-events-none absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative flex items-end gap-3 sm:gap-6">
          <div className="relative -mb-1 h-40 w-32 shrink-0 sm:h-52 sm:w-44">
            <div
              aria-hidden
              className="ajv-glow pointer-events-none absolute bottom-3 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
            />
            <MrAj pose={pose} />
          </div>

          <div className="min-w-0 flex-1 pb-5 sm:pb-6">
            <div className="ajv-pop relative rounded-3xl rounded-bl-md bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:p-5">
              <span
                aria-hidden
                className="absolute -left-[7px] bottom-6 h-4 w-4 rotate-45 rounded-sm bg-amber-50"
              />
              <p className="text-base font-extrabold sm:text-lg">
                {progress}% an gama. Ci gaba da haka!
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm">
                You&apos;ve finished {doneCount} of {course.lessons.length} lessons.
                {currentLesson && (
                  <>
                    {" "}Next up: <span className="font-extrabold">{currentLesson.title}</span>
                  </>
                )}
              </p>

              {/* Progress bar inside the bubble */}
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Overall progress"
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-amber-200"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {currentLesson && (
              <Link
                href={`/dashboard/courses/${slug}/lesson/${currentLesson.id}`}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
              >
                <PlayCircle className="h-4 w-4" aria-hidden />
                Ci Gaba da Karatu (Resume)
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Lessons */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 lg:p-8">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          <BookOpen className="h-4 w-4 text-amber-400" aria-hidden />
          Modules & Lessons in this Track
        </h2>

        <div className="mt-5 space-y-3">
          {course.lessons.map((lesson) => (
            <div
              key={lesson.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 transition sm:flex-row sm:items-center ${
                lesson.current
                  ? "border-amber-500/40 bg-amber-500/10"
                  : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
              }`}
            >
              <div className="mb-3 flex items-center gap-3.5 sm:mb-0">
                {lesson.completed ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-label="Completed" />
                ) : lesson.current ? (
                  <PlayCircle
                    className="h-5 w-5 shrink-0 animate-pulse text-amber-400 motion-reduce:animate-none"
                    aria-label="Current lesson"
                  />
                ) : (
                  <div className="h-5 w-5 shrink-0 rounded-full border border-slate-700" aria-label="Not started" />
                )}
                <div>
                  <h3 className="text-sm font-bold text-white">{lesson.title}</h3>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden /> {lesson.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Volume2 className="h-3 w-3 text-amber-400" aria-hidden /> Audio & Video
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                {lesson.hasQuiz && (
                  <Link
                    href={`/dashboard/courses/${slug}/quiz/${lesson.id}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-amber-400/50 hover:text-amber-400"
                  >
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden />
                    Take Quiz
                  </Link>
                )}
                <Link
                  href={`/dashboard/courses/${slug}/lesson/${lesson.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    lesson.completed
                      ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                      : "bg-amber-400 text-slate-950 hover:bg-amber-300"
                  }`}
                >
                  <PlayCircle className="h-3.5 w-3.5" aria-hidden />
                  {lesson.completed ? "Rewatch" : "Start"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}