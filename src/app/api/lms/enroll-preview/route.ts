import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const { courseSlug } = await request.json();

    const { data: courseData } = await supabase
      .from("courses")
      .select("id")
      .or(`slug.eq.${courseSlug},slug.eq.${courseSlug}-101`)
      .maybeSingle();

    if (!courseData) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Provision enrollment
    const { data: enrollment, error } = await supabase
      .from("enrollments")
      .upsert(
        {
          user_id: user.id,
          course_id: courseData.id,
          status: "active",
          progress_percent: 0,
        },
        { onConflict: "user_id,course_id" }
      )
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Also upgrade profile role to student
    await supabase.from("profiles").update({ role: "student" }).eq("id", user.id);

    return NextResponse.json({ success: true, enrollment });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Enrollment error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}