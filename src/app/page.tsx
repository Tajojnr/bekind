// src/app/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FOUNDATION_PROGRAMME } from "@/lib/courses/bekind-curriculum";

export default function HomePage() {
  const [activeMonth, setActiveMonth] = useState<number>(1);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col selection:bg-slate-300 selection:text-slate-900">
      {/* Top Metallic Announcement Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/50 py-2.5 px-4 text-center text-xs sm:text-sm font-medium text-slate-300">
        🎓 Admissions Open: <span className="text-white font-semibold">3-Month Foundation English Programme</span> — Online &amp; Self-Paced.{" "}
        <Link href="/quiz" className="underline text-slate-100 font-bold hover:text-white ml-1">
          Take Free Level Test →
        </Link>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 bg-[#07090e]/90 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <Image
                src="/logo.webp"
                alt="Be-Kind English Academy"
                fill
                className="object-cover"
                priority
              />
            </span>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-white group-hover:text-slate-200 transition">
                BE-KIND
              </span>
              <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-slate-400 uppercase -mt-1">
                English Academy
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#curriculum" className="hover:text-white transition">Curriculum</a>
            <a href="#structure" className="hover:text-white transition">Programme</a>
            <a href="#methods" className="hover:text-white transition">Teaching Method</a>
            <Link href="/quiz" className="text-slate-100 hover:text-white transition flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Level Assessment
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800/60 transition"
            >
              Portal Login
            </Link>
            <a
              href="#enroll"
              className="text-xs sm:text-sm font-bold bg-gradient-to-r from-slate-200 via-white to-slate-200 text-slate-950 px-4 py-2 rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 px-4 sm:px-6 overflow-hidden">
        {/* Subtle Metallic Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-slate-400/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs sm:text-sm font-semibold text-slate-200 mb-6 shadow-inner">
            <span>★</span>
            <span>LEARN • SPEAK • COMMUNICATE</span>
            <span>★</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1] mb-6">
            Master Foundation English{" "}
            <span className="bg-gradient-to-r from-slate-100 via-slate-300 to-slate-400 bg-clip-text text-transparent">
              From Absolute Scratch.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Designed for beginners with little or no prior knowledge. Learn to read, write, pronounce, and hold everyday English conversations with confidence in 3 months.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#curriculum"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-slate-100 via-white to-slate-200 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl hover:shadow-slate-200/10 hover:brightness-110 transition active:scale-95"
            >
              Explore 24-Lesson Curriculum
            </a>
            <Link
              href="/quiz"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-200 font-bold text-sm sm:text-base hover:bg-slate-700/80 hover:text-white transition active:scale-95"
            >
              Take 3-Min Placement Quiz
            </Link>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-14 pt-10 border-t border-slate-800/80 text-left">
            <div className="p-4 rounded-xl bg-[#0f131a] border border-slate-800">
              <div className="text-2xl font-black text-white">3 Months</div>
              <div className="text-xs text-slate-400 font-medium">Structured Duration</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0f131a] border border-slate-800">
              <div className="text-2xl font-black text-white">24 Lessons</div>
              <div className="text-xs text-slate-400 font-medium">2 Lessons / Week</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0f131a] border border-slate-800">
              <div className="text-2xl font-black text-white">10–15 Min</div>
              <div className="text-xs text-slate-400 font-medium">Focused Bites</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0f131a] border border-slate-800">
              <div className="text-2xl font-black text-white">Online &amp; Self-Paced</div>
              <div className="text-xs text-slate-400 font-medium">Learn Anywhere</div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Breakdown Section */}
      <section id="curriculum" className="py-16 sm:py-24 bg-[#0a0d14] border-t border-slate-800/80 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-slate-400">Step-By-Step Roadmap</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Programme Curriculum</h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2">
              Select a month below to preview the exact lesson modules, learning outcomes, and practical assessments.
            </p>
          </div>

          {/* Month Tabs */}
          <div className="flex gap-2 p-1.5 bg-[#121622] rounded-2xl border border-slate-800 max-w-xl mx-auto mb-10">
            {FOUNDATION_PROGRAMME.map((m) => (
              <button
                key={m.month}
                onClick={() => setActiveMonth(m.month)}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition text-center ${
                  activeMonth === m.month
                    ? "bg-slate-200 text-slate-950 shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Month {m.month}
              </button>
            ))}
          </div>

          {/* Active Month Content */}
          {FOUNDATION_PROGRAMME.filter((m) => m.month === activeMonth).map((m) => (
            <div key={m.month} className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#0e121a] border border-slate-800">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                  Month {m.month} Overview
                </div>
                <h3 className="text-2xl font-black text-white mt-1">{m.title}</h3>
                <p className="text-sm font-semibold text-slate-300 mt-0.5">{m.subtitle}</p>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{m.description}</p>
              </div>

              {/* Lessons Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {m.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="p-5 rounded-2xl bg-[#0f141f] border border-slate-800/90 hover:border-slate-700 transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60">
                          Lesson {lesson.lessonNumber}
                        </span>
                        <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                          ⏱ {lesson.durationMinutes} mins
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white mb-1.5">{lesson.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mb-3">{lesson.description}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/70 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-slate-400 font-medium">
                        {lesson.hasAudio && <span>🎙️ Audio Drills</span>}
                        {lesson.hasQuiz && <span>📝 Quiz</span>}
                      </div>
                      <span className="text-slate-200 font-semibold">Included →</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Teaching & Assessment Methods */}
      <section id="methods" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#07090e] border-t border-slate-800/80">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-slate-400">Our Methodology</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Practical &amp; Learner-Centred</h2>
            <p className="text-sm text-slate-300 mt-2">
              Every lesson combines auditory repetition, visual charts, and practical exercises so you retain everything.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#0e121a] border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-xl mb-4">
                🎧
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Audio &amp; Pronunciation Drills</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Clear sound modeling, repetition exercises, and listening checks to build natural pronunciation from day one.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0e121a] border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-xl mb-4">
                📊
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Visual Charts &amp; Demonstrations</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Diagrams for letter formations, word families, picture vocabulary, and sentence structure templates.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0e121a] border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-xl mb-4">
                📜
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Milestone Assessments</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Post-lesson checks, monthly milestone reviews, and an accredited Certificate of Completion after Lesson 24.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Call to Action */}
      <section id="enroll" className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#0a0d14] to-[#07090e] border-t border-slate-800 text-center">
        <div className="max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl bg-[#0f141f] border border-slate-700/80 shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
              Monthly Subscription Mode
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-4">
              Begin Your Foundation Journey Today
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
              Join Be-Kind English Academy and progress from alphabet recognition to confident everyday conversation in 12 weeks.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/2340000000000?text=Hello%20Be-Kind%20English%20Academy,%20I%20want%20to%20enroll%20in%20the%20Beginner%20English%20Programme"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-slate-100 via-white to-slate-200 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl hover:brightness-110 transition active:scale-95"
              >
                Enroll via WhatsApp Desk
              </a>
              <Link
                href="/quiz"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm sm:text-base hover:bg-slate-700 transition active:scale-95"
              >
                Check Your Starting Level
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-[#05070a] py-10 px-4 sm:px-6 text-center text-xs text-slate-400">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200">BE-KIND ENGLISH ACADEMY</span>
            <span>•</span>
            <span>Learn. Speak. Communicate.</span>
          </div>
          <div>© {new Date().getFullYear()} Be-Kind English Academy. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}