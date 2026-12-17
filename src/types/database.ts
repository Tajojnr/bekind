export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'applicant' | 'student' | 'instructor' | 'admin' | 'super_admin';
export type ApplicationStatus = 'draft' | 'submitted' | 'under_review' | 'accepted' | 'rejected' | 'enrolled';
export type PaymentStatus = 'pending' | 'successful' | 'failed' | 'refunded' | 'abandoned';
export type LessonType = 'video' | 'audio' | 'reading' | 'quiz' | 'live_session';
export type EnrollmentStatus = 'active' | 'completed' | 'suspended' | 'cancelled';
export type CertificateStatus = 'issued' | 'revoked';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          first_name: string;
          last_name: string;
          arabic_name: string | null;
          phone_number: string | null;
          avatar_url: string | null;
          role: UserRole;
          bio: string | null;
          date_of_birth: string | null;
          country: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          first_name: string;
          last_name: string;
          arabic_name?: string | null;
          phone_number?: string | null;
          avatar_url?: string | null;
          role?: UserRole;
          bio?: string | null;
          date_of_birth?: string | null;
          country?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
        Relationships: [];
      };
      programmes: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          arabic_title: string | null;
          level: string;
          tuition_fee: number;
          currency: string;
          duration_weeks: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string | null;
          arabic_title?: string | null;
          level: string;
          tuition_fee?: number;
          currency?: string;
          duration_weeks?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['programmes']['Insert']>;
        Relationships: [];
      };
      applications: {
        Row: {
          id: string;
          user_id: string;
          programme_id: string;
          status: ApplicationStatus;
          arabic_proficiency_level: string | null;
          quran_memorisation_level: string | null;
          target_goals: string | null;
          supporting_documents: Json;
          rejection_reason: string | null;
          reviewed_by: string | null;
          reviewed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          programme_id: string;
          status?: ApplicationStatus;
          arabic_proficiency_level?: string | null;
          quran_memorisation_level?: string | null;
          target_goals?: string | null;
          supporting_documents?: Json;
          rejection_reason?: string | null;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['applications']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "applications_programme_id_fkey";
            columns: ["programme_id"];
            isOneToOne: false;
            referencedRelation: "programmes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "applications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      courses: {
        Row: {
          id: string;
          programme_id: string | null;
          instructor_id: string | null;
          title: string;
          slug: string;
          summary: string | null;
          thumbnail_url: string | null;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          programme_id?: string | null;
          instructor_id?: string | null;
          title: string;
          slug: string;
          summary?: string | null;
          thumbnail_url?: string | null;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['courses']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "courses_programme_id_fkey";
            columns: ["programme_id"];
            isOneToOne: false;
            referencedRelation: "programmes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "courses_instructor_id_fkey";
            columns: ["instructor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      modules: {
        Row: {
          id: string;
          course_id: string;
          title: string;
          arabic_title: string | null;
          description: string | null;
          sort_order: number;
          is_locked_until_previous: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          course_id: string;
          title: string;
          arabic_title?: string | null;
          description?: string | null;
          sort_order?: number;
          is_locked_until_previous?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['modules']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "modules_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          }
        ];
      };
      lessons: {
        Row: {
          id: string;
          module_id: string;
          title: string;
          arabic_title: string | null;
          content_type: LessonType;
          content_url: string | null;
          body_content: string | null;
          duration_minutes: number;
          sort_order: number;
          success_tips: Json;
          passing_score: number;
          is_free_preview: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          module_id: string;
          title: string;
          arabic_title?: string | null;
          content_type?: LessonType;
          content_url?: string | null;
          body_content?: string | null;
          duration_minutes?: number;
          sort_order?: number;
          success_tips?: Json;
          passing_score?: number;
          is_free_preview?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['lessons']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "lessons_module_id_fkey";
            columns: ["module_id"];
            isOneToOne: false;
            referencedRelation: "modules";
            referencedColumns: ["id"];
          }
        ];
      };
      enrollments: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          status: EnrollmentStatus;
          progress_percent: number;
          enrolled_at: string;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          course_id: string;
          status?: EnrollmentStatus;
          progress_percent?: number;
          enrolled_at?: string;
          completed_at?: string | null;
        };
        Update: Partial<Database['public']['Tables']['enrollments']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "enrollments_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "enrollments_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          }
        ];
      };
      lesson_progress: {
        Row: {
          id: string;
          enrollment_id: string;
          lesson_id: string;
          is_completed: boolean;
          completed_at: string | null;
          watch_time_seconds: number;
          quiz_score: number | null;
          last_accessed_at: string;
        };
        Insert: {
          id?: string;
          enrollment_id: string;
          lesson_id: string;
          is_completed?: boolean;
          completed_at?: string | null;
          watch_time_seconds?: number;
          quiz_score?: number | null;
          last_accessed_at?: string;
        };
        Update: Partial<Database['public']['Tables']['lesson_progress']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "lesson_progress_enrollment_id_fkey";
            columns: ["enrollment_id"];
            isOneToOne: false;
            referencedRelation: "enrollments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey";
            columns: ["lesson_id"];
            isOneToOne: false;
            referencedRelation: "lessons";
            referencedColumns: ["id"];
          }
        ];
      };
      quiz_questions: {
        Row: {
          id: string;
          lesson_id: string;
          question_text: string;
          question_arabic: string | null;
          options: Json;
          correct_option_index: number;
          explanation: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          lesson_id: string;
          question_text: string;
          question_arabic?: string | null;
          options: Json;
          correct_option_index: number;
          explanation?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['quiz_questions']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "quiz_questions_lesson_id_fkey";
            columns: ["lesson_id"];
            isOneToOne: false;
            referencedRelation: "lessons";
            referencedColumns: ["id"];
          }
        ];
      };
      quiz_attempts: {
        Row: {
          id: string;
          enrollment_id: string;
          lesson_id: string;
          answers: Json;
          score_percent: number;
          passed: boolean;
          time_taken_seconds: number;
          attempted_at: string;
        };
        Insert: {
          id?: string;
          enrollment_id: string;
          lesson_id: string;
          answers: Json;
          score_percent: number;
          passed: boolean;
          time_taken_seconds?: number;
          attempted_at?: string;
        };
        Update: Partial<Database['public']['Tables']['quiz_attempts']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_enrollment_id_fkey";
            columns: ["enrollment_id"];
            isOneToOne: false;
            referencedRelation: "enrollments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "quiz_attempts_lesson_id_fkey";
            columns: ["lesson_id"];
            isOneToOne: false;
            referencedRelation: "lessons";
            referencedColumns: ["id"];
          }
        ];
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          reference: string;
          amount: number;
          currency: string;
          gateway: string;
          status: PaymentStatus;
          programme_id: string | null;
          metadata: Json;
          gateway_response: Json;
          paid_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          reference: string;
          amount: number;
          currency?: string;
          gateway?: string;
          status?: PaymentStatus;
          programme_id?: string | null;
          metadata?: Json;
          gateway_response?: Json;
          paid_at?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['transactions']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "transactions_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "transactions_programme_id_fkey";
            columns: ["programme_id"];
            isOneToOne: false;
            referencedRelation: "programmes";
            referencedColumns: ["id"];
          }
        ];
      };
      certificates: {
        Row: {
          id: string;
          certificate_number: string;
          user_id: string;
          course_id: string;
          programme_id: string | null;
          grade: string | null;
          issue_date: string;
          qr_code_payload: string;
          pdf_storage_path: string | null;
          status: CertificateStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          certificate_number: string;
          user_id: string;
          course_id: string;
          programme_id?: string | null;
          grade?: string | null;
          issue_date?: string;
          qr_code_payload: string;
          pdf_storage_path?: string | null;
          status?: CertificateStatus;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['certificates']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "certificates_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "certificates_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "certificates_programme_id_fkey";
            columns: ["programme_id"];
            isOneToOne: false;
            referencedRelation: "programmes";
            referencedColumns: ["id"];
          }
        ];
      };
      ai_conversations: {
        Row: {
          id: string;
          user_id: string;
          course_id: string | null;
          title: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          course_id?: string | null;
          title?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['ai_conversations']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "ai_conversations_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "ai_conversations_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          }
        ];
      };
      ai_messages: {
        Row: {
          id: string;
          conversation_id: string;
          role: string;
          content: string;
          referenced_lesson_ids: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          role: string;
          content: string;
          referenced_lesson_ids?: string[];
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['ai_messages']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey";
            columns: ["conversation_id"];
            isOneToOne: false;
            referencedRelation: "ai_conversations";
            referencedColumns: ["id"];
          }
        ];
      };
      audit_logs: {
        Row: {
          id: string;
          actor_id: string | null;
          action: string;
          resource_type: string;
          resource_id: string | null;
          metadata: Json;
          ip_address: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          actor_id?: string | null;
          action: string;
          resource_type: string;
          resource_id?: string | null;
          metadata?: Json;
          ip_address?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['audit_logs']['Insert']>;
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey";
            columns: ["actor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      user_role: UserRole;
      application_status: ApplicationStatus;
      payment_status: PaymentStatus;
      lesson_type: LessonType;
      enrollment_status: EnrollmentStatus;
      certificate_status: CertificateStatus;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// ---------------------------------------------
// Convenience row-type aliases
// ---------------------------------------------
export type ProfileRow = Database['public']['Tables']['profiles']['Row'];
export type ProgrammeRow = Database['public']['Tables']['programmes']['Row'];
export type ApplicationRow = Database['public']['Tables']['applications']['Row'];
export type CourseRow = Database['public']['Tables']['courses']['Row'];
export type ModuleRow = Database['public']['Tables']['modules']['Row'];
export type LessonRow = Database['public']['Tables']['lessons']['Row'];
export type EnrollmentRow = Database['public']['Tables']['enrollments']['Row'];
export type LessonProgressRow = Database['public']['Tables']['lesson_progress']['Row'];
export type QuizQuestionRow = Database['public']['Tables']['quiz_questions']['Row'];
export type QuizAttemptRow = Database['public']['Tables']['quiz_attempts']['Row'];
export type TransactionRow = Database['public']['Tables']['transactions']['Row'];
export type CertificateRow = Database['public']['Tables']['certificates']['Row'];
export type AiConversationRow = Database['public']['Tables']['ai_conversations']['Row'];
export type AiMessageRow = Database['public']['Tables']['ai_messages']['Row'];
export type AuditLogRow = Database['public']['Tables']['audit_logs']['Row'];

// ---------------------------------------------
// Convenience Insert / Update aliases (optional)
// ---------------------------------------------
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];