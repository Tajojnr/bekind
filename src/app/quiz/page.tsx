// src/app/quiz/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BEKIND_PLACEMENT_QUESTIONS,
  QuizQuestion,
} from "@/lib/quiz/bekind-question-bank";

type AvatarEmotion = "welcome" | "neutral" | "thinking" | "excited" | "sad";

export default function PlacementQuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [emotion, setEmotion] = useState<AvatarEmotion>("welcome");

  const question: QuizQuestion = BEKIND_PLACEMENT_QUESTIONS[currentIndex];
  const progressPercent = Math.round(
    ((currentIndex + (isAnswered ? 1 : 0)) /
      BEKIND_PLACEMENT_QUESTIONS.length) *
      100
  );

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === question.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setEmotion("excited");
    } else {
      setEmotion("sad");
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < BEKIND_PLACEMENT_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setEmotion("neutral");
    } else {
      setIsFinished(true);
      setEmotion(score >= 7 ? "excited" : "welcome");
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
    setEmotion("welcome");
  };

  const getPlacementRecommendation = () => {
    if (score <= 4) {
      return {
        level: "Month 1: First Steps in English",
        focus: "Alphabet, Phonics, Letters vs. Sounds & Sound Recognition",
        badge: "Beginner Level 1",
        color: "text-amber-300",
      };
    } else if (score <= 7) {
      return {
        level: "Month 2: Building English",
        focus: "Blending Sounds, Everyday Vocabulary & Simple Sentences",
        badge: "Foundation Level 2",
        color: "text-blue-300",
      };
    } else {
      return {
        level: "Month 3: Using English & Fluency",
        focus: "Greetings, Self-Introduction, Polite Requests & Everyday Conversations",
        badge: "Upper Foundation",
        color: "text-emerald-300",
      };
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col selection:bg-slate-300 selection:text-slate-900">
      {/* Top Navigation */}
      <header className="border-b border-slate-800/80 bg-[#07090e]/90 backdrop-blur-md px-4 sm:px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="relative w-8 h-8 rounded-full overflow-hidden shrink-0">
              <Image
                src="/logo.webp"
                alt="Be-Kind Logo"
                fill
                className="object-cover"
              />
            </span>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-white">
              BE-KIND ACADEMY
            </span>
          </Link>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
            Free Placement Assessment
          </span>
        </div>
      </header>

      {/* Main Assessment Container */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-8 sm:py-12 flex flex-col justify-center">
        {!isFinished ? (
          <div className="space-y-6">
            {/* Progress Bar & Header */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
                <span>
                  Question {currentIndex + 1} of{" "}
                  {BEKIND_PLACEMENT_QUESTIONS.length}
                </span>
                <span>{progressPercent}% Complete</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-slate-400 via-slate-100 to-white transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Teacher Mustapha Speech Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0f141f] border border-slate-800 flex items-start gap-4 shadow-xl">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-slate-600 bg-slate-800 shrink-0 shadow-md">
                <Image
                  src={`/avatar/${emotion}.png`}
                  alt="Teacher Mustapha"
                  fill
                  className="object-cover transition-all duration-200"
                  priority
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-white">
                    Teacher Mustapha
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-medium border border-slate-700">
                    {question.category}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-100 leading-snug">
                  {question.question}
                </h2>
              </div>
            </div>

            {/* Answer Options */}
            <div className="grid gap-3">
              {question.options.map((option, idx) => {
                let btnStyle =
                  "border-slate-800 bg-[#0d111a] hover:border-slate-600 text-slate-200";

                if (isAnswered) {
                  if (idx === question.correctIndex) {
                    btnStyle =
                      "border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold";
                  } else if (idx === selectedOption) {
                    btnStyle =
                      "border-rose-500 bg-rose-950/40 text-rose-200 font-semibold";
                  } else {
                    btnStyle = "border-slate-800/60 bg-[#0d111a]/40 opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`p-4 rounded-xl border text-left text-sm sm:text-base transition flex items-center justify-between active:scale-[0.99] ${btnStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && idx === question.correctIndex && (
                      <span className="text-emerald-400 font-bold">✓</span>
                    )}
                    {isAnswered &&
                      idx === selectedOption &&
                      idx !== question.correctIndex && (
                        <span className="text-rose-400 font-bold">✗</span>
                      )}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Next Button */}
            {isAnswered && (
              <div className="p-4 rounded-xl bg-[#121622] border border-slate-700/80 animate-in fade-in duration-200">
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  💡 <strong className="text-white">Explanation:</strong>{" "}
                  {question.explanation}
                </p>
                <button
                  onClick={handleNext}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-slate-100 via-white to-slate-200 text-slate-950 font-extrabold text-sm shadow-md hover:brightness-110 active:scale-95 transition"
                >
                  {currentIndex + 1 < BEKIND_PLACEMENT_QUESTIONS.length
                    ? "Next Question →"
                    : "See Your Placement Result →"}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Final Results Screen */
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0f141f] border border-slate-700/80 text-center shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-slate-600 bg-slate-800 shadow-lg">
              <Image
                src={`/avatar/${emotion}.png`}
                alt="Teacher Mustapha"
                fill
                className="object-cover"
              />
            </div>

            <span className="inline-block px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 mb-2">
              Assessment Completed
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Score: {score} / {BEKIND_PLACEMENT_QUESTIONS.length}
            </h2>

            {/* Recommendation Box */}
            <div className="mt-6 p-5 rounded-2xl bg-[#090d14] border border-slate-800 text-left">
              <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Recommended Starting Point
              </span>
              <div
                className={`text-lg sm:text-xl font-black mt-1 ${
                  getPlacementRecommendation().color
                }`}
              >
                {getPlacementRecommendation().level}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                🎯 <strong className="text-white">Focus:</strong>{" "}
                {getPlacementRecommendation().focus}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={`https://wa.me/2340000000000?text=Hello%20Teacher%20Mustapha,%20I%20completed%20the%20placement%20test%20with%20a%20score%20of%20${score}/10.%20My%20recommended%20level%20is:%20${encodeURIComponent(
                  getPlacementRecommendation().level
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-slate-100 via-white to-slate-200 text-slate-950 font-extrabold text-sm shadow-xl hover:brightness-110 active:scale-95 transition"
              >
                Enroll in {getPlacementRecommendation().badge} via WhatsApp →
              </a>

              <button
                onClick={handleRestart}
                className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition"
              >
                ↺ Retake Level Assessment
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}