import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

type QuizQuestionRow = Database["public"]["Tables"]["quiz_questions"]["Row"];

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    // 1. Authenticate user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const { lessonId, courseId, userAnswers, timeTakenSeconds } = await request.json();

    if (!lessonId || !courseId || !userAnswers) {
      return NextResponse.json({ error: "Missing required submission fields" }, { status: 400 });
    }

    // 2. Fetch official quiz questions and passing score for this lesson
    const { data: lessonData } = await supabase
      .from("lessons")
      .select("passing_score")
      .eq("id", lessonId)
      .maybeSingle();

    const passingScore = lessonData?.passing_score || 70;

    const { data: questionsData } = await supabase
      .from("quiz_questions")
      .select("*")
      .eq("lesson_id", lessonId)
      .order("sort_order", { ascending: true });

    const questions = (questionsData as QuizQuestionRow[]) || [];

    if (questions.length === 0) {
      return NextResponse.json({ error: "No questions found for this quiz" }, { status: 400 });
    }

    // 3. Grade answers on server
    let correctCount = 0;
    const feedbackDetails: Array<{
      questionId: string;
      isCorrect: boolean;
      userSelected: number;
      correctOptionIndex: number;
      explanation: string | null;
    }> = [];

    questions.forEach((q) => {
      const selectedOption = userAnswers[q.id];
      const isCorrect = selectedOption === q.correct_option_index;

      if (isCorrect) {
        correctCount += 1;
      }

      feedbackDetails.push({
        questionId: q.id,
        isCorrect,
        userSelected: selectedOption,
        correctOptionIndex: q.correct_option_index,
        explanation: q.explanation,
      });
    });

    const scorePercent = Math.round((correctCount / questions.length) * 100);
    const passed = scorePercent >= passingScore;

    // 4. Resolve user enrollment
    let { data: enrollment } = await supabase
      .from("enrollments")
      .select("id")
      .eq("user_id", user.id)
      .eq("course_id", courseId)
      .maybeSingle();

    if (!enrollment) {
      const { data: newEnroll } = await supabase
        .from("enrollments")
        .insert({
          user_id: user.id,
          course_id: courseId,
          status: "active",
          progress_percent: 0,
        })
        .select("id")
        .single();
      enrollment = newEnroll;
    }

    if (enrollment) {
      // 5. Record attempt in quiz_attempts audit table
      await supabase.from("quiz_attempts").insert({
        enrollment_id: enrollment.id,
        lesson_id: lessonId,
        answers: userAnswers,
        score_percent: scorePercent,
        passed,
        time_taken_seconds: timeTakenSeconds || 0,
      });

      // 6. If passed, mark lesson complete in lesson_progress (triggers DB progress recalculation)
      if (passed) {
        await supabase.from("lesson_progress").upsert(
          {
            enrollment_id: enrollment.id,
            lesson_id: lessonId,
            is_completed: true,
            quiz_score: scorePercent,
            completed_at: new Date().toISOString(),
            last_accessed_at: new Date().toISOString(),
          },
          { onConflict: "enrollment_id,lesson_id" }
        );
      }
    }

    return NextResponse.json({
      success: true,
      scorePercent,
      passed,
      passingScore,
      correctCount,
      totalQuestions: questions.length,
      feedbackDetails,
    });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : "Error grading quiz";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}