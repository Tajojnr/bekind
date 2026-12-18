// src/app/dashboard/page.tsx  (use your existing path)
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Award,
  Clock,
  CreditCard,
  MessageCircle,
  TrendingUp,
  Play,
  FileText,
  CheckCircle,
  Languages,
} from "lucide-react";

type Pose = "welcome" | "thinking" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  thinking: "/avatar/thinking.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajd-float",
  thinking: "ajd-sway",
  excited: "ajd-bounce",
};

/** Mr. AJ with no frame. Poses cross-fade, and a missing file falls back to the welcome pose. */
function MrAj({ pose, className, sizes }: { pose: Pose; className: string; sizes: string }) {
  const [missing, setMissing] = useState<Pose[]>([]);
  const shown: Pose = missing.includes(pose) ? "welcome" : pose;

  return (
    <div key={shown} className={`relative ${className} ${MOTION[shown]}`}>
      {(Object.keys(POSES) as Pose[]).map((p) => (
        <Image
          key={p}
          src={POSES[p]}
          alt={p === shown ? "Mr. AJ" : ""}
          fill
          unoptimized
          sizes={sizes}
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_12px_24px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export default function DemoStudentDashboard() {
  // Hardcoded demo data
  const student = {
    name: "Aisha Bello",
    email: "aisha.bello@example.com",
    progress: 68,
    level: "Intermediate",
    streak: 12,
    totalLessons: 45,
    completedLessons: 31,
    totalQuizzes: 12,
    passedQuizzes: 9,
    totalHours: 42.5,
    certificates: 2,
  };

  const courses = [
    {
      id: 1,
      title: "Mastering English Through Hausa",
      progress: 68,
      lessons: 24,
      completedLessons: 16,
      nextLesson: "Lesson 17: Advanced Grammar Patterns",
      icon: BookOpen,
      tone: "amber",
      badge: "Most Popular",
    },
    {
      id: 2,
      title: "Complete Hausa Mastery for English Speakers",
      progress: 42,
      lessons: 20,
      completedLessons: 8,
      nextLesson: "Lesson 9: Cultural Etiquette",
      icon: Languages,
      tone: "emerald",
      badge: "New",
    },
  ];

  const recentQuizzes = [
    { id: 1, title: "English Grammar Fundamentals", score: 9, total: 10, date: "2026-11-18", status: "passed" },
    { id: 2, title: "Hausa Vocabulary & Phrases", score: 7, total: 10, date: "2026-11-12", status: "passed" },
    { id: 3, title: "Pronunciation & Speaking Practice", score: 8, total: 10, date: "2026-11-09", status: "passed" },
  ];

  const upcomingLive = {
    title: "Weekly Speaking Clinic",
    date: "Saturday, 10:00 AM WAT",
    teacher: "Mr. AJ",
    link: "/dashboard/live",
  };

  const firstName = student.name.split(" ")[0];
  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  // Banner: Mr. AJ celebrates for 2 seconds when the dashboard opens, then settles
  const [bannerPose, setBannerPose] = useState<Pose>("excited");
  useEffect(() => {
    const t = setTimeout(() => setBannerPose("welcome"), 2000);
    return () => clearTimeout(t);
  }, []);

  // AI teacher card: thinking until the visitor goes for the chat button
  const [teacherPose, setTeacherPose] = useState<Pose>("thinking");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      <style>{`
        @keyframes ajd-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes ajd-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg) translateY(-3px)}}
        @keyframes ajd-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-20px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-10px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-4px)}}
        @keyframes ajd-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajd-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajd-float{animation:ajd-float 3.2s ease-in-out infinite}
        .ajd-sway{animation:ajd-sway 1.5s ease-in-out infinite}
        .ajd-bounce{animation:ajd-bounce 1s ease-out both}
        .ajd-glow{animation:ajd-glow 3.2s ease-in-out infinite}
        .ajd-pop{animation:ajd-pop .45s ease-out .2s both}
        @media (prefers-reduced-motion: reduce){.ajd-float,.ajd-sway,.ajd-bounce,.ajd-glow,.ajd-pop{animation:none}}
      `}</style>

      {/* Dashboard Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-amber-400/40 bg-slate-900 p-1 shadow-lg shadow-amber-500/20">
              <Image src="/logo.webp" alt="AJ Academy Logo" fill className="object-contain" priority />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-white">Student Dashboard</h1>
              <p className="text-[11px] font-medium text-amber-400">Welcome back, {firstName}!</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 sm:inline-flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Demo Account
            </span>
            <span
              aria-label={student.name}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/15 text-xs font-extrabold text-amber-300"
            >
              {initials}
            </span>
            <Link
              href="/"
              className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition-all hover:bg-slate-800"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Banner: Mr. AJ stands on the bottom edge and greets the student */}
        <section className="relative mb-8 overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 to-slate-950 px-6 pt-6 shadow-2xl shadow-amber-500/10 sm:px-8 sm:pt-8">
          <div className="pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative flex flex-col items-center gap-2 sm:flex-row sm:items-end sm:gap-6">
            {/* Mr. AJ, borderless, glow behind him */}
            <div className="relative -mb-1 h-48 w-40 shrink-0 sm:h-56 sm:w-48">
              <div
                aria-hidden
                className="ajd-glow pointer-events-none absolute bottom-4 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
              />
              <MrAj pose={bannerPose} className="h-full w-full" sizes="(max-width: 640px) 160px, 192px" />
            </div>

            <div className="min-w-0 flex-1 pb-6 sm:pb-8">
              {/* Speech bubble: tail points up on phones, left on larger screens */}
              <div className="ajd-pop relative rounded-3xl bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:rounded-bl-md sm:p-5">
                <span
                  aria-hidden
                  className="absolute -top-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-sm bg-amber-50 sm:hidden"
                />
                <span
                  aria-hidden
                  className="absolute -left-[7px] bottom-6 hidden h-4 w-4 rotate-45 rounded-sm bg-amber-50 sm:block"
                />
                <h2 className="text-xl font-extrabold sm:text-2xl">Sannu da zuwa, {firstName}!</h2>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-700">
                  {student.streak} days in a row! You&apos;re {student.progress}% through your {student.level} English
                  journey. Keep going, you&apos;re doing great.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs sm:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-amber-400" />
                  Streak: {student.streak} days
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-slate-300">
                  <Award className="h-3.5 w-3.5 text-amber-400" />
                  Certificates: {student.certificates}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-slate-300">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                  Overall Progress: {student.progress}%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats Grid */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400">Total Lessons</p>
                <p className="mt-1 text-2xl font-extrabold text-white">{student.totalLessons}</p>
                <p className="mt-1 text-xs text-emerald-400">{student.completedLessons} completed</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                <BookOpen className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400">Quizzes Passed</p>
                <p className="mt-1 text-2xl font-extrabold text-white">
                  {student.passedQuizzes}/{student.totalQuizzes}
                </p>
                <p className="mt-1 text-xs text-emerald-400">Average score: 8.2/10</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <CheckCircle className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400">Learning Hours</p>
                <p className="mt-1 text-2xl font-extrabold text-white">{student.totalHours}</p>
                <p className="mt-1 text-xs text-slate-400">This month: 12.5h</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-300">
                <Clock className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400">Billing Status</p>
                <p className="mt-1 text-2xl font-extrabold text-white">Active</p>
                <p className="mt-1 text-xs text-emerald-400">Next payment: Dec 15</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-300">
                <CreditCard className="h-6 w-6" />
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column: Courses */}
          <div className="space-y-6 lg:col-span-2">
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-white">Your Courses</h3>
                <Link href="/dashboard/courses" className="text-xs font-semibold text-amber-400 hover:text-amber-300">
                  View all →
                </Link>
              </div>

              <div className="space-y-4">
                {courses.map((course) => {
                  const Icon = course.icon;
                  const tile =
                    course.tone === "amber"
                      ? "border-amber-500/30 bg-gradient-to-br from-amber-500/20 to-amber-900/20 text-amber-300"
                      : "border-emerald-500/30 bg-gradient-to-br from-emerald-500/20 to-emerald-900/20 text-emerald-300";
                  return (
                    <div
                      key={course.id}
                      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition-all hover:border-amber-500/40"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          {/* Course tile: an icon, so Mr. AJ stays unique to the page */}
                          <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border ${tile}`}>
                            <Icon className="h-7 w-7" aria-hidden />
                          </div>
                          <div>
                            <div className="mb-1 flex flex-wrap items-center gap-2">
                              <h4 className="text-base font-bold text-white">{course.title}</h4>
                              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                                {course.badge}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400">
                              {course.completedLessons}/{course.lessons} lessons completed
                            </p>
                            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                              <div
                                className="h-full bg-gradient-to-r from-amber-500 to-emerald-500"
                                style={{ width: `${course.progress}%` }}
                              />
                            </div>
                            <p className="mt-1 text-xs text-slate-500">{course.progress}% complete</p>
                          </div>
                        </div>
                        <Link
                          href={`/dashboard/courses/${course.id}`}
                          className="flex shrink-0 items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition-all hover:bg-amber-400"
                        >
                          <Play className="h-4 w-4" />
                          Continue
                        </Link>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-400">
                        <span>Next lesson: {course.nextLesson}</span>
                        <span className="font-semibold text-amber-400">Due: Friday</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Recent Quizzes */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-white">Recent Quiz Results</h3>
                <Link href="/quiz" className="text-xs font-semibold text-amber-400 hover:text-amber-300">
                  Take new test →
                </Link>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
                <table className="w-full text-sm">
                  <thead className="border-b border-slate-800 bg-slate-950">
                    <tr>
                      {["Quiz", "Score", "Date", "Status"].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-400"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {recentQuizzes.map((quiz) => (
                      <tr key={quiz.id} className="transition-colors hover:bg-slate-900/50">
                        <td className="px-4 py-3 font-medium text-white">{quiz.title}</td>
                        <td className="px-4 py-3 text-slate-300">
                          {quiz.score}/{quiz.total}
                        </td>
                        <td className="px-4 py-3 text-slate-400">{quiz.date}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                              quiz.status === "passed"
                                ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                : "border border-rose-500/30 bg-rose-500/10 text-rose-300"
                            }`}
                          >
                            {quiz.status === "passed" ? "Passed" : "Failed"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* AI Teacher: Mr. AJ stands above the card text, reacts when you reach for the chat button */}
            <section className="relative overflow-hidden rounded-2xl border border-amber-500/40 bg-gradient-to-b from-slate-900 to-slate-950 p-5 shadow-xl shadow-amber-500/10">
              <div className="relative mx-auto h-44 w-36">
                <div
                  aria-hidden
                  className="ajd-glow pointer-events-none absolute bottom-3 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
                />
                <MrAj pose={teacherPose} className="h-full w-full" sizes="144px" />
              </div>

              <div className="relative mt-3 rounded-2xl bg-amber-50 p-4 text-slate-900">
                <span
                  aria-hidden
                  className="absolute -top-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-sm bg-amber-50"
                />
                <h4 className="text-base font-extrabold">Mr. AJ AI Teacher</h4>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-700">
                  Stuck on a lesson? Ask me anything! I can explain grammar, translate phrases, or help you practice
                  pronunciation. Available 24/7.
                </p>
              </div>

              <Link
                href="/dashboard/ai-teacher"
                onMouseEnter={() => setTeacherPose("excited")}
                onMouseLeave={() => setTeacherPose("thinking")}
                onFocus={() => setTeacherPose("excited")}
                onBlur={() => setTeacherPose("thinking")}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 py-3 text-sm font-bold text-slate-950 transition-all hover:from-amber-400 hover:to-amber-500"
              >
                <MessageCircle className="h-4 w-4" />
                Chat with Mr. AJ
              </Link>
            </section>

            {/* Upcoming Live Session */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <h4 className="mb-3 text-base font-extrabold text-white">Upcoming Live Session</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-bold text-white">{upcomingLive.title}</p>
                  <p className="mt-1 text-xs text-slate-400">With {upcomingLive.teacher}</p>
                  <p className="mt-1 text-xs font-semibold text-amber-400">{upcomingLive.date}</p>
                </div>
                <Link
                  href={upcomingLive.link}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white transition-all hover:bg-emerald-500"
                >
                  Join Live Class
                </Link>
              </div>
            </section>

            {/* Certificates */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <h4 className="mb-3 text-base font-extrabold text-white">Your Certificates</h4>
              <div className="space-y-3">
                {[
                  { title: "English Proficiency Level 2", issued: "Oct 2026", tone: "amber" },
                  { title: "Hausa Communication Basics", issued: "Sep 2026", tone: "emerald" },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                          c.tone === "amber"
                            ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                            : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{c.title}</p>
                        <p className="text-[10px] text-slate-400">Issued: {c.issued}</p>
                      </div>
                    </div>
                    <Link
                      href="/dashboard/certificates"
                      className="text-xs font-semibold text-amber-400 hover:text-amber-300"
                    >
                      View
                    </Link>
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