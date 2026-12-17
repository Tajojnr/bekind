import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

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

    const { lessonId, courseId } = await request.json();

    if (!lessonId || !courseId) {
      return NextResponse.json({ error: "Missing lessonId or courseId" }, { status: 400 });
    }

    // 2. Resolve or create user's active enrollment for this course
    let { data: enrollment } = await supabase
      .from("enrollments")
      .select("id, progress_percent")
      .eq("user_id", user.id)
      .eq("course_id", courseId)
      .maybeSingle();

    if (!enrollment) {
      // Auto-enroll active student if record is missing
      const { data: newEnroll, error: enrollError } = await supabase
        .from("enrollments")
        .insert({
          user_id: user.id,
          course_id: courseId,
          status: "active",
          progress_percent: 0,
        })
        .select("id, progress_percent")
        .single();

      if (enrollError || !newEnroll) {
        return NextResponse.json({ error: "Failed to create enrollment" }, { status: 500 });
      }
      enrollment = newEnroll;
    }

    // 3. Upsert lesson_progress row (Triggers automated recalculation in DB)
    const { error: progressError } = await supabase.from("lesson_progress").upsert(
      {
        enrollment_id: enrollment.id,
        lesson_id: lessonId,
        is_completed: true,
        completed_at: new Date().toISOString(),
        last_accessed_at: new Date().toISOString(),
      },
      { onConflict: "enrollment_id,lesson_id" }
    );

    if (progressError) {
      return NextResponse.json({ error: progressError.message }, { status: 500 });
    }

    // 4. Fetch updated progress percentage auto-computed by DB trigger
    const { data: updatedEnrollment } = await supabase
      .from("enrollments")
      .select("progress_percent, status")
      .eq("id", enrollment.id)
      .single();

    return NextResponse.json({
      success: true,
      progressPercent: updatedEnrollment?.progress_percent || 0,
      status: updatedEnrollment?.status || "active",
    });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : "Error updating progress";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}