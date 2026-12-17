"use client";

import React, { useState } from "react";
import { CheckCircle, CheckCircle2, Sparkles } from "lucide-react";

interface CompleteLessonButtonProps {
  lessonId: string | number;
  initialCompleted?: boolean;
  onComplete?: () => void;
}

export function CompleteLessonButton({ lessonId, initialCompleted = false, onComplete }: CompleteLessonButtonProps) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [loading, setLoading] = useState(false);

  const handleToggle = () => {
    setLoading(true);
    setTimeout(() => {
      const nextState = !completed;
      setCompleted(nextState);
      setLoading(false);
      if (nextState && onComplete) {
        onComplete();
      }
    }, 400);
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition shadow-lg ${
        completed
          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
          : "bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-500/20"
      }`}
    >
      {completed ? (
        <>
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Lesson Completed! (An Kammala)
        </>
      ) : (
        <>
          <Sparkles className="w-4 h-4 text-slate-950" />
          Mark as Complete (Na Gama)
        </>
      )}
    </button>
  );
}

export default CompleteLessonButton;