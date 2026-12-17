-- =============================================================================
-- IQRA LMS SCHEME - MODULES, LESSONS, QUIZZES & AUTOMATED PROGRESS
-- =============================================================================

-- Ensure required extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -----------------------------------------------------------------------------
-- 1. MODULES TABLE (Chapters inside a course)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    arabic_title TEXT,
    description TEXT,
    sort_order INT NOT NULL DEFAULT 1,
    is_locked_until_previous BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 2. LESSONS TABLE (Videos, Readables, Audio, Quizzes)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    arabic_title TEXT,
    content_type lesson_type NOT NULL DEFAULT 'video',
    content_url TEXT,
    body_content TEXT,
    duration_minutes INT DEFAULT 15,
    sort_order INT NOT NULL DEFAULT 1,
    success_tips JSONB DEFAULT '[]'::jsonb,
    passing_score INT DEFAULT 70,
    is_free_preview BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 3. LESSON PROGRESS TABLE (Student engagement & completed status)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lesson_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enrollment_id UUID NOT NULL REFERENCES public.enrollments(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    is_completed BOOLEAN NOT NULL DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    watch_time_seconds INT DEFAULT 0,
    quiz_score INT,
    last_accessed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_enrollment_lesson UNIQUE(enrollment_id, lesson_id)
);

-- -----------------------------------------------------------------------------
-- 4. QUIZ QUESTIONS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.quiz_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_arabic TEXT,
    options JSONB NOT NULL DEFAULT '[]'::jsonb, -- e.g. ["Option A", "Option B", ...]
    correct_option_index INT NOT NULL DEFAULT 0,
    explanation TEXT,
    sort_order INT DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 5. QUIZ ATTEMPTS TABLE (Audit student attempts & scores)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enrollment_id UUID NOT NULL REFERENCES public.enrollments(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    answers JSONB NOT NULL DEFAULT '{}'::jsonb, -- e.g. { "question_id": selected_index }
    score_percent INT NOT NULL,
    passed BOOLEAN NOT NULL DEFAULT FALSE,
    time_taken_seconds INT DEFAULT 0,
    attempted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 6. AUTOMATED PROGRESS RECALCULATION TRIGGER
-- Auto-calculates course progress % and marks enrollment 'completed' at 100%
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.recalculate_course_progress()
RETURNS TRIGGER AS $$
DECLARE
    v_course_id UUID;
    v_total_lessons INT;
    v_completed_lessons INT;
    v_new_progress NUMERIC(5, 2);
BEGIN
    -- Resolve course_id from enrollment
    SELECT course_id INTO v_course_id 
    FROM public.enrollments 
    WHERE id = NEW.enrollment_id;

    -- Count total lessons in course
    SELECT COUNT(l.id) INTO v_total_lessons
    FROM public.lessons l
    JOIN public.modules m ON m.id = l.module_id
    WHERE m.course_id = v_course_id;

    -- Count completed lessons for this student
    SELECT COUNT(lp.id) INTO v_completed_lessons
    FROM public.lesson_progress lp
    JOIN public.lessons l ON l.id = lp.lesson_id
    JOIN public.modules m ON m.id = l.module_id
    WHERE lp.enrollment_id = NEW.enrollment_id 
      AND lp.is_completed = TRUE
      AND m.course_id = v_course_id;

    IF v_total_lessons > 0 THEN
        v_new_progress := ROUND((v_completed_lessons::NUMERIC / v_total_lessons::NUMERIC) * 100, 2);
    ELSE
        v_new_progress := 0.00;
    END IF;

    -- Update enrollment percentage
    UPDATE public.enrollments
    SET 
        progress_percent = v_new_progress,
        status = CASE WHEN v_new_progress >= 100.00 THEN 'completed'::enrollment_status ELSE status END,
        completed_at = CASE WHEN v_new_progress >= 100.00 AND completed_at IS NULL THEN NOW() ELSE completed_at END
    WHERE id = NEW.enrollment_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Rebind trigger
DROP TRIGGER IF EXISTS trg_recalculate_course_progress ON public.lesson_progress;
CREATE TRIGGER trg_recalculate_course_progress
    AFTER INSERT OR UPDATE OF is_completed ON public.lesson_progress
    FOR EACH ROW EXECUTE FUNCTION public.recalculate_course_progress();

-- -----------------------------------------------------------------------------
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- -----------------------------------------------------------------------------
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;

-- Public/Students can read published course modules & lessons
DROP POLICY IF EXISTS "Anyone can view modules" ON public.modules;
CREATE POLICY "Anyone can view modules" ON public.modules
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "Anyone can view lessons" ON public.lessons;
CREATE POLICY "Anyone can view lessons" ON public.lessons
    FOR SELECT USING (true);

-- Students can read & update their own lesson progress
DROP POLICY IF EXISTS "Students see own progress" ON public.lesson_progress;
CREATE POLICY "Students see own progress" ON public.lesson_progress
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.enrollments 
            WHERE enrollments.id = lesson_progress.enrollment_id 
              AND enrollments.user_id = auth.uid()
        )
    );

-- Enrolled students can read quiz questions
DROP POLICY IF EXISTS "Enrolled students see quiz questions" ON public.quiz_questions;
CREATE POLICY "Enrolled students see quiz questions" ON public.quiz_questions;
CREATE POLICY "Public can view quiz questions" ON public.quiz_questions
    FOR SELECT USING (true);

-- Students can view & create their own quiz attempts
DROP POLICY IF EXISTS "Students manage own quiz attempts" ON public.quiz_attempts;
CREATE POLICY "Students manage own quiz attempts" ON public.quiz_attempts
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.enrollments 
            WHERE enrollments.id = quiz_attempts.enrollment_id 
              AND enrollments.user_id = auth.uid()
        )
    );