"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  BookOpen, 
  PlayCircle, 
  CheckCircle2, 
  Download, 
  Clock, 
  Award, 
  Sparkles,
  ArrowRight,
  FileText,
  Volume2
} from "lucide-react";

const COURSES = [
  {
    id: "l1-spoken",
    title: "Level 1: Spoken English for Daily Life",
    hausaTitle: "Koyon Turancin Magana na Kullum",
    instructor: "Mr. Ahmad Jamilu (Mr. AJ)",
    progress: 75,
    completedLessons: 18,
    totalLessons: 24,
    currentLesson: "Lesson 19: Ordering at a Restaurant & Polite Requests",
    badge: "In Progress",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    modules: [
      {
        title: "Module 1: Sound Systems & Greetings (Sautuka da Gaisuwa)",
        lessons: [
          { id: 1, title: "English Vowels vs Hausa Sounds", duration: "18 mins", done: true, audio: true },
          { id: 2, title: "Formal vs Informal Greetings", duration: "22 mins", done: true, audio: true },
          { id: 3, title: "Introducing Yourself with Confidence", duration: "25 mins", done: true, audio: false },
        ]
      },
      {
        title: "Module 2: Daily Household & Market Conversations",
        lessons: [
          { id: 4, title: "Bargaining & Prices at Wapa/Kasuwa", duration: "30 mins", done: true, audio: true },
          { id: 5, title: "Describing Location & Giving Directions", duration: "20 mins", done: true, audio: true },
          { id: 6, title: "Ordering Food & Polite Requests", duration: "24 mins", done: false, audio: true, current: true },
        ]
      }
    ]
  },
  {
    id: "l2-grammar",
    title: "Grammar Masterclass: The 12 English Tenses",
    hausaTitle: "Kwarewa a Rabe-raben Lokuta (Tenses)",
    instructor: "Mallam Ibrahim Kano",
    progress: 40,
    completedLessons: 8,
    totalLessons: 20,
    currentLesson: "Lesson 9: Present Perfect vs Past Simple",
    badge: "Active",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    modules: [
      {
        title: "Module 1: Past, Present, and Future Fundamentals",
        lessons: [
          { id: 1, title: "Present Simple for Daily Routine", duration: "19 mins", done: true, audio: false },
          { id: 2, title: "Common Mistakes Hausa Speakers Make with 'Did'", duration: "28 mins", done: true, audio: true },
        ]
      }
    ]
  }
];

export default function StudentCoursesPage() {
  const [activeCourseId, setActiveCourseId] = useState(COURSES[0].id);
  const activeCourse = COURSES.find(c => c.id === activeCourseId) || COURSES[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <div>
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">My Learning Path</span>
          <h1 className="text-2xl font-bold text-white mt-1">Enrolled Courses & Lessons</h1>
          <p className="text-sm text-slate-400 mt-1">
            Ci gaba da darussanka na yau da kullum don samun kwarewa da takardar shaida.
          </p>
        </div>
        <Link
          href="/dashboard/ai-tutor"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-semibold px-5 py-2.5 rounded-xl transition text-sm shadow-lg shadow-amber-500/20"
        >
          <Sparkles className="w-4 h-4" />
          Practice with Mr. AJ
        </Link>
      </div>

      {/* Course Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {COURSES.map((course) => (
          <button
            key={course.id}
            onClick={() => setActiveCourseId(course.id)}
            className={`text-left p-5 rounded-2xl border transition duration-200 ${
              activeCourseId === course.id
                ? "bg-slate-900 border-amber-500/50 shadow-lg shadow-amber-500/5"
                : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs px-2.5 py-0.5 rounded-full border ${course.badgeColor}`}>
                {course.badge}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {course.completedLessons}/{course.totalLessons} Lessons
              </span>
            </div>
            <h3 className="font-bold text-white text-base">{course.title}</h3>
            <p className="text-xs text-amber-400/80 mt-0.5">{course.hausaTitle}</p>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Progress</span>
                <span className="font-semibold text-white">{course.progress}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-amber-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Active Course Curriculum Detail */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-white">{activeCourse.title}</h2>
            <p className="text-sm text-slate-400 mt-1">Instructor: {activeCourse.instructor}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm px-4 py-2 rounded-xl transition border border-slate-700">
              <Download className="w-4 h-4 text-amber-400" />
              Download Notes (PDF)
            </button>
            <button className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm px-4 py-2 rounded-xl transition">
              <PlayCircle className="w-4 h-4" />
              Resume Lesson
            </button>
          </div>
        </div>

        {/* Modules List */}
        <div className="mt-6 space-y-6">
          {activeCourse.modules.map((mod, modIdx) => (
            <div key={modIdx} className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-5">
              <h4 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                {mod.title}
              </h4>
              <div className="space-y-2">
                {mod.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className={`flex items-center justify-between p-3.5 rounded-lg border transition ${
                      lesson.current
                        ? "bg-amber-500/10 border-amber-500/40 text-white"
                        : "bg-slate-900/40 border-slate-800/60 text-slate-300 hover:bg-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {lesson.done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : lesson.current ? (
                        <PlayCircle className="w-5 h-5 text-amber-400 animate-pulse shrink-0" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-slate-700 shrink-0" />
                      )}
                      <div>
                        <p className="text-sm font-medium">{lesson.title}</p>
                        <span className="text-xs text-slate-500">{lesson.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {lesson.audio && (
                        <span className="inline-flex items-center gap-1 text-[11px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                          <Volume2 className="w-3 h-3 text-amber-400" />
                          Audio
                        </span>
                      )}
                      <button className="text-xs text-amber-400 hover:text-amber-300 font-semibold px-2 py-1">
                        {lesson.done ? "Rewatch" : lesson.current ? "Start Now" : "Locked"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}