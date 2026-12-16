export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      ai_content_reports: {
        Row: {
          content: string
          created_at: string
          details: string | null
          id: string
          reason: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          details?: string | null
          id?: string
          reason: string
          source: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          details?: string | null
          id?: string
          reason?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      assistant_jobs: {
        Row: {
          created_at: string
          expires_at: string
          response_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          response_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          response_id?: string
          user_id?: string
        }
        Relationships: []
      }
      attendance_records: {
        Row: {
          class_date: string
          created_at: string
          id: string
          note: string | null
          status: string
          subject_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          class_date: string
          created_at?: string
          id?: string
          note?: string | null
          status?: string
          subject_id: string
          user_id?: string
        }
        Update: {
          class_date?: string
          created_at?: string
          id?: string
          note?: string | null
          status?: string
          subject_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_records_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_connections: {
        Row: {
          account_email: string | null
          created_at: string
          id: string
          last_sync_at: string | null
          provider: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_email?: string | null
          created_at?: string
          id?: string
          last_sync_at?: string | null
          provider: string
          status?: string
          user_id?: string
        }
        Update: {
          account_email?: string | null
          created_at?: string
          id?: string
          last_sync_at?: string | null
          provider?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      calendar_events: {
        Row: {
          created_at: string
          ends_at: string | null
          external_id: string | null
          id: string
          kind: string
          location: string | null
          source: string
          starts_at: string
          subject_id: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string | null
          external_id?: string | null
          id?: string
          kind?: string
          location?: string | null
          source?: string
          starts_at: string
          subject_id?: string | null
          title: string
          user_id?: string
        }
        Update: {
          created_at?: string
          ends_at?: string | null
          external_id?: string | null
          id?: string
          kind?: string
          location?: string | null
          source?: string
          starts_at?: string
          subject_id?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_events_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_checkins: {
        Row: {
          checkin_date: string
          completed_plan: string | null
          created_at: string
          focus_rating: number | null
          hardest_subject_id: string | null
          id: string
          pending_note: string | null
          studied_minutes: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checkin_date?: string
          completed_plan?: string | null
          created_at?: string
          focus_rating?: number | null
          hardest_subject_id?: string | null
          id?: string
          pending_note?: string | null
          studied_minutes?: number | null
          user_id?: string
        }
        Update: {
          checkin_date?: string
          completed_plan?: string | null
          created_at?: string
          focus_rating?: number | null
          hardest_subject_id?: string | null
          id?: string
          pending_note?: string | null
          studied_minutes?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_checkins_hardest_subject_id_fkey"
            columns: ["hardest_subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_topics: {
        Row: {
          exam_id: string
          topic_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          exam_id: string
          topic_id: string
          user_id?: string
        }
        Update: {
          exam_id?: string
          topic_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exam_topics_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_topics_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      exams: {
        Row: {
          content: string | null
          created_at: string
          exam_at: string
          id: string
          kind: string
          subject_id: string | null
          title: string
          updated_at: string
          user_id: string
          weight: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          exam_at: string
          id?: string
          kind?: string
          subject_id?: string | null
          title: string
          updated_at?: string
          user_id?: string
          weight?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          exam_at?: string
          id?: string
          kind?: string
          subject_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          weight?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "exams_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      focus_sessions: {
        Row: {
          actual_minutes: number | null
          created_at: string
          ended_at: string | null
          id: string
          plan_session_id: string | null
          planned_minutes: number
          started_at: string
          status: string
          subject_id: string | null
          topic_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_minutes?: number | null
          created_at?: string
          ended_at?: string | null
          id?: string
          plan_session_id?: string | null
          planned_minutes?: number
          started_at?: string
          status?: string
          subject_id?: string | null
          topic_id?: string | null
          user_id?: string
        }
        Update: {
          actual_minutes?: number | null
          created_at?: string
          ended_at?: string | null
          id?: string
          plan_session_id?: string | null
          planned_minutes?: number
          started_at?: string
          status?: string
          subject_id?: string | null
          topic_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "focus_sessions_plan_session_fk"
            columns: ["plan_session_id"]
            isOneToOne: false
            referencedRelation: "plan_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "focus_sessions_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "focus_sessions_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      goals: {
        Row: {
          active: boolean
          created_at: string
          id: string
          metric: string
          period: string
          subject_id: string | null
          target: number
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          metric?: string
          period?: string
          subject_id?: string | null
          target: number
          title: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          metric?: string
          period?: string
          subject_id?: string | null
          target?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goals_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      grades: {
        Row: {
          created_at: string
          exam_id: string | null
          graded_on: string
          id: string
          max_score: number
          score: number
          subject_id: string
          term: string | null
          title: string
          user_id: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exam_id?: string | null
          graded_on?: string
          id?: string
          max_score?: number
          score: number
          subject_id: string
          term?: string | null
          title: string
          user_id?: string
          weight?: number
        }
        Update: {
          created_at?: string
          exam_id?: string | null
          graded_on?: string
          id?: string
          max_score?: number
          score?: number
          subject_id?: string
          term?: string | null
          title?: string
          user_id?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "grades_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grades_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          classes: boolean
          daily_summary: boolean
          enabled: boolean
          exams: boolean
          goals: boolean
          monthly_summary: boolean
          overdue: boolean
          quiet_end: string
          quiet_start: string
          study_sessions: boolean
          tasks: boolean
          updated_at: string
          user_id: string
          weekly_summary: boolean
        }
        ComputedFields: never
        Insert: {
          classes?: boolean
          daily_summary?: boolean
          enabled?: boolean
          exams?: boolean
          goals?: boolean
          monthly_summary?: boolean
          overdue?: boolean
          quiet_end?: string
          quiet_start?: string
          study_sessions?: boolean
          tasks?: boolean
          updated_at?: string
          user_id?: string
          weekly_summary?: boolean
        }
        Update: {
          classes?: boolean
          daily_summary?: boolean
          enabled?: boolean
          exams?: boolean
          goals?: boolean
          monthly_summary?: boolean
          overdue?: boolean
          quiet_end?: string
          quiet_start?: string
          study_sessions?: boolean
          tasks?: boolean
          updated_at?: string
          user_id?: string
          weekly_summary?: boolean
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          category: string
          created_at: string
          dedupe_key: string | null
          dismissed_at: string | null
          id: string
          link: string | null
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          category?: string
          created_at?: string
          dedupe_key?: string | null
          dismissed_at?: string | null
          id?: string
          link?: string | null
          read_at?: string | null
          title: string
          user_id?: string
        }
        Update: {
          body?: string | null
          category?: string
          created_at?: string
          dedupe_key?: string | null
          dismissed_at?: string | null
          id?: string
          link?: string | null
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      ordys_account_deletion_reservations: {
        Row: {
          processing_token: string | null
          processing_until: string | null
          reserved_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          processing_token?: string | null
          processing_until?: string | null
          reserved_at?: string
          user_id: string
        }
        Update: {
          processing_token?: string | null
          processing_until?: string | null
          reserved_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ordys_admin_account_controls: {
        Row: {
          changed_at: string
          changed_by: string | null
          operation_previous_status: string | null
          operation_started_at: string | null
          operation_token: string | null
          reason: string
          status: string
          suspension_marker: string | null
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          operation_previous_status?: string | null
          operation_started_at?: string | null
          operation_token?: string | null
          reason: string
          status: string
          suspension_marker?: string | null
          target_user_id: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          operation_previous_status?: string | null
          operation_started_at?: string | null
          operation_token?: string | null
          reason?: string
          status?: string
          suspension_marker?: string | null
          target_user_id?: string
        }
        Relationships: []
      }
      ordys_admin_audit: {
        Row: {
          action: string
          actor_user_id: string | null
          event_id: string
          metadata: NonNullable<Json>
          occurred_at: string
          reason: string | null
          target_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          event_id?: string
          metadata?: NonNullable<Json>
          occurred_at?: string
          reason?: string | null
          target_user_id?: string | null
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          event_id?: string
          metadata?: NonNullable<Json>
          occurred_at?: string
          reason?: string | null
          target_user_id?: string | null
        }
        Relationships: []
      }
      ordys_admin_roles: {
        Row: {
          granted_at: string
          granted_by: string | null
          revoked_at: string | null
          revoked_by: string | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string
          granted_by?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          role: string
          user_id: string
        }
        Update: {
          granted_at?: string
          granted_by?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      ordys_ai_access_assurance: {
        Row: {
          age_assurance_expires_at: string | null
          age_assurance_source: string
          age_assurance_status: string
          age_assurance_verified_at: string | null
          age_band: string
          age_evidence_reference: string | null
          ai_safety_policy_version: string | null
          created_at: string
          guardian_consent_at: string | null
          guardian_consent_expires_at: string | null
          guardian_consent_policy_version: string | null
          guardian_consent_source: string
          guardian_consent_status: string
          guardian_evidence_reference: string | null
          guardian_identity_verified: boolean
          guardian_relationship_verified: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          age_assurance_expires_at?: string | null
          age_assurance_source?: string
          age_assurance_status?: string
          age_assurance_verified_at?: string | null
          age_band?: string
          age_evidence_reference?: string | null
          ai_safety_policy_version?: string | null
          created_at?: string
          guardian_consent_at?: string | null
          guardian_consent_expires_at?: string | null
          guardian_consent_policy_version?: string | null
          guardian_consent_source?: string
          guardian_consent_status?: string
          guardian_evidence_reference?: string | null
          guardian_identity_verified?: boolean
          guardian_relationship_verified?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          age_assurance_expires_at?: string | null
          age_assurance_source?: string
          age_assurance_status?: string
          age_assurance_verified_at?: string | null
          age_band?: string
          age_evidence_reference?: string | null
          ai_safety_policy_version?: string | null
          created_at?: string
          guardian_consent_at?: string | null
          guardian_consent_expires_at?: string | null
          guardian_consent_policy_version?: string | null
          guardian_consent_source?: string
          guardian_consent_status?: string
          guardian_evidence_reference?: string | null
          guardian_identity_verified?: boolean
          guardian_relationship_verified?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ordys_ai_access_audit: {
        Row: {
          actor_type: string
          age_assurance_source: string | null
          age_band: string | null
          age_evidence_reference: string | null
          ai_safety_policy_version: string | null
          decision_reason: string
          event_id: string
          event_type: string
          guardian_consent_policy_version: string | null
          guardian_consent_source: string | null
          guardian_consent_status: string | null
          guardian_evidence_reference: string | null
          occurred_at: string
          user_reference_hash: string
        }
        ComputedFields: never
        Insert: {
          actor_type: string
          age_assurance_source?: string | null
          age_band?: string | null
          age_evidence_reference?: string | null
          ai_safety_policy_version?: string | null
          decision_reason: string
          event_id?: string
          event_type: string
          guardian_consent_policy_version?: string | null
          guardian_consent_source?: string | null
          guardian_consent_status?: string | null
          guardian_evidence_reference?: string | null
          occurred_at?: string
          user_reference_hash: string
        }
        Update: {
          actor_type?: string
          age_assurance_source?: string | null
          age_band?: string | null
          age_evidence_reference?: string | null
          ai_safety_policy_version?: string | null
          decision_reason?: string
          event_id?: string
          event_type?: string
          guardian_consent_policy_version?: string | null
          guardian_consent_source?: string | null
          guardian_consent_status?: string | null
          guardian_evidence_reference?: string | null
          occurred_at?: string
          user_reference_hash?: string
        }
        Relationships: []
      }
      ordys_ai_age_verification_sessions: {
        Row: {
          completed_at: string | null
          created_at: string
          expires_at: string
          id: string
          provider_environment: string
          provider_reference_id: string
          provider_session_id: string | null
          result_method: string | null
          result_status: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          provider_environment?: string
          provider_reference_id: string
          provider_session_id?: string | null
          result_method?: string | null
          result_status?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          provider_environment?: string
          provider_reference_id?: string
          provider_session_id?: string | null
          result_method?: string | null
          result_status?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ordys_billing_checkout_attempts: {
        Row: {
          amount_cents: number
          cancellation_claim_id: string | null
          cancellation_requested_at: string | null
          checkout_url: string | null
          created_at: string
          expires_at: string
          external_reference: string
          id: string
          plan_code: string
          provider_checkout_id: string | null
          provider_customer_id: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          cancellation_claim_id?: string | null
          cancellation_requested_at?: string | null
          checkout_url?: string | null
          created_at?: string
          expires_at?: string
          external_reference: string
          id?: string
          plan_code: string
          provider_checkout_id?: string | null
          provider_customer_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_cents?: number
          cancellation_claim_id?: string | null
          cancellation_requested_at?: string | null
          checkout_url?: string | null
          created_at?: string
          expires_at?: string
          external_reference?: string
          id?: string
          plan_code?: string
          provider_checkout_id?: string | null
          provider_customer_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ordys_billing_checkout_attempts_plan_code_fkey"
            columns: ["plan_code"]
            isOneToOne: false
            referencedRelation: "ordys_billing_plans"
            referencedColumns: ["plan_code"]
          },
        ]
      }
      ordys_billing_payments: {
        Row: {
          amount_cents: number
          billing_type: string | null
          confirmed_at: string | null
          created_at: string
          due_date: string | null
          paid_at: string
          provider_payment_id: string
          provider_subscription_id: string
          refunded_at: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          billing_type?: string | null
          confirmed_at?: string | null
          created_at?: string
          due_date?: string | null
          paid_at?: string
          provider_payment_id: string
          provider_subscription_id: string
          refunded_at?: string | null
          status: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_cents?: number
          billing_type?: string | null
          confirmed_at?: string | null
          created_at?: string
          due_date?: string | null
          paid_at?: string
          provider_payment_id?: string
          provider_subscription_id?: string
          refunded_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      ordys_billing_plans: {
        Row: {
          billing_cycle: string
          created_at: string
          currency: string
          description: string
          enabled: boolean
          plan_code: string
          price_cents: number | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_cycle: string
          created_at?: string
          currency?: string
          description: string
          enabled?: boolean
          plan_code: string
          price_cents?: number | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          billing_cycle?: string
          created_at?: string
          currency?: string
          description?: string
          enabled?: boolean
          plan_code?: string
          price_cents?: number | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      ordys_billing_settings: {
        Row: {
          billing_enabled: boolean
          id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_enabled?: boolean
          id?: number
          updated_at?: string
        }
        Update: {
          billing_enabled?: boolean
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      ordys_billing_subscriptions: {
        Row: {
          amount_cents: number
          billing_cycle: string
          billing_type: string | null
          cancellation_claim_id: string | null
          cancellation_confirmed_at: string | null
          cancellation_requested_at: string | null
          cancelled_at: string | null
          checkout_attempt_id: string | null
          created_at: string
          currency: string
          current_period_end: string | null
          grace_until: string | null
          id: string
          plan_code: string
          provider_checkout_id: string | null
          provider_customer_id: string | null
          provider_status: string | null
          provider_subscription_id: string
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          billing_cycle: string
          billing_type?: string | null
          cancellation_claim_id?: string | null
          cancellation_confirmed_at?: string | null
          cancellation_requested_at?: string | null
          cancelled_at?: string | null
          checkout_attempt_id?: string | null
          created_at?: string
          currency?: string
          current_period_end?: string | null
          grace_until?: string | null
          id?: string
          plan_code: string
          provider_checkout_id?: string | null
          provider_customer_id?: string | null
          provider_status?: string | null
          provider_subscription_id: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_cents?: number
          billing_cycle?: string
          billing_type?: string | null
          cancellation_claim_id?: string | null
          cancellation_confirmed_at?: string | null
          cancellation_requested_at?: string | null
          cancelled_at?: string | null
          checkout_attempt_id?: string | null
          created_at?: string
          currency?: string
          current_period_end?: string | null
          grace_until?: string | null
          id?: string
          plan_code?: string
          provider_checkout_id?: string | null
          provider_customer_id?: string | null
          provider_status?: string | null
          provider_subscription_id?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ordys_billing_subscriptions_checkout_attempt_id_fkey"
            columns: ["checkout_attempt_id"]
            isOneToOne: false
            referencedRelation: "ordys_billing_checkout_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordys_billing_subscriptions_plan_code_fkey"
            columns: ["plan_code"]
            isOneToOne: false
            referencedRelation: "ordys_billing_plans"
            referencedColumns: ["plan_code"]
          },
        ]
      }
      ordys_billing_webhook_events: {
        Row: {
          error_code: string | null
          event_type: string
          processed_at: string | null
          processing_status: string
          provider_customer_id: string | null
          provider_event_id: string
          provider_object_id: string | null
          received_at: string
          retry_payload: Json | null
        }
        ComputedFields: never
        Insert: {
          error_code?: string | null
          event_type: string
          processed_at?: string | null
          processing_status?: string
          provider_customer_id?: string | null
          provider_event_id: string
          provider_object_id?: string | null
          received_at?: string
          retry_payload?: Json | null
        }
        Update: {
          error_code?: string | null
          event_type?: string
          processed_at?: string | null
          processing_status?: string
          provider_customer_id?: string | null
          provider_event_id?: string
          provider_object_id?: string | null
          received_at?: string
          retry_payload?: Json | null
        }
        Relationships: []
      }
      ordys_billing_webhook_inbox: {
        Row: {
          error_code: string | null
          event_payload: NonNullable<Json>
          event_type: string
          external_reference: string | null
          processed_at: string | null
          processing_status: string
          provider_customer_id: string | null
          provider_event_id: string
          provider_object_id: string | null
          provider_subscription_id: string | null
          received_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          error_code?: string | null
          event_payload: NonNullable<Json>
          event_type: string
          external_reference?: string | null
          processed_at?: string | null
          processing_status?: string
          provider_customer_id?: string | null
          provider_event_id: string
          provider_object_id?: string | null
          provider_subscription_id?: string | null
          received_at?: string
          user_id?: string | null
        }
        Update: {
          error_code?: string | null
          event_payload?: NonNullable<Json>
          event_type?: string
          external_reference?: string | null
          processed_at?: string | null
          processing_status?: string
          provider_customer_id?: string | null
          provider_event_id?: string
          provider_object_id?: string | null
          provider_subscription_id?: string | null
          received_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      password_recovery_attempts: {
        Row: {
          email_hash: string
          id: string
          requested_at: string
        }
        ComputedFields: never
        Insert: {
          email_hash: string
          id?: string
          requested_at?: string
        }
        Update: {
          email_hash?: string
          id?: string
          requested_at?: string
        }
        Relationships: []
      }
      plan_sessions: {
        Row: {
          created_at: string
          duration_minutes: number
          exam_id: string | null
          generated: boolean
          id: string
          kind: string
          priority: number
          reason: string | null
          session_date: string
          start_time: string | null
          status: string
          subject_id: string | null
          task_id: string | null
          topic_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_minutes?: number
          exam_id?: string | null
          generated?: boolean
          id?: string
          kind?: string
          priority?: number
          reason?: string | null
          session_date: string
          start_time?: string | null
          status?: string
          subject_id?: string | null
          task_id?: string | null
          topic_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          duration_minutes?: number
          exam_id?: string | null
          generated?: boolean
          id?: string
          kind?: string
          priority?: number
          reason?: string | null
          session_date?: string
          start_time?: string | null
          status?: string
          subject_id?: string | null
          task_id?: string | null
          topic_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_sessions_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_sessions_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_sessions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_sessions_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          attendance_target: number
          birth_date: string | null
          city: string | null
          class_name: string | null
          country: string | null
          course: string | null
          created_at: string
          daily_load_limit_minutes: number
          education_level: string | null
          full_name: string | null
          grade_pass: number
          grade_scale_max: number
          id: string
          realtime_revision: number
          school_name: string | null
          stage: string
          state: string | null
          timezone: string
          updated_at: string
          weekly_study_target_minutes: number
        }
        ComputedFields: never
        Insert: {
          attendance_target?: number
          birth_date?: string | null
          city?: string | null
          class_name?: string | null
          country?: string | null
          course?: string | null
          created_at?: string
          daily_load_limit_minutes?: number
          education_level?: string | null
          full_name?: string | null
          grade_pass?: number
          grade_scale_max?: number
          id?: string
          realtime_revision?: number
          school_name?: string | null
          stage?: string
          state?: string | null
          timezone?: string
          updated_at?: string
          weekly_study_target_minutes?: number
        }
        Update: {
          attendance_target?: number
          birth_date?: string | null
          city?: string | null
          class_name?: string | null
          country?: string | null
          course?: string | null
          created_at?: string
          daily_load_limit_minutes?: number
          education_level?: string | null
          full_name?: string | null
          grade_pass?: number
          grade_scale_max?: number
          id?: string
          realtime_revision?: number
          school_name?: string | null
          stage?: string
          state?: string | null
          timezone?: string
          updated_at?: string
          weekly_study_target_minutes?: number
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_agent?: string | null
          user_id?: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      quiz_answers: {
        Row: {
          attempt_id: string
          correct_answer: string | null
          created_at: string
          explanation: string | null
          given_answer: string | null
          id: string
          is_correct: boolean | null
          options: Json | null
          question: string
          seconds_spent: number | null
          topic_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_id: string
          correct_answer?: string | null
          created_at?: string
          explanation?: string | null
          given_answer?: string | null
          id?: string
          is_correct?: boolean | null
          options?: Json | null
          question: string
          seconds_spent?: number | null
          topic_id?: string | null
          user_id?: string
        }
        Update: {
          attempt_id?: string
          correct_answer?: string | null
          created_at?: string
          explanation?: string | null
          given_answer?: string | null
          id?: string
          is_correct?: boolean | null
          options?: Json | null
          question?: string
          seconds_spent?: number | null
          topic_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "quiz_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_answers_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          correct_count: number | null
          created_at: string
          difficulty: string
          duration_seconds: number | null
          finished_at: string | null
          id: string
          question_count: number
          status: string
          subject_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          correct_count?: number | null
          created_at?: string
          difficulty?: string
          duration_seconds?: number | null
          finished_at?: string | null
          id?: string
          question_count?: number
          status?: string
          subject_id?: string | null
          user_id?: string
        }
        Update: {
          correct_count?: number | null
          created_at?: string
          difficulty?: string
          duration_seconds?: number | null
          finished_at?: string | null
          id?: string
          question_count?: number
          status?: string
          subject_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          completed_at: string | null
          created_at: string
          due_on: string
          id: string
          reason: string | null
          source: string
          status: string
          topic_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          due_on: string
          id?: string
          reason?: string | null
          source?: string
          status?: string
          topic_id: string
          user_id?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          due_on?: string
          id?: string
          reason?: string | null
          source?: string
          status?: string
          topic_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      subject_schedules: {
        Row: {
          created_at: string
          end_time: string
          id: string
          room: string | null
          start_time: string
          subject_id: string
          user_id: string
          weekday: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_time: string
          id?: string
          room?: string | null
          start_time: string
          subject_id: string
          user_id?: string
          weekday: number
        }
        Update: {
          created_at?: string
          end_time?: string
          id?: string
          room?: string | null
          start_time?: string
          subject_id?: string
          user_id?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: "subject_schedules_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      subjects: {
        Row: {
          archived: boolean
          attendance_goal: number | null
          color: string
          created_at: string
          grade_goal: number | null
          id: string
          name: string
          room: string | null
          short_name: string | null
          teacher: string | null
          term: string | null
          updated_at: string
          user_id: string
          weekly_hours: number | null
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          attendance_goal?: number | null
          color?: string
          created_at?: string
          grade_goal?: number | null
          id?: string
          name: string
          room?: string | null
          short_name?: string | null
          teacher?: string | null
          term?: string | null
          updated_at?: string
          user_id?: string
          weekly_hours?: number | null
        }
        Update: {
          archived?: boolean
          attendance_goal?: number | null
          color?: string
          created_at?: string
          grade_goal?: number | null
          id?: string
          name?: string
          room?: string | null
          short_name?: string | null
          teacher?: string | null
          term?: string | null
          updated_at?: string
          user_id?: string
          weekly_hours?: number | null
        }
        Relationships: []
      }
      subtasks: {
        Row: {
          created_at: string
          done: boolean
          id: string
          task_id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          id?: string
          task_id: string
          title: string
          user_id?: string
        }
        Update: {
          created_at?: string
          done?: boolean
          id?: string
          task_id?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subtasks_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          completed_at: string | null
          created_at: string
          description: string | null
          due_at: string | null
          estimated_minutes: number | null
          id: string
          priority: string
          status: string
          subject_id: string | null
          title: string
          topic_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          estimated_minutes?: number | null
          id?: string
          priority?: string
          status?: string
          subject_id?: string | null
          title: string
          topic_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          estimated_minutes?: number | null
          id?: string
          priority?: string
          status?: string
          subject_id?: string | null
          title?: string
          topic_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      topics: {
        Row: {
          created_at: string
          id: string
          last_review: string | null
          mastery: number
          next_review: string | null
          notes: string | null
          position: number
          status: string
          subject_id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_review?: string | null
          mastery?: number
          next_review?: string | null
          notes?: string | null
          position?: number
          status?: string
          subject_id: string
          title: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_review?: string | null
          mastery?: number
          next_review?: string | null
          notes?: string | null
          position?: number
          status?: string
          subject_id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "topics_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      usage_events: {
        Row: {
          created_at: string
          id: string
          kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_request_password_recovery: {
        Args: { p_email: string }
        Returns: Json
      }
      consume_usage_limit: {
        Args: {
          p_daily_limit: number
          p_hourly_limit: number
          p_kind: string
          p_user_id: string
        }
        Returns: Json
      }
      delete_own_data: { Args: Record<PropertyKey, never>; Returns: undefined }
      get_my_ordys_billing_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          amount_cents: number
          cancelled_at: string
          currency: string
          current_period_end: string
          grace_until: string
          has_access: boolean
          plan_code: string
          status: string
        }[]
      }
      get_ordys_billing_plans: {
        Args: Record<PropertyKey, never>
        Returns: {
          billing_cycle: string
          currency: string
          description: string
          plan_code: string
          price_cents: number
          title: string
        }[]
      }
      insert_ai_content_report: {
        Args: {
          p_content: string
          p_details?: string
          p_reason: string
          p_source: string
          p_user_id: string
        }
        Returns: string
      }
      is_ordys_plus_eligible: { Args: { p_user_id: string }; Returns: boolean }
      ordys_admin_account_control_status: {
        Args: { p_actor_id: string; p_target_user_id: string }
        Returns: Json
      }
      ordys_admin_actor_role: { Args: { p_actor_id: string }; Returns: string }
      ordys_admin_begin_account_control: {
        Args: {
          p_action: string
          p_actor_id: string
          p_operation_token: string
          p_reason: string
          p_target_user_id: string
        }
        Returns: Json
      }
      ordys_admin_cancel_account_control: {
        Args: {
          p_actor_id: string
          p_failure_code: string
          p_operation_token: string
          p_target_user_id: string
        }
        Returns: Json
      }
      ordys_admin_dashboard_snapshot: {
        Args: { p_actor_id: string }
        Returns: Json
      }
      ordys_admin_finish_account_control: {
        Args: {
          p_actor_id: string
          p_operation_token: string
          p_target_user_id: string
        }
        Returns: Json
      }
      ordys_admin_set_role: {
        Args: {
          p_actor_id: string
          p_revoke?: boolean
          p_role: string
          p_target_user_id: string
        }
        Returns: Json
      }
      ordys_apply_asaas_billing_event: {
        Args: { p_event: Json }
        Returns: Json
      }
      ordys_begin_billing_checkout_attempt: {
        Args: {
          p_amount_cents: number
          p_attempt_id: string
          p_expires_at: string
          p_external_reference: string
          p_plan_code: string
          p_user_id: string
        }
        Returns: string
      }
      ordys_begin_yoti_age_verification_session: {
        Args: {
          p_expires_at: string
          p_reference_id: string
          p_user_id: string
        }
        Returns: Json
      }
      ordys_billing_core_schema_status: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      ordys_billing_schema_status: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      ordys_billing_schema_status_before_asaas_cron_worker: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      ordys_billing_schema_status_before_bounded_replay: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      ordys_claim_account_deletion_processing: {
        Args: { p_processing_token: string; p_user_id: string }
        Returns: string
      }
      ordys_confirm_subscription_cancellation: {
        Args: {
          p_cancellation_requested_at: string
          p_subscription_id: string
          p_user_id: string
        }
        Returns: string
      }
      ordys_finalize_billing_checkout_attempt: {
        Args: {
          p_attempt_id: string
          p_checkout_url: string
          p_provider_checkout_id: string
          p_user_id: string
        }
        Returns: string
      }
      ordys_has_unreconciled_billing_events: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      ordys_has_unreconciled_billing_events_except: {
        Args: {
          p_allowed_checkout_reference: string
          p_allowed_provider_checkout_id: string
          p_user_id: string
        }
        Returns: boolean
      }
      ordys_is_account_suspended: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      ordys_is_current_user_suspended: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      ordys_process_asaas_billing_webhook: {
        Args: { p_event_id: string }
        Returns: Json
      }
      ordys_process_next_asaas_billing_webhook: {
        Args: { p_event_id?: string }
        Returns: Json
      }
      ordys_receive_asaas_billing_webhook: {
        Args: { p_event: Json }
        Returns: Json
      }
      ordys_release_account_deletion_processing: {
        Args: { p_processing_token: string; p_user_id: string }
        Returns: string
      }
      ordys_release_account_deletion_reservation: {
        Args: { p_provider_state_verified: boolean; p_user_id: string }
        Returns: string
      }
      ordys_requeue_asaas_billing_webhook_retries: {
        Args: { p_limit?: number }
        Returns: Json
      }
      ordys_reserve_account_deletion: {
        Args: { p_user_id: string }
        Returns: string
      }
      process_ordys_asaas_billing_event: {
        Args: { p_event: Json }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
