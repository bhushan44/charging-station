-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TYPE "public"."child_health_conditions" AS ENUM('NONE', 'ADHD', 'ANXIETY', 'ASTHMA', 'AUTISM', 'DEPRESSION', 'DIABETES', 'EPILEPSY', 'PHYSICAL_DISABILITY');--> statement-breakpoint
CREATE TYPE "public"."cx_mode_filter" AS ENUM('CX_ONLINE', 'CX_OFFLINE');--> statement-breakpoint
CREATE TYPE "public"."cx_start_date" AS ENUM('TODAY_ONWARDS', 'THIS_MONTH', 'NEXT_MONTH', 'STARTING_FROM');--> statement-breakpoint
CREATE TYPE "public"."cx_time_filter" AS ENUM('MORNING', 'AFTERNOON', 'EVENING');--> statement-breakpoint
CREATE TYPE "public"."data_migration_source_type" AS ENUM('BX', 'HARMONY');--> statement-breakpoint
CREATE TYPE "public"."discount_code_type" AS ENUM('SYSTEM_GENERATED_CODE', 'CUSTOM_CODE');--> statement-breakpoint
CREATE TYPE "public"."discount_status" AS ENUM('ACTIVE', 'INACTIVE', 'EXPIRED', 'PENDING_REVIEW', 'REJECTED');--> statement-breakpoint
CREATE TYPE "public"."discount_type" AS ENUM('AMOUNT', 'PERCENTAGE');--> statement-breakpoint
CREATE TYPE "public"."email_config_types" AS ENUM('PAF', 'REFUND', 'TRANSFER_PARTICIPANT', 'DISCOUNT_CODE');--> statement-breakpoint
CREATE TYPE "public"."email_to_participants_status" AS ENUM('CANCELLED', 'COMPLETED', 'DRAFT', 'SCHEDULED');--> statement-breakpoint
CREATE TYPE "public"."email_type_enum" AS ENUM('CREATE_ACCOUNT_NOTIFICATION', 'COUNTRY_ACCESS_NOTIFICATION');--> statement-breakpoint
CREATE TYPE "public"."expense_payer_type" AS ENUM('USERS', 'ORGANIZATION', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."health_declaration_status" AS ENUM('COMPLETED', 'PENDING');--> statement-breakpoint
CREATE TYPE "public"."hour_format" AS ENUM('HOURS_12', 'HOURS_24');--> statement-breakpoint
CREATE TYPE "public"."organization_status" AS ENUM('ACTIVE', 'INACTIVE');--> statement-breakpoint
CREATE TYPE "public"."organization_tax_type" AS ENUM('COMBINED', 'SEPARATE');--> statement-breakpoint
CREATE TYPE "public"."paf_revenue_category" AS ENUM('OFFLINE', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."paf_rule_category" AS ENUM('TEACHER', 'GENERAL');--> statement-breakpoint
CREATE TYPE "public"."paf_rule_type" AS ENUM('REVENUE_PERCENT', 'EXPENSE_ACCOMM_FEE', 'ORG_EXPENSE_ACCOMM_FEE');--> statement-breakpoint
CREATE TYPE "public"."participant_attendance_status" AS ENUM('PENDING', 'DROPOUT', 'COMPLETED', 'CANCELED');--> statement-breakpoint
CREATE TYPE "public"."participant_deposit_type" AS ENUM('DEPOSIT', 'FULL_AMOUNT');--> statement-breakpoint
CREATE TYPE "public"."participant_error_message" AS ENUM('ALREADY_REGISTERED', 'EARLIER_PAYMENT_FAILED');--> statement-breakpoint
CREATE TYPE "public"."participant_payment_status" AS ENUM('PENDING', 'CONFIRMED', 'FAILED', 'NOT_RECEIVED', 'PROCESSING');--> statement-breakpoint
CREATE TYPE "public"."participant_payment_type" AS ENUM('SALE', 'REFUND', 'PARTIAL_REFUND');--> statement-breakpoint
CREATE TYPE "public"."participants_scheduled_email_type" AS ENUM('REMINDER', 'PROMOTIONAL');--> statement-breakpoint
CREATE TYPE "public"."payment_method_code" AS ENUM('ONLINE', 'OFFLINE', 'GENERIC');--> statement-breakpoint
CREATE TYPE "public"."payment_mode" AS ENUM('ONLINE', 'OFFLINE');--> statement-breakpoint
CREATE TYPE "public"."photo_video_authorization_agreement_status" AS ENUM('AGREE', 'DISAGREE');--> statement-breakpoint
CREATE TYPE "public"."privilege_type" AS ENUM('CREATE', 'REQUEST', 'NONE');--> statement-breakpoint
CREATE TYPE "public"."product_category" AS ENUM('COURSE', 'EVENT');--> statement-breakpoint
CREATE TYPE "public"."product_fee_price_model" AS ENUM('FEE_LEVEL', 'COUNTRY_GROUP');--> statement-breakpoint
CREATE TYPE "public"."product_status" AS ENUM('ACTIVE', 'PENDING', 'CANCELED', 'IN_REVIEW', 'IN_ACTIVE');--> statement-breakpoint
CREATE TYPE "public"."program_accounting_status" AS ENUM('NOT_SUBMITTED', 'REJECTED', 'PENDING_REVIEW', 'CLOSED');--> statement-breakpoint
CREATE TYPE "public"."program_agreement_status" AS ENUM('COMPLETED', 'PENDING');--> statement-breakpoint
CREATE TYPE "public"."program_announcement_privilege" AS ENUM('ORGANIZERS_TEACHERS', 'NATIONAL_ONLY', 'NONE');--> statement-breakpoint
CREATE TYPE "public"."program_category" AS ENUM('COURSE', 'FOLLOWUP', 'WORKSHOP', 'CAMPAIGN', 'EVENT');--> statement-breakpoint
CREATE TYPE "public"."program_certification_level" AS ENUM('CERTIFIED', 'ASSIST', 'CO_TEACH', 'SUSPENDED');--> statement-breakpoint
CREATE TYPE "public"."program_fee_level" AS ENUM('REGULAR', 'STUDENT', 'REPEATER', 'SENIOR_CITIZEN');--> statement-breakpoint
CREATE TYPE "public"."program_filter_level" AS ENUM('STATE', 'CITY', 'VENUE');--> statement-breakpoint
CREATE TYPE "public"."program_language_type" AS ENUM('TEACH', 'TRANSLATE');--> statement-breakpoint
CREATE TYPE "public"."program_level" AS ENUM('ENTRY_LEVEL', 'GRADUATE', 'FOLLOWUP');--> statement-breakpoint
CREATE TYPE "public"."program_manage_type" AS ENUM('I_AM_TEACHING', 'I_AM_CO_TEACHING', 'I_AM_ORGANIZING');--> statement-breakpoint
CREATE TYPE "public"."program_queue_type" AS ENUM('STATUS_CHANGE', 'DATA_SYNC', 'CX_DETAILS_PAGE_DOWN', 'REGISTRATION_CLOSED');--> statement-breakpoint
CREATE TYPE "public"."program_repeat_end_type" AS ENUM('ENDS_ON', 'ENDS_AFTER', 'NEVER_END');--> statement-breakpoint
CREATE TYPE "public"."program_repeat_on_days" AS ENUM('SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT');--> statement-breakpoint
CREATE TYPE "public"."program_repeat_on_weeks" AS ENUM('FIRST', 'SECOND', 'THIRD', 'FOURTH', 'FIFTH');--> statement-breakpoint
CREATE TYPE "public"."program_repeat_type" AS ENUM('NEVER_REPEAT', 'DAILY', 'WEEKLY', 'MONTHLY', 'CUSTOM');--> statement-breakpoint
CREATE TYPE "public"."program_schedule_type" AS ENUM('MORNING', 'AFTERNOON', 'EVENING');--> statement-breakpoint
CREATE TYPE "public"."program_status" AS ENUM('FULL', 'ACTIVE', 'CANCELED', 'COMPLETED', 'DECLINED', 'PENDING_REVIEW');--> statement-breakpoint
CREATE TYPE "public"."program_visibility" AS ENUM('PUBLIC', 'PRIVATE');--> statement-breakpoint
CREATE TYPE "public"."program_weekly_repeat_type" AS ENUM('1_WEEK', '2_WEEKS', '3_WEEKS', '4_WEEKS');--> statement-breakpoint
CREATE TYPE "public"."queue_status" AS ENUM('QUEUED', 'DEQUEUED', 'COMPLETED');--> statement-breakpoint
CREATE TYPE "public"."receipent_filter_type" AS ENUM('ALL_PARTICIPANTS', 'ALL_PARTICIPANTS_REGISTERED_AFTER_DATE', 'OFFLINE_PAYMENT_NOT_RECEIVED', 'OFFLINE_PAYMENT_PENDING', 'SPECIFIC_PARTICIPANTS', 'PARTICIPANTS_MEETING_SPECIFIC_CRITERIA');--> statement-breakpoint
CREATE TYPE "public"."refund_status" AS ENUM('PENDING', 'APPROVED', 'REJECTED');--> statement-breakpoint
CREATE TYPE "public"."registartion_type" AS ENUM('SINGLE', 'TICKET', 'GROUP');--> statement-breakpoint
CREATE TYPE "public"."root_product_level" AS ENUM('ENTRY_LEVEL', 'GRADUATE', 'FOLLOWUP');--> statement-breakpoint
CREATE TYPE "public"."send_type" AS ENUM('SEND_ON', 'SEND_NOW', 'SEND_BEFORE');--> statement-breakpoint
CREATE TYPE "public"."source_type" AS ENUM('OPEN', 'BX', 'RX');--> statement-breakpoint
CREATE TYPE "public"."sync_setting_status" AS ENUM('SUCCESS', 'PENDING', 'FAILED', 'STARTED');--> statement-breakpoint
CREATE TYPE "public"."tenant_categories" AS ENUM('COUNTRY', 'REGION', 'GROUP_OF_COUNTRIES', 'WORLD');--> statement-breakpoint
CREATE TYPE "public"."terms_status" AS ENUM('PENDING', 'COMPLETED');--> statement-breakpoint
CREATE TYPE "public"."transaction_purpose" AS ENUM('REGISTRATION_SALE', 'DEPOSIT', 'DEPOSIT_REMAINING_AMOUNT', 'OFFLINE_SALE', 'ADDITIONAL_SALE', 'ADDITIONAL_SALE_FOR_TRANSFER');--> statement-breakpoint
CREATE TYPE "public"."transfer_status" AS ENUM('PENDING', 'APPROVED', 'REJECTED');--> statement-breakpoint
CREATE TYPE "public"."ttp_certification_types" AS ENUM('CERTIFIED', 'CO_TEACH', 'ASSIST', 'SUSPENDED');--> statement-breakpoint
CREATE TYPE "public"."user_type" AS ENUM('TEACHER', 'ASSISTANT_TEACHER', 'PROGRAM_ORGANIZER');--> statement-breakpoint
CREATE SEQUENCE "public"."event_invoice_number_sequence" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--> statement-breakpoint
CREATE SEQUENCE "public"."event_refund_invoice_number_sequence" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--> statement-breakpoint
CREATE SEQUENCE "public"."invoice_number_sequence" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--> statement-breakpoint
CREATE SEQUENCE "public"."refund_invoice_number_sequence" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--> statement-breakpoint
CREATE TABLE "program" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"country_id" bigint,
	"organization_id" bigint,
	"category" "product_category",
	"is_registration_via_3rd_party" boolean,
	"organization_product_id" bigint,
	"details_page_url" text,
	"registration_url" text,
	"program_code" text,
	"program_description" jsonb,
	"email_notes" jsonb,
	"program_notes" jsonb,
	"use_default_fee" boolean,
	"is_early_bird_enabled" boolean,
	"status" "program_status",
	"is_residential_program" boolean,
	"accommodation_fee_payment_mode" "payment_mode" DEFAULT 'ONLINE',
	"venue_id" bigint,
	"state_id" bigint,
	"city_id" bigint,
	"center_id" bigint,
	"subtitle" jsonb,
	"created_date" timestamp with time zone,
	"created_by_user_id" bigint,
	"approved_by_user_id" bigint,
	"approved_date" timestamp with time zone,
	"modified_date" timestamp with time zone,
	"last_modified_by_user_id" bigint,
	"is_geo_restriction_applicable" boolean,
	"bcc_registration_confirmation_email_ids" text,
	"disable_bank_transfer_paylater" boolean,
	"early_bird_cut_off_period" numeric,
	"hour_format" "hour_format",
	"end_date" timestamp with time zone,
	"start_date" timestamp with time zone,
	"is_language_translation_for_participants" boolean,
	"is_registration_required" boolean,
	"max_capacity" numeric,
	"online_url" text,
	"time_zone_id" bigint,
	"visibility" "program_visibility",
	"program_accounting_status" "program_accounting_status",
	"program_accounting_rejection_feedback" text,
	"program_accounting_modified_at" timestamp with time zone,
	"course_accounting_user_consent" boolean,
	"attendance_cancelled_participant_count" numeric DEFAULT '0',
	"attendance_completed_participant_count" numeric DEFAULT '0',
	"attendance_dropout_participant_count" numeric DEFAULT '0',
	"attendance_pending_participant_count" numeric DEFAULT '0',
	"fee_level_breakup" jsonb,
	"gender_breakup" jsonb,
	"participant_count" numeric DEFAULT '0',
	"revenue" numeric DEFAULT '0',
	"total_participant_count" numeric DEFAULT '0',
	"event_type" text,
	"max_tickets_per_customer" numeric,
	"is_group_information_requried" boolean,
	"is_facilitator_name_displayed" boolean,
	"facilitator_name" text,
	"repeat_monthly_day_option" text,
	"manage_type" "program_manage_type",
	"tenant_id" bigint NOT NULL,
	"online_redirect_url" text,
	"program_unique_code" text,
	"is_early_bird_cut_off_period_editable" boolean,
	"cancelled_participant_revenue" numeric DEFAULT '0',
	"is_early_bird_fee_enabled" boolean DEFAULT false,
	"registration_allowed_countries" text[],
	"program_rejection_feedback" text,
	"country_summary" jsonb,
	"fee_component_summary" jsonb,
	"payment_method_summary" jsonb,
	"revenue_summary" jsonb,
	"transaction_status_summary" jsonb,
	"org_product_fee_config_id" bigint,
	"cancelled_participant_country_summary" jsonb,
	"cancelled_participant_fee_component_summary" jsonb,
	"cancelled_participant_payment_method_summary" jsonb,
	"cancelled_participant_revenue_summary" jsonb,
	"expense_amount" numeric,
	"expense_fee_payment_mode" "payment_mode" DEFAULT 'ONLINE',
	"is_questions_for_roommate_snoring_enabled" boolean DEFAULT false,
	"is_questions_for_snore_enabled" boolean DEFAULT false,
	"old_status" "program_status",
	"food_fee_day_count" numeric,
	"food_fee_per_day" numeric,
	"food_fee_total_amount" numeric,
	"is_food_fee_collected" boolean DEFAULT false NOT NULL,
	"is_visitor_tax_collected" boolean DEFAULT false NOT NULL,
	"visitor_tax_day_count" numeric,
	"visitor_tax_per_day" numeric,
	"visitor_tax_total_amount" numeric,
	"expense_fee_sub_total" double precision,
	"expense_fee_tax" double precision,
	"food_fee_sub_total" double precision,
	"food_fee_tax" double precision,
	"cancelled_participant_count" numeric DEFAULT '0',
	"participant_report_summary" jsonb[],
	"event_name" jsonb,
	"fee_level_label" jsonb,
	"is_all_participants_info_required" boolean,
	"is_custom_event_name" boolean DEFAULT false,
	"is_online" boolean DEFAULT false,
	"is_paid_program" boolean,
	"is_same_day_of_all_months" boolean,
	"occurance_count" bigint,
	"facilitator_label" jsonb,
	"parent_id" bigint,
	"repeat_end_type" "program_repeat_end_type",
	"repeat_on_days" "program_repeat_on_days"[],
	"repeat_type" "program_repeat_type",
	"weekly_repeat_type" "program_weekly_repeat_type",
	"min_active_or_full_instances_if_exists" smallint,
	"registration_type" "registartion_type",
	"repeat_on_weeks" "program_repeat_on_weeks"[],
	"rrule" text,
	"repeat_end_date" timestamp with time zone,
	"participant_accommodation_type_break_up" jsonb[],
	"participant_fee_level_break_up" jsonb[],
	"is_paf_expense_disabled" boolean DEFAULT false,
	"is_deleted" boolean DEFAULT false,
	"message_queue_id" text[],
	"original_occurrence_date" timestamp with time zone,
	"registration_end_date" timestamp with time zone,
	"registration_cut_off_days" smallint,
	CONSTRAINT "program_program_unique_code_key" UNIQUE("program_unique_code")
);
--> statement-breakpoint
ALTER TABLE "program" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "user" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "user_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"code" text,
	"auth_ref_id" uuid,
	"email" "citext" NOT NULL,
	"user_name" text,
	"first_name" text,
	"last_name" text,
	"gender" text,
	"mobile_country_code" text,
	"mobile" text,
	"identification_number" text,
	"city_id" bigint,
	"state_id" bigint,
	"country_id" bigint,
	"postal_code" text,
	"date_of_birth" timestamp with time zone,
	"identification_type" text,
	"preferred_to_receive_notifications" boolean,
	"work_phone" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"occupation" text,
	"address" text,
	"full_name" "citext",
	"profile_photo_last_updated_at" text,
	"modified_at" timestamp with time zone,
	"parent_user_ids" bigint[] DEFAULT '{}',
	CONSTRAINT "user_code_key" UNIQUE("code"),
	CONSTRAINT "user_auth_ref_id_key" UNIQUE("auth_ref_id"),
	CONSTRAINT "user_email_key" UNIQUE("email"),
	CONSTRAINT "user_user_name_key" UNIQUE("user_name")
);
--> statement-breakpoint
CREATE TABLE "accommodation_type" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "accommodation_type_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" jsonb,
	"tenant_id" bigint
);
--> statement-breakpoint
CREATE TABLE "authenticated_domain" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "authenticated_domain_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"domain_url" text NOT NULL,
	"is_active" boolean NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "authenticated_domain" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "bx_har_accommodation_type" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_accommodation_type_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_accommodation_type_har_id_tenant_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_center" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_center_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_center_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_city" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_city_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_city_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_country" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_country_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bx_har_country_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_country_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bx_har_fee_level_question" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_fee_level_question_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_fee_level_question_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_health_type" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_health_type_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_health_type_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_language" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_language_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	CONSTRAINT "bx_har_language_har_id_key" UNIQUE("har_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_language" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_language_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	"organization_id" bigint,
	CONSTRAINT "bx_har_org_language_tenant_id_har_id_org_id_key" UNIQUE("har_id","tenant_id","organization_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_paf" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_paf_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_org_paf_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_paf_expense_category" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_paf_expense_category_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_org_paf_expense_category_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_paf_expense_rule" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_paf_expense_rule_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_org_paf_expense_rule_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_paf_submission_email_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_paf_submission_email_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	"organization_paf_id" bigint,
	"role" text,
	"config_type" "email_config_types",
	CONSTRAINT "bx_har_org_paf_submission_email_config_tenant_id_har_id_role_or" UNIQUE("har_id","tenant_id","organization_paf_id","role","config_type")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_product" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	"har_course_type_ids" numeric[] NOT NULL,
	CONSTRAINT "bx_har_org_product_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_product_discount_code_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_product_discount_code_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint,
	"har_id" text,
	"tenant_id" bigint
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_product_fee_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_product_fee_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_org_product_fee_config_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_product_fee_level_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_product_fee_level_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_org_product_fee_level_config_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_product_teacher" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_product_teacher_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_org_product_teacher_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_org_tax_setting" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_org_tax_setting_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_org_tax_setting_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_organization" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_organization_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_organization_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_payment_method" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_payment_method_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint,
	"har_id" text,
	"tenant_id" bigint,
	"mode" "payment_method_code",
	"organization_id" bigint,
	CONSTRAINT "bx_har_payment_method_tenant_id_har_id_organization_id_key" UNIQUE("har_id","tenant_id","organization_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_product" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_product_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_role" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_role_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_role_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_root_product" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_root_product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_root_product_har_id_key" UNIQUE("har_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_root_product_teacher" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_root_product_teacher_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_root_product_teacher_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_state" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_state_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bx_har_tenant_vat_condition_option" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_tenant_vat_condition_option_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_tenant_vat_condition_option_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_tenant_vat_rate_option" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_tenant_vat_rate_option_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_tenant_vat_rate_option_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_user" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_user_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"tenant_id" bigint NOT NULL,
	"drupal_id" text NOT NULL,
	"har_contact_id" text NOT NULL,
	CONSTRAINT "bx_har_user_tenant_id_har_id_key" UNIQUE("tenant_id","drupal_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_user_role" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_user_role_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"tenant_id" bigint NOT NULL,
	"har_role_id" text,
	"har_user_id" text,
	"organization_id" integer,
	CONSTRAINT "bx_har_user_role_tenant_id_har_user_id_har_role_id_org_id_key" UNIQUE("tenant_id","har_role_id","har_user_id","organization_id")
);
--> statement-breakpoint
CREATE TABLE "bx_har_user_teacher" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_har_user_teacher_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bx_id" bigint NOT NULL,
	"har_id" text NOT NULL,
	"tenant_id" bigint NOT NULL,
	CONSTRAINT "bx_har_user_teacher_tenant_id_har_id_key" UNIQUE("har_id","tenant_id")
);
--> statement-breakpoint
CREATE TABLE "bx_leads" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "bx_leads_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"cx_form_id" text,
	"cx_event_id" text,
	"country_code" text,
	"name" text,
	"email" text,
	"mobile" text,
	"terms_of_use" text
);
--> statement-breakpoint
CREATE TABLE "center" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "center_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" "citext" NOT NULL,
	"city_id" bigint,
	"latitude" double precision,
	"longitude" double precision,
	"hx_pkey" text,
	"state_id" bigint,
	"country_id" bigint,
	CONSTRAINT "center_hx_pkey_key" UNIQUE("hx_pkey")
);
--> statement-breakpoint
CREATE TABLE "city" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "city_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"state_id" bigint,
	"name" "citext",
	"latitude" numeric,
	"longitude" numeric,
	"country_id" bigint,
	"source" "source_type" DEFAULT 'OPEN',
	"admin_code2" text,
	"admin_code3" text,
	"admin_name2" "citext",
	"admin_name3" "citext",
	"coordinates" geometry(Point,4326),
	"postal_code" text[]
);
--> statement-breakpoint
CREATE TABLE "country" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "country_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"alpha2_code" text,
	"alpha3_code" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text
);
--> statement-breakpoint
ALTER TABLE "country" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "country_config" (
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "country_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"decimal_delimiter" varchar,
	"default_currency_code" varchar,
	"default_currency_name" text,
	"default_currency_symbol" varchar,
	"default_language_code" varchar,
	"default_language_name" text,
	"monetary_amount_display" text,
	"monetary_value_display" text,
	"thousands_separator" varchar,
	"localization_country_support_email_address" text NOT NULL,
	"localization_currency_settings" jsonb NOT NULL,
	"localization_date_time_settings" jsonb NOT NULL,
	"localization_default_language" jsonb NOT NULL,
	"localization_fee_display" text NOT NULL,
	"localization_have_special_code" boolean NOT NULL,
	"localization_available_languages" jsonb[] NOT NULL,
	"localization_health_settings" jsonb[] NOT NULL,
	"questions" jsonb[] NOT NULL,
	"localization_personal_details" jsonb[] NOT NULL,
	"communication_preference" boolean,
	"gender" jsonb[],
	"identification_type" jsonb[],
	"hour_format_type" "hour_format",
	"tenant_id" bigint NOT NULL,
	"default_participant_settings" jsonb,
	"is_test_payment" boolean DEFAULT true NOT NULL,
	"course_participant_transfer_rules" jsonb DEFAULT '{"allow_transfer_to_past_course":false,"allow_transfer_with_out_course_status":false,"allow_transfer_with_different_fee_level":false,"is_transfer_enable_for_completed_course":false}'::jsonb NOT NULL,
	"questions_for_snore_config" jsonb DEFAULT '{"is_questions_for_snoring_enabled":true,"is_questions_for_roommate_snoring_enabled":true}'::jsonb,
	"social_media_urls" jsonb,
	"localization_child_personal_details" jsonb[],
	"settings" jsonb DEFAULT '{}'::jsonb,
	"localization_personal_details_for_event" jsonb[] NOT NULL,
	CONSTRAINT "country_config_id_key" UNIQUE("id")
);
--> statement-breakpoint
CREATE TABLE "org_product" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organization_id" bigint,
	"product_id" bigint,
	"is_program_age_limit_editable" boolean,
	"is_approval_required" boolean,
	"is_program_description_editable" boolean,
	"subtitle_list" jsonb[],
	"is_online" boolean,
	"show_online_meeting_url" boolean,
	"is_geo_restriction_applicable_for_registrations" boolean,
	"is_registration_required" boolean,
	"is_refund_policy_editable" boolean,
	"program_announcement_privileges" "program_announcement_privilege" DEFAULT 'NONE',
	"eligibility_criteria_text" jsonb,
	"health_privacy_policy" jsonb,
	"printable_policy" jsonb,
	"privacy_policy" jsonb,
	"refund_policy" jsonb,
	"user_agreement" jsonb,
	"waiver_of_liability_risk_and_indemnity_agreement" jsonb,
	"organization_tax_fee_component" numeric,
	"medical_information_form_description" jsonb,
	"is_attendance_tracking_enabled" boolean,
	"is_registeration_allowed_after_event_start_date" boolean,
	"are_preset_names_defined" boolean,
	"are_custom_names_allowed" boolean,
	"event_ticket_label" jsonb,
	"can_po_edit_event_ticket_label" boolean,
	"is_tax_fee_component_configured" boolean,
	"max_tickets_per_customer" bigint,
	"tenant_id" bigint NOT NULL,
	"allowed_countries" text[],
	"health_type_id" bigint,
	"maximum_capacity" bigint,
	"is_eligibility_criteria_on_reg_form_displayed" boolean,
	"iaolf_revenue_share" numeric,
	"name" jsonb,
	"are_questions_for_eligibility_criteria_collected" boolean,
	"is_active" boolean,
	"max_age_limit" smallint,
	"min_age_limit" smallint,
	"question_for_eligibility_criteria" jsonb,
	"product_description" jsonb,
	"nation_admins_emails" text,
	"other_emails" text,
	"send_mail_notifications_to_approvers_after_course_changes" boolean DEFAULT false,
	"is_multiple_registration_allowed" boolean,
	"accommodation_fee_tax_rate" numeric,
	"is_accommodation_fee_tax_configured" boolean DEFAULT false,
	"is_knowledge_fee_tax_configured" boolean DEFAULT false,
	"knowledge_fee_tax_rate" numeric,
	"can_po_or_teacher_disable_bank_transfer_paylater" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "payment_method" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "payment_method_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"label" jsonb,
	"value" text,
	"tenant_id" bigint NOT NULL,
	"mode" "payment_method_code",
	"organization_id" bigint,
	"is_active" boolean DEFAULT true,
	CONSTRAINT "unique_payment_method" UNIQUE("value","tenant_id","mode","organization_id")
);
--> statement-breakpoint
CREATE TABLE "program_participant" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_participant_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"is_payment_refund_request" boolean,
	"is_payment_refunded" boolean DEFAULT false,
	"program_fee_level_id" bigint,
	"program_id" bigint NOT NULL,
	"discount_code" text,
	"discounted_amount" numeric,
	"customer_device_details_section" jsonb[],
	"utm_parameters_section" jsonb[],
	"total_amount" numeric,
	"how_did_you_find_the_course" text,
	"health_declaration_consent_date" timestamp with time zone,
	"program_agreement_date" timestamp with time zone,
	"memo" varchar,
	"donation_date" timestamp with time zone,
	"organization_id" bigint,
	"participant_code" text,
	"accommodation_snore" boolean,
	"roommate_preferences_1" text,
	"roommate_preferences_2" text,
	"roommate_preferences_3" text,
	"roommate_snore" boolean,
	"is_manual_registration" boolean DEFAULT false,
	"balance_due" numeric,
	"program_accommodation_id" bigint,
	"retry_payment_url" text,
	"invoice_number" text,
	"attendance_status" "participant_attendance_status",
	"payment_type" "participant_payment_type",
	"payment_status" "participant_payment_status",
	"user_id" bigint,
	"health_declaration_status" "health_declaration_status",
	"is_guest" boolean,
	"number_of_participant_registered" bigint,
	"program_schedules_id" bigint,
	"payment_method_id" bigint,
	"program_agreement_status" "program_agreement_status",
	"tenant_id" bigint NOT NULL,
	"is_transfer_requested" boolean,
	"is_transferred" boolean DEFAULT false,
	"is_online_payment" boolean,
	"is_early_bird_used" boolean DEFAULT false,
	"eligibility_criteria_answer" text,
	"is_eligibility_criteria_checked" boolean,
	"selected_language_code" text,
	"invoice_url" text,
	"refund_invoice_number" text,
	"refund_invoice_url" text,
	"registration_id" uuid DEFAULT uuid_generate_v4(),
	"accommodation_discount_amount" numeric,
	"organization_discount_amount" numeric,
	"discount_description" text,
	"fee_level_response" jsonb,
	"payment_or_attendance_status_updated_timestamp" timestamp with time zone,
	"is_deleted" boolean DEFAULT false,
	"send_transfer_email_to_designated_teacher" boolean DEFAULT true,
	"send_transfer_email_to_participant" boolean DEFAULT true,
	"company_name" text,
	"company_vat" text,
	"send_additional_sale_email_to_participant" boolean,
	"send_additional_sale_email_to_teacher_or_organizer" boolean,
	"company_address" text,
	"company_country_id" bigint,
	"company_email" text,
	"send_refund_email_to_participant" boolean DEFAULT false NOT NULL,
	"send_refund_email_to_teacher_or_organizer" boolean DEFAULT false NOT NULL,
	"parent1_user_id" bigint,
	"parent2_user_id" bigint,
	"expense_discount_amount" numeric,
	"food_discount_amount" numeric,
	"visitor_tax_discount_amount" numeric,
	"registration_transaction_status" "participant_payment_status" DEFAULT 'PENDING' NOT NULL,
	"primary_participant_id" bigint,
	"ticket_count" numeric,
	"ticket_fee_level_break_down" jsonb[],
	"is_transaction_pending" boolean DEFAULT false,
	"is_primary_participant" boolean DEFAULT false,
	"deposit_type" "participant_deposit_type" DEFAULT 'FULL_AMOUNT',
	"payment_info" jsonb,
	"offline_registration_form_file_name" text,
	"offline_registration_form_url" text,
	"event_ticket_url" text,
	"legal_agreement_version" text,
	"fee_component_summary" jsonb,
	"payment_method_summary" jsonb,
	"revenue_summary" jsonb,
	"no_of_open_transactions" smallint DEFAULT 0 NOT NULL,
	"open_fee_component_summary" jsonb,
	"post_registration_discount_details" jsonb
);
--> statement-breakpoint
ALTER TABLE "program_participant" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "program_participant_transaction" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_participant_transaction_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"payment_transaction_id" text,
	"currency_code" varchar,
	"participant_id" bigint NOT NULL,
	"program_id" bigint NOT NULL,
	"total_amount" numeric NOT NULL,
	"source_user_id" bigint,
	"source_text" text,
	"source_timestamp" timestamp with time zone,
	"accommodation_fee" numeric,
	"expense_fee" numeric,
	"organization_fee" numeric,
	"refund_reason" text,
	"organization_tax" numeric,
	"error_message" text,
	"payment_transaction_date" timestamp with time zone,
	"response_message" text,
	"is_payment_confirmation_send" boolean,
	"pg_name" text,
	"program_accommodation_id" bigint,
	"caps_transaction_id" text,
	"payment_transaction_status" "participant_payment_status",
	"fee_level" "program_fee_level",
	"payment_transaction_type" "participant_payment_type",
	"payment_method_id" bigint,
	"invoice_url" text,
	"accommodation_tax" numeric,
	"tenant_id" bigint NOT NULL,
	"bank_name" text,
	"cheque_number" text,
	"refund_reference_id" text,
	"invoice_number" text,
	"refund_invoice_number" text,
	"refund_invoice_url" text,
	"payment_receipt_url" text,
	"payment_receipt_file_name" text,
	"participant_code" text,
	"is_additional_sale" boolean DEFAULT false,
	"reason_for_additional_sale" text,
	"expense_fee_tax" numeric,
	"food_fee" numeric,
	"food_fee_day_count" numeric,
	"food_fee_tax" numeric,
	"visitor_tax" numeric,
	"cash_details" text,
	"is_sponsor_by_company" boolean DEFAULT false NOT NULL,
	"update_balance_due_with_additional_sale_amount" boolean DEFAULT false NOT NULL,
	"ticket_fee_level_break_down" jsonb[],
	"additional_sale_revoke_timestamp" timestamp with time zone,
	"is_deposit_payment" boolean DEFAULT false,
	"is_offline_payment" boolean DEFAULT false,
	"created_by_user_id" bigint,
	"updated_by_user_id" bigint,
	"refund_history_id" bigint,
	"purpose" "transaction_purpose",
	CONSTRAINT "unique_caps_transaction_id" UNIQUE("caps_transaction_id")
);
--> statement-breakpoint
CREATE TABLE "product" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" jsonb,
	"root_product_id" bigint,
	"has_sudarshan_kriya_intiation" boolean,
	"min_age_limit" smallint,
	"max_age_limit" smallint,
	"is_orientation_required" boolean,
	"duration" numeric,
	"description" jsonb,
	"primary_tag_id" bigint,
	"ux_entity_id" bigint,
	"status" "product_status",
	"category" "product_category",
	"code" text,
	"level" "root_product_level"[],
	CONSTRAINT "product_code_key" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "tenant" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "tenant_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"category" "tenant_categories",
	"name" text,
	"code" text NOT NULL,
	CONSTRAINT "tenant_code_key" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "org_paf" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_paf_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organization_id" bigint,
	"is_paf_enabled" boolean,
	"category" "program_category",
	"revenue_fields_list" jsonb,
	"expense_details_fields_list" jsonb,
	"individual_expense_limit" numeric,
	"is_excess_expense_limit_allowed" boolean,
	"is_expense_file_upload_allowed" boolean,
	"is_reimbursement_summary_display_enabled" boolean,
	"person_to_reimburse_details_list" jsonb,
	"instructions_text" jsonb,
	"reminder_text_before_submission" jsonb,
	"paf_agreement_text" jsonb,
	"is_honorarium_enabled" boolean,
	"honorarium_percentage_value" numeric,
	"reimbursement_instructions" jsonb,
	"is_paf_submission_reminders_enabled" boolean,
	"is_reminder_email_sending_on_last_day_enabled" boolean,
	"reminder1" numeric,
	"reminder2" numeric,
	"submission_preferences" jsonb,
	"is_center_admin_enabled_for_email" boolean,
	"tenant_id" bigint NOT NULL,
	"include_revenue_details_other" boolean
);
--> statement-breakpoint
CREATE TABLE "org_product_discount_code" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_product_discount_code_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organization_id" bigint,
	"organization_product_id" bigint,
	"program_ids" bigint[],
	"from_program_start_date" timestamp with time zone,
	"to_program_start_date" timestamp with time zone,
	"state_ids" bigint[],
	"city_ids" bigint[],
	"description" text,
	"status" "discount_status" DEFAULT 'ACTIVE' NOT NULL,
	"number_of_usage_allowed" numeric,
	"activation_date" timestamp with time zone,
	"expiration_date" timestamp with time zone,
	"discount_type" "discount_type",
	"discount_in_organization_fee" numeric,
	"discount_in_expense_fee" numeric,
	"discount_in_accommodation_fee" numeric,
	"total_discount_fee" numeric,
	"discount_code" text,
	"is_discount_applied_on_early_bird_fee" boolean,
	"is_discount_applied_on_fee_level" boolean,
	"is_discount_code_enabled_for_specific_emails" boolean,
	"emails_ids_to_apply_discount" text[],
	"category" "product_category",
	"no_of_times_used" numeric,
	"tenant_id" bigint,
	"discount_code_type" "discount_code_type",
	"approved_by_user_id" bigint,
	"created_by_user_id" bigint,
	"requested_by_user_id" bigint,
	"is_applicant_personally_interviewed" boolean,
	"is_requested" boolean,
	"is_deleted" boolean DEFAULT false,
	"rejected_reason" text,
	"discount_in_food_fee" numeric,
	"discount_in_visitor_tax" numeric,
	"created_by_user_role" text,
	"is_internal_discount_code" boolean DEFAULT false
);
--> statement-breakpoint
ALTER TABLE "org_product_discount_code" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "org_product_discount_code_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_product_discount_code_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organization_id" bigint,
	"org_product_id" bigint,
	"privilege_type" "privilege_type",
	"tenant_id" bigint
);
--> statement-breakpoint
CREATE TABLE "org_tax_setting" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_tax_setting_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organization_id" bigint,
	"is_tax_enabled" boolean,
	"combined_tax_percentage" numeric,
	"tax_display_label" jsonb,
	"registered_tax_number" text,
	"invoice_note" jsonb,
	"is_tax_amount_included_in_total_fee" boolean,
	"company_number" text,
	"tax_type" "organization_tax_type",
	"tenant_id" bigint NOT NULL,
	"accommodation_tax_percentage" numeric,
	"knowledge_fee_tax_percentage" numeric
);
--> statement-breakpoint
CREATE TABLE "organization" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "organization_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" "citext",
	"country_id" bigint,
	"is_ngo" boolean,
	"status" "organization_status",
	"language_preference_for_courses" boolean,
	"allow_edits_to_course_fees_with_exisiting_course" boolean,
	"can_national_admin_change_tax" boolean,
	"country_support_email" text,
	"display_name" jsonb,
	"enable_invoice_refund_for_course" boolean,
	"enable_invoice_refund_for_event" boolean,
	"enable_invoices_for_courses" boolean,
	"enable_invoices_for_events" boolean,
	"enable_reminder_email_for_participants" boolean,
	"include_invoice_as_attachment_for_course" boolean,
	"include_invoice_as_attachment_for_event" boolean,
	"language_preference_for_events" boolean,
	"min_age_for_adult_program" smallint,
	"organization_support_email" text,
	"participant_email_reminder_1" smallint,
	"participant_email_reminder_2" smallint,
	"tenant_id" bigint NOT NULL,
	"include_canceled_participants_in_caf" boolean,
	"from_email_info" jsonb[],
	"is_course_participant_transfer_enabled" boolean DEFAULT true,
	"tax_included" boolean DEFAULT false NOT NULL,
	"include_offline_revenue_with_participant_revenue" jsonb,
	"is_approval_required_for_transferring_course_participant" boolean DEFAULT false,
	"accommodation_fee_text" text,
	"expense_fee_text" text,
	"is_accommodation_fee_enabled" boolean DEFAULT false NOT NULL,
	"is_expense_fee_enabled" boolean DEFAULT false NOT NULL,
	"youth_course_activities_and_participant_terms" jsonb,
	"youth_course_assigned_pickup_agreement" jsonb,
	"youth_course_check_in_terms" jsonb,
	"youth_course_liability_medical_release_terms" jsonb,
	"youth_course_photo_video_consent_agreement" jsonb,
	"collect_doctor_details_in_youth_course_reg" boolean DEFAULT false,
	"is_food_fee_enabled" boolean DEFAULT false NOT NULL,
	"is_visitor_tax_enabled" boolean DEFAULT false NOT NULL,
	"is_offline_payment_option_enable" boolean DEFAULT false NOT NULL,
	"is_online_payment_option_enable" boolean DEFAULT false NOT NULL,
	"is_pay_later_option_enabled" boolean DEFAULT false NOT NULL,
	"pay_later_label" jsonb,
	"registration_page_pay_later_instruction" jsonb,
	"thank_you_page_pay_later_instruction" jsonb,
	"enable_OR_code" jsonb DEFAULT '{"course":false,"free_event":false,"paid_event":false}'::jsonb,
	"enable_attendance_record_upload" jsonb DEFAULT '{"event":false,"course":false}'::jsonb,
	"include_meeting_url_in_email_for_course_pending_transaction" boolean DEFAULT false,
	"include_meeting_url_in_email_for_event_pending_transaction" boolean DEFAULT false,
	"is_offline_payment_option_enabled_for_event" boolean DEFAULT false,
	"is_offline_payment_receipts_upload_enabled_for_course" boolean DEFAULT false,
	"is_offline_payment_receipts_upload_enabled_for_event" boolean DEFAULT false,
	"is_online_payment_option_enabled_for_event" boolean DEFAULT false,
	"is_pay_later_option_enabled_for_event" boolean DEFAULT false,
	"is_payment_status_for_obt_editable_by_na_and_fa_for_course" boolean DEFAULT false,
	"is_payment_status_for_obt_editable_by_na_and_fa_for_event" boolean DEFAULT false,
	"pay_later_label_for_event" jsonb,
	"registration_page_pay_later_instruction_for_event" jsonb,
	"thank_you_page_pay_later_instruction_for_event" jsonb,
	"settings" jsonb DEFAULT '{}'::jsonb,
	"max_instances_to_create" smallint DEFAULT '8' NOT NULL,
	"allow_user_to_disable_expense_in_paf" boolean DEFAULT true,
	"ppa_and_health_declaration_version" text,
	"maximum_no_of_emails_sent_for_course_participants" bigint,
	"maximum_no_of_emails_sent_for_event_participants" bigint,
	"allow_emails_to_send_after_course_registration_date" boolean DEFAULT false,
	"allow_emails_to_send_after_event_registration_date" boolean DEFAULT false,
	"include_canceled_participants_in_eaf" boolean DEFAULT false,
	"is_sponsor_by_business_enable" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
ALTER TABLE "organization" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "program_admin" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_admin_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" bigint,
	"program_id" bigint,
	"program_user_action" "user_type",
	"tenant_id" bigint NOT NULL,
	"is_deleted" boolean DEFAULT false,
	"sort_order" smallint
);
--> statement-breakpoint
CREATE TABLE "program_paf" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_paf_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" "program_accounting_status",
	"program_id" bigint,
	"is_user_checked_paf_consent" boolean,
	"program_accounting_modified_at" timestamp with time zone,
	"total_expense" numeric,
	"total_revenue" numeric,
	"total_reimbursable_expense" numeric,
	"total_non_reimbursable_expense" numeric,
	"tenant_id" bigint NOT NULL,
	"offline_revenue" jsonb,
	"is_user_checked_paf_revenue_consent" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "fee_level_question" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "fee_level_question_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"question" jsonb,
	"fee_level" "program_fee_level",
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "gurudev_quote" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "gurudev_quote_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"category" text,
	"quotes" text,
	"visible_to_teachers" boolean DEFAULT false,
	"visible_to_participants" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "health_type" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "health_type_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text,
	"health_declaration" jsonb,
	"tenant_id" bigint NOT NULL,
	"is_active" boolean DEFAULT false,
	"sort_order" numeric
);
--> statement-breakpoint
CREATE TABLE "language" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "language_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" "citext",
	"code" text
);
--> statement-breakpoint
CREATE TABLE "master_city" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "master_city_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text,
	"country_id" bigint,
	"state_id" bigint,
	"latitude" text,
	"longitude" text
);
--> statement-breakpoint
CREATE TABLE "master_state" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "master_state_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text,
	"country_id" bigint,
	"latitude" text,
	"longitude" text
);
--> statement-breakpoint
CREATE TABLE "org_calendar_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_calendar_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organization_id" bigint,
	"filter_level" "program_filter_level",
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "org_language" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_language_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"language_id" bigint,
	"organization_id" bigint,
	"tenant_id" bigint NOT NULL,
	"is_active" boolean DEFAULT true
);
--> statement-breakpoint
CREATE TABLE "org_paf_expense_category" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_paf_expense_category_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" jsonb,
	"category_id" text,
	"is_enabled" boolean,
	"tooltip_text" jsonb,
	"organization_paf_id" bigint,
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "org_paf_expense_rule" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_paf_expense_rule_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"rule_category" "paf_rule_category",
	"user_id" bigint,
	"state_id" bigint,
	"center_id" bigint,
	"organization_product_id" bigint,
	"rule_type" "paf_rule_type",
	"expense_limit" numeric,
	"is_deleted" boolean DEFAULT false NOT NULL,
	"tenant_id" bigint NOT NULL,
	"organization_paf_id" bigint
);
--> statement-breakpoint
CREATE TABLE "org_paf_submission_email_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_paf_submission_email_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"email_id" text,
	"role" text,
	"tenant" bigint NOT NULL,
	"organization_paf_id" bigint,
	"config_type" "email_config_types"
);
--> statement-breakpoint
CREATE TABLE "state" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "state_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" "citext",
	"country_id" bigint,
	"abbr" text,
	"admin_code" text
);
--> statement-breakpoint
CREATE TABLE "org_product_fee_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_product_fee_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organization_id" bigint,
	"state_id" bigint,
	"city_id" bigint,
	"center_id" bigint,
	"is_date_based_pricing" boolean,
	"to_program_start_date" timestamp with time zone,
	"from_program_start_date" timestamp with time zone,
	"is_early_bird_fee_enabled" boolean,
	"is_early_bird_cut_off_period_editable" boolean,
	"early_bird_cut_off_period" smallint,
	"is_program_fee_editable" boolean,
	"is_deposits_enabled" boolean,
	"deposits_accepting_days_from_start_date" numeric,
	"is_active" boolean,
	"hx_entity_id" bigint,
	"pricing_model" "product_category",
	"organization_product_id" bigint,
	"tenant_id" bigint NOT NULL,
	"is_expense_fee_enabled" boolean DEFAULT false NOT NULL,
	"updated_at" timestamp with time zone DEFAULT (now() AT TIME ZONE 'utc'::text) NOT NULL,
	"is_payment_type_deposit_only" boolean DEFAULT false,
	"deposit_text_on_registration_form" jsonb
);
--> statement-breakpoint
CREATE TABLE "org_product_fee_level_config" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_product_fee_level_config_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"total" numeric,
	"is_enable" boolean,
	"product_fee_setting_id" bigint,
	"is_custom_fee" boolean DEFAULT false,
	"early_bird_total" numeric,
	"hx_entity_id" bigint,
	"custom_fee_label" jsonb,
	"fee_level" "program_fee_level",
	"pricing_model_type" "product_fee_price_model",
	"tenant" bigint NOT NULL,
	"deposit_total" numeric,
	"is_deposit_enabled" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "org_product_teacher" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "org_product_teacher_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" bigint,
	"organization_id" bigint,
	"organization_product_id" bigint,
	"ttp_certification_type" "ttp_certification_types",
	"tenant_id" bigint NOT NULL,
	"is_active" boolean DEFAULT true
);
--> statement-breakpoint
CREATE TABLE "paf_submission_rule" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "paf_submission_rule_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" jsonb,
	"key" text
);
--> statement-breakpoint
CREATE TABLE "participant_reassignment_history" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "participant_reassignment_history_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"approved_by_user_id" bigint,
	"from_participant_id" bigint,
	"from_program_id" bigint NOT NULL,
	"participant_code" text,
	"raised_by_user_id" bigint,
	"reason_for_transfer" text,
	"to_participant_id" bigint,
	"to_program_id" bigint,
	"transfer_status" "transfer_status",
	"updated_at" timestamp with time zone,
	"reason_for_rejection" text,
	"organization_id" bigint,
	"tenant_id" bigint,
	"from_program_code" text,
	"to_program_code" text,
	"from_course_accommodation_fee" numeric,
	"from_course_expense_fee" numeric,
	"from_course_organization_fee" numeric,
	"from_course_program_accommodation_id" bigint,
	"from_course_program_fee_level_id" bigint,
	"from_course_total_fee" numeric,
	"to_course_accommodation_fee" numeric,
	"to_course_expense_fee" numeric,
	"to_course_organization_fee" numeric,
	"to_course_program_accommodation_id" bigint,
	"to_course_program_fee_level_id" bigint,
	"to_course_total_fee" numeric,
	"is_discount_code_used" boolean DEFAULT false NOT NULL,
	"is_early_bird_used" boolean DEFAULT false NOT NULL,
	"organization_discount_amount" numeric,
	"accommodation_discount_amount" numeric,
	"discount_description" text,
	"discounted_amount" numeric,
	"expense_discount_amount" numeric
);
--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "program_contact_info" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_contact_info_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"program_id" bigint,
	"contact_name" text,
	"contact_email" text,
	"contact_number" text,
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "participant_refund_history" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "participant_refund_history_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"participant_id" bigint NOT NULL,
	"tenant_id" bigint NOT NULL,
	"organization_id" bigint NOT NULL,
	"program_id" bigint NOT NULL,
	"requested_by_user_id" bigint,
	"approved_by_user_id" bigint,
	"refund_status" "refund_status" NOT NULL,
	"organization_fee" numeric NOT NULL,
	"accommodation_fee" numeric NOT NULL,
	"expense_fee" numeric,
	"approved_organization_fee" numeric,
	"approved_accommodation_fee" numeric,
	"approved_expense_fee" numeric,
	"participant_transaction_id" bigint NOT NULL,
	"updated_at" timestamp with time zone,
	"payment_method_id" bigint,
	"cash_details" text,
	"bank_name" text,
	"cheque_number" text,
	"refund_transaction_id" bigint,
	"payment_transaction_id" text,
	"payment_receipt_url" text,
	"payment_receipt_file_name" text,
	"approved_amount" numeric,
	"requested_amount" numeric NOT NULL,
	"approve_or_reject_refund_remarks" text,
	"attendance_status" "participant_attendance_status" NOT NULL,
	"request_refund_remarks" text,
	"event_participants_amount_breakdown" jsonb[]
);
--> statement-breakpoint
ALTER TABLE "participant_refund_history" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "participant_transaction_history_log" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "participant_transaction_history_log_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"participant_transaction_id" bigint NOT NULL,
	"is_updated_by_system" boolean DEFAULT false NOT NULL,
	"modified_by_user_id" bigint,
	"participant_id" bigint NOT NULL,
	"participant_code" text NOT NULL,
	"organization_id" bigint NOT NULL,
	"tenant_id" bigint NOT NULL,
	"transaction_log" jsonb[] NOT NULL,
	CONSTRAINT "participant_transaction_history_log_id_key" UNIQUE("id")
);
--> statement-breakpoint
CREATE TABLE "pathfinderflexbaselogs" (

);
--> statement-breakpoint
CREATE TABLE "pathfindertransportdb" (

);
--> statement-breakpoint
CREATE TABLE "product_tag" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "product_tag_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"tag_id" bigint,
	"product_id" bigint,
	"is_primary_tag" boolean
);
--> statement-breakpoint
CREATE TABLE "program_accommodation" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_accommodation_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" jsonb,
	"accommodation_type_id" bigint,
	"no_of_residential_spots" numeric,
	"program_id" bigint,
	"tax" double precision,
	"total" numeric,
	"sub_total" numeric,
	"tenant_id" bigint NOT NULL,
	"is_deleted" boolean DEFAULT false,
	"booked_slots" numeric DEFAULT '0',
	"sequence_number" smallint DEFAULT '1' NOT NULL,
	"sort_order" smallint NOT NULL,
	"unique_id" uuid DEFAULT gen_random_uuid() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "program_fee" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_fee_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"program_id" bigint,
	"fee_level" "program_fee_level",
	"is_enable" boolean,
	"total" numeric,
	"sub_total" numeric,
	"tax" numeric,
	"early_bird_total" numeric,
	"early_bird_sub_total" numeric,
	"early_bird_tax" numeric,
	"is_custom_fee" boolean,
	"custom_fee_label" jsonb,
	"tenant_id" bigint,
	"is_deleted" boolean DEFAULT false,
	"fee_level_description" jsonb,
	"max_capacity" numeric,
	"booked_slots" numeric DEFAULT '0',
	"org_product_fee_level_config_id" bigint,
	"sequence_number" smallint DEFAULT '1' NOT NULL,
	"sort_order" smallint NOT NULL,
	"unique_id" uuid DEFAULT gen_random_uuid() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "program_language" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_language_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"program_id" bigint,
	"language_id" bigint,
	"language_type" "program_language_type",
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "program_paf_activity" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_paf_activity_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" bigint,
	"program_paf_id" bigint,
	"changed_status" "program_accounting_status",
	"note" text,
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "program_paf_expense" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_paf_expense_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organization_paf_expense_category_id" bigint,
	"details" text,
	"receipt_number" text,
	"purchase_date" timestamp with time zone,
	"amount" numeric,
	"is_reimbursable" boolean,
	"user_id" bigint,
	"user_name" text,
	"tenant_vat_condition_option_id" bigint,
	"vat_tax_number" numeric,
	"tenant_vat_rate_option_id" bigint,
	"user_phone_of_reimbursement" text,
	"user_address_of_reimbursement" text,
	"user_custom_field_of_reimbursement" text,
	"user_email_of_reimbursement" text,
	"is_deleted" boolean,
	"tenant_id" bigint NOT NULL,
	"program_paf_id" bigint,
	"attachment_url" text,
	"vendor_name" text,
	"attachment_url_name" text,
	"expense_payer_type" "expense_payer_type",
	"payment_method_id" bigint
);
--> statement-breakpoint
CREATE TABLE "program_paf_revenue" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_paf_revenue_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"category" "paf_revenue_category",
	"amount" numeric,
	"date" timestamp with time zone,
	"notes" text,
	"is_deleted" boolean,
	"program_paf_id" bigint,
	"organization_id" bigint,
	"transaction_id" text,
	"tenant_id" bigint NOT NULL,
	"payment_method_id" bigint
);
--> statement-breakpoint
CREATE TABLE "program_participant_details" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_participant_details_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"participant_id" bigint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"special_concerns_for_child" text,
	"health_details" "child_health_conditions"[] NOT NULL,
	"prescription_details" text,
	"allergies_details" text,
	"emergency1_contact_phone" text,
	"emergency2_contact_phone" text,
	"doctor_contact_phone" text,
	"photo_video_authorization_agreement_status" "photo_video_authorization_agreement_status",
	"check_in_terms_status" "terms_status",
	"activities_and_participant_terms_status" "terms_status",
	"liability_medical_release_terms_status" "terms_status",
	"assigned_pick_up_needed" boolean,
	"assigned_person_full_name" text,
	"participant_code" text,
	"other_health_details" text,
	"doctor_contact_full_name" text,
	"emergency1_contact_full_name" text,
	"emergency2_contact_full_name" text,
	"doctor_contact_email" "citext",
	"doctor_contact_country_code" text,
	"emergency1_contact_country_code" text,
	"emergency2_contact_country_code" text
);
--> statement-breakpoint
CREATE TABLE "registration_email_delivery_log" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "registration_email_delivery_log_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"type" text,
	"source" text,
	"participant_registration_id" bigint,
	"hx_pkey" bigint,
	"modified_at" timestamp with time zone DEFAULT now() NOT NULL,
	"delivery_status" text,
	"delivery_time_stamp" timestamp with time zone,
	"open_time_stamp" timestamp with time zone,
	"participant_code" text,
	"program_participant_email_scheduled_id" bigint,
	"program_participants_scheduled_email_id" bigint,
	CONSTRAINT "registration_email_delivery_logs_hx_pkey_key" UNIQUE("hx_pkey")
);
--> statement-breakpoint
CREATE TABLE "program_participants_scheduled_emails" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_participants_scheduled_emails_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"from_email" text,
	"reply_to_email" text,
	"subject" jsonb,
	"email_body_link" jsonb,
	"test_email" text,
	"send_type" "send_type",
	"scheduled_date_and_time" timestamp with time zone,
	"send_before_duration" json,
	"status" "email_to_participants_status",
	"receipent_filter_type" "receipent_filter_type",
	"program_id" bigint,
	"org_product_id" bigint,
	"organization_id" bigint,
	"created_by_user_id" bigint,
	"tenant_id" bigint,
	"message_queue_id" text[],
	"registration_date" timestamp with time zone,
	"participant_ids" bigint[],
	"filters_for_participants_meeting_specific_criteria" jsonb,
	"email_type" "participants_scheduled_email_type"
);
--> statement-breakpoint
CREATE TABLE "program_queue_tasks" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_queue_tasks_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"program_id" bigint,
	"queue_id" text,
	"queue_type" "program_queue_type",
	"queue_status" "queue_status",
	"unix_time_stamp" bigint
);
--> statement-breakpoint
CREATE TABLE "program_schedule" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "program_schedule_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"program_id" bigint,
	"start_time" timestamp with time zone,
	"end_time" timestamp with time zone,
	"program_schedule_name" text,
	"sort_order" numeric,
	"schedule_type" "program_schedule_type",
	"event_code" text,
	"tenant_id" bigint
);
--> statement-breakpoint
CREATE TABLE "role" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "role_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"code" text NOT NULL,
	"name" text,
	"description" text,
	CONSTRAINT "role_code_key" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "root_product" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "root_product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" jsonb,
	"level" "root_product_level",
	"has_sudarshan_kriya_intiation" boolean,
	"min_age_limit" smallint,
	"max_age_limit" smallint,
	"description" jsonb,
	"duration" smallint,
	"eligibility_criteria_text" jsonb,
	"status" "product_status" DEFAULT 'PENDING',
	"is_program_approval_required" boolean,
	"is_product_age_limit_editable" boolean,
	"health_privacy_policy" jsonb,
	"printable_policy" jsonb,
	"privacy_policy" jsonb,
	"refund_policy" jsonb,
	"user_agreement" jsonb,
	"waiver_of_liability_risk_and_indemnity_agreement" jsonb,
	"medical_information_form_description" jsonb,
	"code" text,
	CONSTRAINT "root_product_code_key" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "root_product_teacher" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "root_product_teacher_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" bigint,
	"tenant_id" bigint NOT NULL,
	"root_product_id" bigint,
	"ttp_certification_type" "ttp_certification_types"
);
--> statement-breakpoint
CREATE TABLE "schema_migrations" (
	"version" varchar(128) PRIMARY KEY NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sync_setting_log" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "sync_setting_log_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"country_code" text,
	"tenant_id" bigint,
	"status" "sync_setting_status",
	"error_message" text,
	"started_at" timestamp with time zone DEFAULT now(),
	"ended_at" timestamp with time zone,
	"har_id" text,
	"source" "data_migration_source_type" DEFAULT 'HARMONY',
	"message_id" text
);
--> statement-breakpoint
CREATE TABLE "tag" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "tag_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" jsonb
);
--> statement-breakpoint
CREATE TABLE "tenant_country" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "tenant_country_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"tenant_id" bigint,
	"country_id" bigint
);
--> statement-breakpoint
CREATE TABLE "tenant_vat_condition_option" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "tenant_vat_condition_option_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"label" jsonb,
	"value" text,
	"description" jsonb,
	"is_reserved" boolean,
	"is_enabled" boolean,
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tenant_vat_rate_option" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "tenant_vat_rate_option_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"label" text,
	"value" text,
	"description" jsonb,
	"sort_order" numeric,
	"is_reserved" boolean,
	"is_enabled" boolean,
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "time_zone" (
	"zone_name" varchar(35),
	"country_code" char(2),
	"abbreviation" varchar(6),
	"time_start" bigint,
	"gmt_offset" integer,
	"dst" char(1)
);
--> statement-breakpoint
CREATE TABLE "user_browser_history" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "user_browser_history_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" bigint NOT NULL,
	"key" text NOT NULL,
	"value" text NOT NULL,
	"updated_at" timestamp with time zone,
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_data_preference" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "user_data_preference_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"tenant_id" bigint NOT NULL,
	"user_id" bigint NOT NULL,
	"course_table_column_list" jsonb,
	"discount_table_column_list" jsonb,
	"participant_table_column_list" jsonb,
	"transfer_participant_table_column_list" jsonb,
	"refund_table_column_list" jsonb,
	"event_discount_table_column_list" jsonb,
	"all_events_table_column_list" jsonb,
	"instance_events_table_column_list" jsonb,
	"repeat_events_table_column_list" jsonb,
	"event_refund_table_column_list" jsonb,
	"course_additional_sale_column_list" jsonb,
	"event_additional_sale_column_list" jsonb,
	"event_participant_free_group_table_column_list" jsonb,
	"event_participant_free_single_table_column_list" jsonb,
	"event_participant_free_ticket_table_column_list" jsonb,
	"event_participant_paid_group_table_column_list" jsonb,
	"event_participant_paid_single_table_column_list" jsonb,
	"event_participant_paid_ticket_table_column_list" jsonb,
	CONSTRAINT "user_data_preference_user_id_key" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "user_email_history_log" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "user_email_history_log_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"user_id" bigint NOT NULL,
	"old_email" text NOT NULL,
	"new_email" text NOT NULL,
	"changed_at" timestamp NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_email_history_log" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "user_email_invitation_log" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "user_email_invitation_log_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"user_id" bigint,
	"tenant_id" bigint,
	"email_type" "email_type_enum",
	"dynamic_fields" jsonb,
	"sent_at" timestamp NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_email_invitation_log" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "user_preference" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "user_preference_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" bigint,
	"preferences" jsonb,
	"communication_preferences" jsonb,
	"is_participant_transfer_rules_checked" boolean DEFAULT false,
	CONSTRAINT "user_preference_user_id_key" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "user_role" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "user_role_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" bigint,
	"role_id" bigint,
	"tenant_id" bigint,
	"is_active" boolean,
	"organization_id" integer,
	CONSTRAINT "user_role_unique_constraint" UNIQUE("user_id","role_id","tenant_id","organization_id")
);
--> statement-breakpoint
CREATE TABLE "user_teacher" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "user_teacher_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"image" text,
	"user_id" bigint
);
--> statement-breakpoint
CREATE TABLE "venue" (
	"id" bigint PRIMARY KEY GENERATED BY DEFAULT AS IDENTITY (sequence name "venue_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"state_id" bigint,
	"city_id" bigint,
	"postal_code" "citext",
	"address" "citext",
	"name" text,
	"latitude" numeric,
	"longitude" numeric,
	"center_id" bigint,
	"created_by_user_id" bigint,
	"is_deleted" boolean DEFAULT false,
	"tenant_id" bigint NOT NULL
);
--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_center_id_fkey" FOREIGN KEY ("center_id") REFERENCES "public"."center"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "public"."city"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_last_modified_by_user_id_fkey" FOREIGN KEY ("last_modified_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_org_product_fee_config_id_fkey" FOREIGN KEY ("org_product_fee_config_id") REFERENCES "public"."org_product_fee_config"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_organization_product_id_fkey" FOREIGN KEY ("organization_product_id") REFERENCES "public"."org_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "public"."state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "program_venue_id_fkey" FOREIGN KEY ("venue_id") REFERENCES "public"."venue"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "public_program_approved_by_user_id_fkey" FOREIGN KEY ("approved_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program" ADD CONSTRAINT "public_program_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "public"."city"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "public"."state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accommodation_type" ADD CONSTRAINT "accommodation_type_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_accommodation_type" ADD CONSTRAINT "bx_har_accommodation_type_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."accommodation_type"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_accommodation_type" ADD CONSTRAINT "bx_har_accommodation_type_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_center" ADD CONSTRAINT "bx_har_center_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."center"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_center" ADD CONSTRAINT "bx_har_center_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_city" ADD CONSTRAINT "bx_har_city_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."city"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_city" ADD CONSTRAINT "bx_har_city_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_country" ADD CONSTRAINT "bx_har_country_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_country_config" ADD CONSTRAINT "bx_har_country_config_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."country_config"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_country_config" ADD CONSTRAINT "bx_har_country_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_fee_level_question" ADD CONSTRAINT "bx_har_fee_level_question_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."fee_level_question"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_fee_level_question" ADD CONSTRAINT "bx_har_fee_level_question_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_health_type" ADD CONSTRAINT "bx_har_health_type_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."health_type"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_health_type" ADD CONSTRAINT "bx_har_health_type_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_language" ADD CONSTRAINT "bx_har_language_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."language"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_language" ADD CONSTRAINT "bx_har_org_language_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_language"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_language" ADD CONSTRAINT "bx_har_org_language_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_language" ADD CONSTRAINT "bx_har_org_language_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf" ADD CONSTRAINT "bx_har_org_paf_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_paf"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf" ADD CONSTRAINT "bx_har_org_paf_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf_expense_category" ADD CONSTRAINT "bx_har_org_paf_expense_category_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_paf_expense_category"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf_expense_category" ADD CONSTRAINT "bx_har_org_paf_expense_category_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf_expense_rule" ADD CONSTRAINT "bx_har_org_paf_expense_rule_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_paf_expense_rule"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf_expense_rule" ADD CONSTRAINT "bx_har_org_paf_expense_rule_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf_submission_email_config" ADD CONSTRAINT "bx_har_org_paf_submission_email_config_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_paf_submission_email_config"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf_submission_email_config" ADD CONSTRAINT "bx_har_org_paf_submission_email_config_organization_paf_id_fkey" FOREIGN KEY ("organization_paf_id") REFERENCES "public"."org_paf"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_paf_submission_email_config" ADD CONSTRAINT "bx_har_org_paf_submission_email_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product" ADD CONSTRAINT "bx_har_org_product_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product" ADD CONSTRAINT "bx_har_org_product_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product_discount_code_config" ADD CONSTRAINT "bx_har_org_product_discount_code_config_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_product_discount_code_config"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product_discount_code_config" ADD CONSTRAINT "bx_har_org_product_discount_code_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product_fee_config" ADD CONSTRAINT "bx_har_org_product_fee_config_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_product_fee_config"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product_fee_config" ADD CONSTRAINT "bx_har_org_product_fee_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product_fee_level_config" ADD CONSTRAINT "bx_har_org_product_fee_level_config_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_product_fee_level_config"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product_fee_level_config" ADD CONSTRAINT "bx_har_org_product_fee_level_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product_teacher" ADD CONSTRAINT "bx_har_org_product_teacher_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_product_teacher"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_product_teacher" ADD CONSTRAINT "bx_har_org_product_teacher_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_tax_setting" ADD CONSTRAINT "bx_har_org_tax_setting_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."org_tax_setting"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_org_tax_setting" ADD CONSTRAINT "bx_har_org_tax_setting_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_organization" ADD CONSTRAINT "bx_har_organization_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_organization" ADD CONSTRAINT "bx_har_organization_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_payment_method" ADD CONSTRAINT "bx_har_payment_method_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."payment_method"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_payment_method" ADD CONSTRAINT "bx_har_payment_method_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_payment_method" ADD CONSTRAINT "bx_har_payment_method_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_product" ADD CONSTRAINT "bx_har_product_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_product" ADD CONSTRAINT "bx_har_product_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_role" ADD CONSTRAINT "bx_har_role_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."role"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_role" ADD CONSTRAINT "bx_har_role_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_root_product" ADD CONSTRAINT "bx_har_root_product_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."root_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_root_product" ADD CONSTRAINT "bx_har_root_product_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_root_product_teacher" ADD CONSTRAINT "bx_har_root_product_teacher_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."root_product_teacher"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_root_product_teacher" ADD CONSTRAINT "bx_har_root_product_teacher_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_state" ADD CONSTRAINT "bx_har_state_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_tenant_vat_condition_option" ADD CONSTRAINT "bx_har_tenant_vat_condition_option_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."tenant_vat_condition_option"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_tenant_vat_condition_option" ADD CONSTRAINT "bx_har_tenant_vat_condition_option_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_tenant_vat_rate_option" ADD CONSTRAINT "bx_har_tenant_vat_rate_option_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."tenant_vat_rate_option"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_tenant_vat_rate_option" ADD CONSTRAINT "bx_har_tenant_vat_rate_option_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_user" ADD CONSTRAINT "bx_har_user_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_user" ADD CONSTRAINT "bx_har_user_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_user_role" ADD CONSTRAINT "bx_har_user_role_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."user_role"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_user_role" ADD CONSTRAINT "bx_har_user_role_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_user_role" ADD CONSTRAINT "fk_bx_har_organization" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_user_teacher" ADD CONSTRAINT "bx_har_user_teacher_bx_id_fkey" FOREIGN KEY ("bx_id") REFERENCES "public"."user_teacher"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bx_har_user_teacher" ADD CONSTRAINT "bx_har_user_teacher_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "center" ADD CONSTRAINT "center_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "public"."city"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "center" ADD CONSTRAINT "center_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "public"."state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "center" ADD CONSTRAINT "public_center_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "city" ADD CONSTRAINT "city_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "city" ADD CONSTRAINT "city_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "public"."state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "country_config" ADD CONSTRAINT "public_country_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product" ADD CONSTRAINT "org_product_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product" ADD CONSTRAINT "org_product_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product" ADD CONSTRAINT "org_product_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product" ADD CONSTRAINT "public_org_product_health_type_id_fkey" FOREIGN KEY ("health_type_id") REFERENCES "public"."health_type"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_method" ADD CONSTRAINT "payment_method_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_method" ADD CONSTRAINT "payment_method_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "fk_company_country" FOREIGN KEY ("company_country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "fk_parent1_user" FOREIGN KEY ("parent1_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "fk_parent2_user" FOREIGN KEY ("parent2_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_payment_method_id_fkey" FOREIGN KEY ("payment_method_id") REFERENCES "public"."payment_method"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_primary_participant_id_fkey" FOREIGN KEY ("primary_participant_id") REFERENCES "public"."program_participant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_program_accommodation_id_fkey" FOREIGN KEY ("program_accommodation_id") REFERENCES "public"."program_accommodation"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_program_fee_level_id_fkey" FOREIGN KEY ("program_fee_level_id") REFERENCES "public"."program_fee"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_program_schedules_id_fkey" FOREIGN KEY ("program_schedules_id") REFERENCES "public"."program_schedule"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant" ADD CONSTRAINT "program_participant_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "public"."program_participant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_payment_method_id_fkey" FOREIGN KEY ("payment_method_id") REFERENCES "public"."payment_method"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_program_accommodation_id_fkey" FOREIGN KEY ("program_accommodation_id") REFERENCES "public"."program_accommodation"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_refund_history_id_fkey" FOREIGN KEY ("refund_history_id") REFERENCES "public"."participant_refund_history"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_source_user_id_fkey" FOREIGN KEY ("source_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_transaction" ADD CONSTRAINT "program_participant_transaction_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product" ADD CONSTRAINT "product_root_product_id_fkey" FOREIGN KEY ("root_product_id") REFERENCES "public"."root_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf" ADD CONSTRAINT "org_paf_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf" ADD CONSTRAINT "org_paf_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_discount_code" ADD CONSTRAINT "org_product_discount_code_approved_by_user_id_fkey" FOREIGN KEY ("approved_by_user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "org_product_discount_code" ADD CONSTRAINT "org_product_discount_code_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "org_product_discount_code" ADD CONSTRAINT "org_product_discount_code_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_discount_code" ADD CONSTRAINT "org_product_discount_code_organization_product_id_fkey" FOREIGN KEY ("organization_product_id") REFERENCES "public"."org_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_discount_code" ADD CONSTRAINT "org_product_discount_code_requested_by_user_id_fkey" FOREIGN KEY ("requested_by_user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "org_product_discount_code" ADD CONSTRAINT "org_product_discount_code_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_discount_code_config" ADD CONSTRAINT "org_product_discount_code_config_org_product_id_fkey" FOREIGN KEY ("org_product_id") REFERENCES "public"."org_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_discount_code_config" ADD CONSTRAINT "org_product_discount_code_config_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_discount_code_config" ADD CONSTRAINT "org_product_discount_code_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_tax_setting" ADD CONSTRAINT "org_tax_setting_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_tax_setting" ADD CONSTRAINT "org_tax_setting_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organization" ADD CONSTRAINT "organization_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organization" ADD CONSTRAINT "organization_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_admin" ADD CONSTRAINT "program_admin_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_admin" ADD CONSTRAINT "program_admin_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_admin" ADD CONSTRAINT "program_admin_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf" ADD CONSTRAINT "program_paf_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf" ADD CONSTRAINT "program_paf_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fee_level_question" ADD CONSTRAINT "fee_level_question_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "health_type" ADD CONSTRAINT "health_type_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "master_city" ADD CONSTRAINT "master_city_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "master_city" ADD CONSTRAINT "master_city_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "public"."master_state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "master_state" ADD CONSTRAINT "master_state_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_calendar_config" ADD CONSTRAINT "org_calendar_config_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_calendar_config" ADD CONSTRAINT "org_calendar_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_language" ADD CONSTRAINT "org_language_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "public"."language"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_language" ADD CONSTRAINT "org_language_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_language" ADD CONSTRAINT "org_language_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_expense_category" ADD CONSTRAINT "org_paf_expense_category_organization_paf_id_fkey" FOREIGN KEY ("organization_paf_id") REFERENCES "public"."org_paf"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_expense_category" ADD CONSTRAINT "org_paf_expense_category_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_expense_rule" ADD CONSTRAINT "organization_paf_expense_rule_center_id_fkey" FOREIGN KEY ("center_id") REFERENCES "public"."center"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_expense_rule" ADD CONSTRAINT "organization_paf_expense_rule_organization_product_id_fkey" FOREIGN KEY ("organization_product_id") REFERENCES "public"."org_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_expense_rule" ADD CONSTRAINT "organization_paf_expense_rule_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "public"."state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_expense_rule" ADD CONSTRAINT "organization_paf_expense_rule_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_expense_rule" ADD CONSTRAINT "organization_paf_expense_rule_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_expense_rule" ADD CONSTRAINT "public_org_paf_expense_rule_organization_paf_id_fkey" FOREIGN KEY ("organization_paf_id") REFERENCES "public"."org_paf"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_submission_email_config" ADD CONSTRAINT "organization_paf_submission_email_config_tenant_fkey" FOREIGN KEY ("tenant") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_paf_submission_email_config" ADD CONSTRAINT "public_org_paf_submission_email_config_organization_paf_id_fkey" FOREIGN KEY ("organization_paf_id") REFERENCES "public"."org_paf"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "state" ADD CONSTRAINT "state_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_fee_config" ADD CONSTRAINT "org_product_fee_config_center_id_fkey" FOREIGN KEY ("center_id") REFERENCES "public"."center"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_fee_config" ADD CONSTRAINT "org_product_fee_config_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "public"."city"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_fee_config" ADD CONSTRAINT "org_product_fee_config_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_fee_config" ADD CONSTRAINT "org_product_fee_config_organization_product_id_fkey" FOREIGN KEY ("organization_product_id") REFERENCES "public"."org_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_fee_config" ADD CONSTRAINT "org_product_fee_config_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "public"."state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_fee_config" ADD CONSTRAINT "org_product_fee_config_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_fee_level_config" ADD CONSTRAINT "org_product_fee_level_config_product_fee_setting_id_fkey" FOREIGN KEY ("product_fee_setting_id") REFERENCES "public"."org_product_fee_config"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_fee_level_config" ADD CONSTRAINT "org_product_fee_level_config_tenant_fkey" FOREIGN KEY ("tenant") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_teacher" ADD CONSTRAINT "org_product_teacher_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_teacher" ADD CONSTRAINT "org_product_teacher_organization_product_id_fkey" FOREIGN KEY ("organization_product_id") REFERENCES "public"."org_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_teacher" ADD CONSTRAINT "org_product_teacher_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "org_product_teacher" ADD CONSTRAINT "org_product_teacher_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_hist_from_course_program_accommod_fkey" FOREIGN KEY ("from_course_program_accommodation_id") REFERENCES "public"."program_accommodation"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_hist_from_course_program_fee_leve_fkey" FOREIGN KEY ("from_course_program_fee_level_id") REFERENCES "public"."program_fee"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_hist_to_course_program_accommodat_fkey" FOREIGN KEY ("to_course_program_accommodation_id") REFERENCES "public"."program_accommodation"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_hist_to_course_program_fee_level__fkey" FOREIGN KEY ("to_course_program_fee_level_id") REFERENCES "public"."program_fee"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_history_approved_by_user_id_fkey" FOREIGN KEY ("approved_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_history_from_participant_id_fkey" FOREIGN KEY ("from_participant_id") REFERENCES "public"."program_participant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_history_from_program_id_fkey" FOREIGN KEY ("from_program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_history_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_history_raised_by_user_id_fkey" FOREIGN KEY ("raised_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_history_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_history_to_participant_id_fkey" FOREIGN KEY ("to_participant_id") REFERENCES "public"."program_participant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_reassignment_history" ADD CONSTRAINT "participant_reassignment_history_to_program_id_fkey" FOREIGN KEY ("to_program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_contact_info" ADD CONSTRAINT "program_contact_info_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_contact_info" ADD CONSTRAINT "program_contact_info_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_approved_by_user_id_fkey" FOREIGN KEY ("approved_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "public"."program_participant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_participant_transaction_id_fkey" FOREIGN KEY ("participant_transaction_id") REFERENCES "public"."program_participant_transaction"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_payment_method_id_fkey" FOREIGN KEY ("payment_method_id") REFERENCES "public"."payment_method"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_refund_transaction_id_fkey" FOREIGN KEY ("refund_transaction_id") REFERENCES "public"."program_participant_transaction"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_requested_by_user_id_fkey" FOREIGN KEY ("requested_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_refund_history" ADD CONSTRAINT "participant_refund_history_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_transaction_history_log" ADD CONSTRAINT "participant_transaction_history_log_modified_by_user_id_fkey" FOREIGN KEY ("modified_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_transaction_history_log" ADD CONSTRAINT "participant_transaction_history_log_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_transaction_history_log" ADD CONSTRAINT "participant_transaction_history_log_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "public"."program_participant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_transaction_history_log" ADD CONSTRAINT "participant_transaction_history_log_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participant_transaction_history_log" ADD CONSTRAINT "participant_transaction_history_participant_transaction_id_fkey" FOREIGN KEY ("participant_transaction_id") REFERENCES "public"."program_participant_transaction"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_tag" ADD CONSTRAINT "product_tag_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_tag" ADD CONSTRAINT "product_tag_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "public"."tag"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_accommodation" ADD CONSTRAINT "program_accommodation_accommodation_type_id_fkey" FOREIGN KEY ("accommodation_type_id") REFERENCES "public"."accommodation_type"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_accommodation" ADD CONSTRAINT "program_accommodation_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_accommodation" ADD CONSTRAINT "public_program_accommodation_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_fee" ADD CONSTRAINT "program_fee_org_product_fee_level_config_id_fkey" FOREIGN KEY ("org_product_fee_level_config_id") REFERENCES "public"."org_product_fee_level_config"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_fee" ADD CONSTRAINT "program_fee_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_fee" ADD CONSTRAINT "program_fee_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_language" ADD CONSTRAINT "program_language_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_language" ADD CONSTRAINT "program_language_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_language" ADD CONSTRAINT "public_program_language_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "public"."org_language"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_activity" ADD CONSTRAINT "program_paf_activity_program_paf_id_fkey" FOREIGN KEY ("program_paf_id") REFERENCES "public"."program_paf"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_activity" ADD CONSTRAINT "program_paf_activity_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_activity" ADD CONSTRAINT "program_paf_activity_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_expense" ADD CONSTRAINT "program_paf_expense_organization_paf_expense_category_id_fkey" FOREIGN KEY ("organization_paf_expense_category_id") REFERENCES "public"."org_paf_expense_category"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_expense" ADD CONSTRAINT "program_paf_expense_payment_method_id_fkey" FOREIGN KEY ("payment_method_id") REFERENCES "public"."payment_method"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_expense" ADD CONSTRAINT "program_paf_expense_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_expense" ADD CONSTRAINT "program_paf_expense_tenant_vat_condition_option_id_fkey" FOREIGN KEY ("tenant_vat_condition_option_id") REFERENCES "public"."tenant_vat_condition_option"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_expense" ADD CONSTRAINT "program_paf_expense_tenant_vat_rate_option_id_fkey" FOREIGN KEY ("tenant_vat_rate_option_id") REFERENCES "public"."tenant_vat_rate_option"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_expense" ADD CONSTRAINT "program_paf_expense_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_expense" ADD CONSTRAINT "public_program_paf_expense_program_paf_id_fkey" FOREIGN KEY ("program_paf_id") REFERENCES "public"."program_paf"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_revenue" ADD CONSTRAINT "program_paf_revenue_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_revenue" ADD CONSTRAINT "program_paf_revenue_payment_method_id_fkey" FOREIGN KEY ("payment_method_id") REFERENCES "public"."payment_method"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_paf_revenue" ADD CONSTRAINT "program_paf_revenue_program_paf_id_fkey" FOREIGN KEY ("program_paf_id") REFERENCES "public"."program_paf"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participant_details" ADD CONSTRAINT "child_program_participant_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "public"."program_participant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "registration_email_delivery_log" ADD CONSTRAINT "registration_email_delivery_l_program_participant_email_sc_fkey" FOREIGN KEY ("program_participant_email_scheduled_id") REFERENCES "public"."program_participants_scheduled_emails"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "registration_email_delivery_log" ADD CONSTRAINT "registration_email_delivery_l_program_participants_schedul_fkey" FOREIGN KEY ("program_participants_scheduled_email_id") REFERENCES "public"."program_participants_scheduled_emails"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "registration_email_delivery_log" ADD CONSTRAINT "registration_email_delivery_log_participant_registration_id_fke" FOREIGN KEY ("participant_registration_id") REFERENCES "public"."program_participant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participants_scheduled_emails" ADD CONSTRAINT "program_participants_scheduled_emails_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participants_scheduled_emails" ADD CONSTRAINT "program_participants_scheduled_emails_org_product_id_fkey" FOREIGN KEY ("org_product_id") REFERENCES "public"."org_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participants_scheduled_emails" ADD CONSTRAINT "program_participants_scheduled_emails_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participants_scheduled_emails" ADD CONSTRAINT "program_participants_scheduled_emails_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_participants_scheduled_emails" ADD CONSTRAINT "program_participants_scheduled_emails_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_queue_tasks" ADD CONSTRAINT "program_queue_tasks_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_schedule" ADD CONSTRAINT "program_schedule_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "program_schedule" ADD CONSTRAINT "program_schedule_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "root_product_teacher" ADD CONSTRAINT "root_product_teacher_root_product_id_fkey" FOREIGN KEY ("root_product_id") REFERENCES "public"."root_product"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "root_product_teacher" ADD CONSTRAINT "root_product_teacher_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "root_product_teacher" ADD CONSTRAINT "root_product_teacher_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sync_setting_log" ADD CONSTRAINT "sync_setting_log_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tenant_country" ADD CONSTRAINT "tenant_country_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "public"."country"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tenant_country" ADD CONSTRAINT "tenant_country_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tenant_vat_condition_option" ADD CONSTRAINT "tenant_vat_condition_option_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tenant_vat_rate_option" ADD CONSTRAINT "tenant_vat_rate_option_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_browser_history" ADD CONSTRAINT "public_user_browser_history_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_browser_history" ADD CONSTRAINT "user_browser_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_data_preference" ADD CONSTRAINT "public_user_data_preference_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_data_preference" ADD CONSTRAINT "public_user_data_preference_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_email_history_log" ADD CONSTRAINT "user_email_history_log_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_email_invitation_log" ADD CONSTRAINT "user_email_invitation_log_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_email_invitation_log" ADD CONSTRAINT "user_email_invitation_log_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_preference" ADD CONSTRAINT "public_user_preference_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role" ADD CONSTRAINT "fk_user_role_organization" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role" ADD CONSTRAINT "user_role_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "public"."role"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role" ADD CONSTRAINT "user_role_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role" ADD CONSTRAINT "user_role_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_teacher" ADD CONSTRAINT "user_teacher_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "venue" ADD CONSTRAINT "venue_center_id_fkey" FOREIGN KEY ("center_id") REFERENCES "public"."center"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "venue" ADD CONSTRAINT "venue_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "public"."city"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "venue" ADD CONSTRAINT "venue_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "public"."state"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "venue" ADD CONSTRAINT "venue_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_event_parent_id_is_oline" ON "program" USING btree ("parent_id" int8_ops,"is_online" bool_ops) WHERE (category = 'EVENT'::product_category);--> statement-breakpoint
CREATE INDEX "idx_program_city_id" ON "program" USING btree ("city_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_course_multi_index" ON "program" USING btree ("tenant_id" enum_ops,"organization_id" int8_ops,"status" int8_ops) WHERE (category = 'COURSE'::product_category);--> statement-breakpoint
CREATE INDEX "idx_program_created_by_user_id" ON "program" USING btree ("created_by_user_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_event_multi_index" ON "program" USING btree ("tenant_id" enum_ops,"organization_id" int8_ops,"repeat_type" enum_ops,"parent_id" int8_ops,"status" int8_ops) WHERE (category = 'EVENT'::product_category);--> statement-breakpoint
CREATE INDEX "idx_program_event_name" ON "program" USING gin ("event_name" jsonb_ops) WHERE (category = 'EVENT'::product_category);--> statement-breakpoint
CREATE INDEX "idx_program_facilitator_name" ON "program" USING gin ("facilitator_name" gin_trgm_ops) WHERE (category = 'EVENT'::product_category);--> statement-breakpoint
CREATE INDEX "idx_program_is_resedential" ON "program" USING btree ("is_residential_program" bool_ops);--> statement-breakpoint
CREATE INDEX "idx_program_org_product_fee_config_id" ON "program" USING btree ("org_product_fee_config_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_organization_id" ON "program" USING btree ("organization_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_organization_product_id" ON "program" USING btree ("organization_product_id" int8_ops) WHERE (category = 'COURSE'::product_category);--> statement-breakpoint
CREATE INDEX "idx_program_program_accounting_status" ON "program" USING btree ("program_accounting_status" enum_ops);--> statement-breakpoint
CREATE INDEX "idx_program_program_code" ON "program" USING gin ("program_code" gin_trgm_ops);--> statement-breakpoint
CREATE INDEX "idx_program_start_date" ON "program" USING btree ("start_date" timestamptz_ops);--> statement-breakpoint
CREATE INDEX "idx_program_state_center" ON "program" USING btree ("state_id" int8_ops,"center_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_state_city_center" ON "program" USING btree ("state_id" int8_ops,"city_id" int8_ops,"center_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_org_product_organization_id" ON "org_product" USING btree ("organization_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_org_paf_organization" ON "org_paf" USING btree ("organization_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_activation_date" ON "org_product_discount_code" USING btree ("activation_date" timestamptz_ops);--> statement-breakpoint
CREATE INDEX "idx_approved_by_user" ON "org_product_discount_code" USING btree ("approved_by_user_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_created_by_user" ON "org_product_discount_code" USING btree ("created_by_user_id" int8_ops,"created_by_user_role" text_ops);--> statement-breakpoint
CREATE INDEX "idx_discount_code_btree" ON "org_product_discount_code" USING btree ("discount_code" text_ops);--> statement-breakpoint
CREATE INDEX "idx_discount_code_gin" ON "org_product_discount_code" USING gin ("discount_code" gin_trgm_ops);--> statement-breakpoint
CREATE INDEX "idx_discount_fees" ON "org_product_discount_code" USING btree ("discount_in_organization_fee" numeric_ops,"discount_in_accommodation_fee" numeric_ops,"discount_in_expense_fee" numeric_ops);--> statement-breakpoint
CREATE INDEX "idx_expiration_date" ON "org_product_discount_code" USING btree ("expiration_date" timestamptz_ops);--> statement-breakpoint
CREATE INDEX "idx_no_of_times_used" ON "org_product_discount_code" USING btree ("no_of_times_used" numeric_ops);--> statement-breakpoint
CREATE INDEX "idx_number_of_usage_allowed" ON "org_product_discount_code" USING btree ("number_of_usage_allowed" numeric_ops);--> statement-breakpoint
CREATE INDEX "idx_org_product" ON "org_product_discount_code" USING btree ("organization_product_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_ids" ON "org_product_discount_code" USING gin ("program_ids" array_ops);--> statement-breakpoint
CREATE INDEX "idx_requested_by_user" ON "org_product_discount_code" USING btree ("requested_by_user_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_state_city_gin" ON "org_product_discount_code" USING gin ("state_ids" array_ops,"city_ids" array_ops);--> statement-breakpoint
CREATE INDEX "idx_status" ON "org_product_discount_code" USING btree ("status" enum_ops);--> statement-breakpoint
CREATE INDEX "idx_tenant_org_status" ON "org_product_discount_code" USING btree ("tenant_id" int8_ops,"organization_id" int8_ops,"status" enum_ops);--> statement-breakpoint
CREATE INDEX "idx_org_tax_setting_organization" ON "org_tax_setting" USING btree ("organization_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_admin_program_id" ON "program_admin" USING btree ("program_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_admin_user_id" ON "program_admin" USING btree ("user_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_org_product_teacher_multi_column_index" ON "org_product_teacher" USING btree ("tenant_id" int8_ops,"user_id" int8_ops,"organization_id" int8_ops,"organization_product_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_org_product_teacher_user_id" ON "org_product_teacher" USING btree ("user_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_contact_info_program_id" ON "program_contact_info" USING btree ("program_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_accommodation_program_id" ON "program_accommodation" USING btree ("program_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_fee_program_id" ON "program_fee" USING btree ("program_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_languages_program_id" ON "program_language" USING btree ("program_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_program_queue_tasks_program_status_type" ON "program_queue_tasks" USING btree ("program_id" enum_ops,"queue_status" int8_ops,"queue_type" enum_ops);--> statement-breakpoint
CREATE INDEX "idx_program_schedule_program_id" ON "program_schedule" USING btree ("program_id" int8_ops);--> statement-breakpoint
CREATE INDEX "idx_user_role_multi_column_index" ON "user_role" USING btree ("tenant_id" int4_ops,"user_id" int8_ops,"role_id" int8_ops,"organization_id" int4_ops);--> statement-breakpoint
CREATE VIEW "public"."course_additional_sale_view" AS (SELECT DISTINCT ON (ppt.id) u.full_name AS name, ppt.id, ppt.participant_code AS registration_id, ppt.payment_transaction_status, ppt.tenant_id, ppt.total_amount, ppt.accommodation_fee, ppt.expense_fee, ppt.organization_fee, ppt.organization_tax, ppt.expense_fee_tax, ppt.accommodation_tax, pm.mode AS payment_mode, ppt.created_at AS requested_date, ppt.reason_for_additional_sale, pp.id AS program_participant_id, op.name AS course_type, op.id AS course_type_id, p.subtitle AS course_subtitle, p.id AS course_id, p.program_code AS course_code, p.start_date AS course_start_date, c.name AS city_name, ppt.payment_transaction_id, pp.organization_id FROM program_participant_transaction ppt JOIN program p ON ppt.program_id = p.id JOIN program_participant pp ON ppt.participant_code = pp.participant_code JOIN "user" u ON pp.user_id = u.id LEFT JOIN payment_method pm ON ppt.payment_method_id = pm.id JOIN org_product op ON p.organization_product_id = op.id JOIN city c ON p.city_id = c.id WHERE ppt.is_additional_sale = true AND p.category = 'COURSE'::product_category AND pp.is_deleted = false AND ((( SELECT get_accessible_course_ids() AS get_accessible_course_ids)) = 'null'::jsonb OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_course_ids())::bigint AS jsonb_array_elements_text))));--> statement-breakpoint
CREATE VIEW "public"."cx_team_product_mapping_view" AS (SELECT bhop.id, t.name AS country, p.name ->> 'en'::text AS product_name, bhop.har_course_type_ids AS harmony_ids FROM bx_har_org_product bhop, tenant t, org_product op, product p WHERE t.id = bhop.tenant_id AND bhop.bx_id = op.id AND op.product_id = p.id ORDER BY bhop.id);--> statement-breakpoint
CREATE VIEW "public"."event_additional_sale_view" AS (SELECT DISTINCT ON (ppt.id) u.full_name AS name, ppt.id, ppt.participant_code AS registration_id, ppt.payment_transaction_status, ppt.tenant_id, ppt.total_amount, ppt.accommodation_fee, ppt.expense_fee, ppt.organization_fee, ppt.organization_tax, ppt.expense_fee_tax, ppt.accommodation_tax, pm.mode AS payment_mode, ppt.created_at AS requested_date, ppt.reason_for_additional_sale, pp.id AS program_participant_id, op.name AS event_type, op.id AS event_type_id, p.event_name, p.id AS event_id, p.program_code AS event_code, p.start_date AS event_start_date, c.name AS city_name, ppt.payment_transaction_id, pp.organization_id FROM program_participant_transaction ppt JOIN program p ON ppt.program_id = p.id JOIN program_participant pp ON ppt.participant_code = pp.participant_code JOIN "user" u ON pp.user_id = u.id LEFT JOIN payment_method pm ON ppt.payment_method_id = pm.id JOIN org_product op ON p.organization_product_id = op.id JOIN city c ON p.city_id = c.id WHERE ppt.is_additional_sale = true AND p.category = 'EVENT'::product_category AND ((( SELECT get_accessible_event_ids() AS get_accessible_event_ids)) = 'null'::jsonb OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_event_ids())::bigint AS jsonb_array_elements_text))));--> statement-breakpoint
CREATE VIEW "public"."event_view" AS (SELECT p.id, p.created_at, p.country_id, p.organization_id, p.venue_id, p.details_page_url, p.registration_url, p.program_code, p.program_description, p.email_notes, p.program_notes, p.is_early_bird_enabled, p.status, p.is_residential_program, p.accommodation_fee_payment_mode, p.state_id, p.city_id, p.center_id, p.created_date, p.created_by_user_id, p.approved_by_user_id, p.approved_date, p.modified_date, p.last_modified_by_user_id, p.is_geo_restriction_applicable, p.registration_allowed_countries, p.bcc_registration_confirmation_email_ids, p.disable_bank_transfer_paylater, p.early_bird_cut_off_period, p.hour_format, p.end_date, p.start_date, p.is_language_translation_for_participants, p.is_registration_required, p.max_capacity, p.online_url, p.time_zone_id, p.visibility, p.program_accounting_status, p.program_accounting_rejection_feedback, p.program_accounting_modified_at, p.revenue, p.total_participant_count, p.organization_product_id, p.tenant_id, p.cancelled_participant_revenue, p.is_questions_for_roommate_snoring_enabled, p.is_questions_for_snore_enabled, p.expense_fee_payment_mode, p.expense_amount, p.is_visitor_tax_collected, p.is_food_fee_collected, p.visitor_tax_total_amount, p.visitor_tax_day_count, p.visitor_tax_per_day, p.food_fee_total_amount, p.food_fee_day_count, p.food_fee_per_day, p.food_fee_tax, p.expense_fee_tax, p.expense_fee_sub_total, p.food_fee_sub_total, p.participant_count, p.is_registration_via_3rd_party, p.event_name, p.is_custom_event_name, p.is_facilitator_name_displayed, p.is_online, p.facilitator_name, p.facilitator_label, p.max_tickets_per_customer, p.is_all_participants_info_required, p.repeat_type, p.repeat_end_type, p.occurance_count, p.weekly_repeat_type, p.repeat_on_days, p.repeat_on_weeks, p.is_same_day_of_all_months, p.is_paid_program, p.fee_level_label, p.rrule, p.repeat_end_date, p.parent_id, p.is_deleted, p.old_status, CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(op.revenue_fields_list) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE((pp.offline_revenue ->> 'offline_revenue'::text)::numeric, 0::numeric) ELSE 0::numeric END AS offline_revenue, CASE WHEN p.is_registration_required = false AND p.repeat_type <> 'NEVER_REPEAT'::program_repeat_type THEN true ELSE false END AS is_reg_off_repeat_event, CASE WHEN o.include_canceled_participants_in_eaf = true THEN COALESCE(p.revenue, 0::numeric) + COALESCE(p.cancelled_participant_revenue, 0::numeric) ELSE COALESCE(p.revenue, 0::numeric) END + COALESCE( CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(op.revenue_fields_list) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN (pp.offline_revenue ->> 'offline_revenue'::text)::numeric ELSE 0::numeric END, 0::numeric) AS total_revenue, ARRAY( SELECT pa.user_id FROM program_admin pa WHERE pa.program_id = p.id AND pa.program_user_action = 'PROGRAM_ORGANIZER'::user_type) AS program_organizer_ids, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS organizer_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = p.id AND pa.program_user_action = 'PROGRAM_ORGANIZER'::user_type) AS program_organizer_names, ( SELECT d.discount_code FROM org_product_discount_code d WHERE d.organization_id = p.organization_id AND d.organization_product_id = p.organization_product_id AND (p.id = ANY (d.program_ids)) AND d.is_deleted = false LIMIT 1) AS discount_code, ( SELECT org_product_discount_code_config.privilege_type FROM org_product_discount_code_config WHERE org_product_discount_code_config.organization_id = p.organization_id AND org_product_discount_code_config.org_product_id = p.organization_product_id LIMIT 1) AS discount_code_privilege, p.registration_end_date, p.registration_cut_off_days FROM program p JOIN organization o ON p.organization_id = o.id LEFT JOIN org_paf op ON o.id = op.organization_id AND op.category = 'EVENT'::program_category LEFT JOIN program_paf pp ON p.id = pp.program_id LEFT JOIN org_tax_setting ot ON o.id = ot.organization_id LEFT JOIN org_product opd ON p.organization_product_id = opd.id WHERE p.category = 'EVENT'::product_category AND p.is_deleted = false AND ((( SELECT get_accessible_event_ids() AS accessible_event_ids)) = 'null'::jsonb OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_event_ids())::bigint AS jsonb_array_elements_text))));--> statement-breakpoint
CREATE VIEW "public"."hypopg_list_indexes" AS (SELECT h.indexrelid, h.indexname AS index_name, n.nspname AS schema_name, COALESCE(c.relname, '<dropped>'::name) AS table_name, am.amname AS am_name FROM hypopg() h(indexname, indexrelid, indrelid, innatts, indisunique, indkey, indcollation, indclass, indoption, indexprs, indpred, amid) LEFT JOIN pg_class c ON c.oid = h.indrelid LEFT JOIN pg_namespace n ON n.oid = c.relnamespace LEFT JOIN pg_am am ON am.oid = h.amid);--> statement-breakpoint
CREATE VIEW "public"."hypopg_hidden_indexes" AS (SELECT h.indexid AS indexrelid, i.relname AS index_name, n.nspname AS schema_name, t.relname AS table_name, m.amname AS am_name, false AS is_hypo FROM hypopg_hidden_indexes() h(indexid) JOIN pg_index x ON x.indexrelid = h.indexid JOIN pg_class i ON i.oid = h.indexid JOIN pg_namespace n ON n.oid = i.relnamespace JOIN pg_class t ON t.oid = x.indrelid JOIN pg_am m ON m.oid = i.relam UNION ALL SELECT hl.indexrelid, hl.index_name, hl.schema_name, hl.table_name, hl.am_name, true AS is_hypo FROM hypopg_hidden_indexes() hi(indexid) JOIN hypopg_list_indexes hl ON hl.indexrelid = hi.indexid ORDER BY 2);--> statement-breakpoint
CREATE VIEW "public"."org_product_discount_code_event_view" AS (SELECT p.id, p.created_at, p.organization_id, p.organization_product_id, p.program_ids, p.from_program_start_date, p.to_program_start_date, p.state_ids, p.city_ids, p.description, p.status, p.number_of_usage_allowed, p.activation_date, p.expiration_date, p.discount_type, p.discount_in_organization_fee, p.discount_in_expense_fee, p.discount_in_accommodation_fee, p.total_discount_fee, p.discount_code_type, p.discount_code, p.is_discount_applied_on_early_bird_fee, p.is_discount_applied_on_fee_level, p.is_discount_code_enabled_for_specific_emails, p.emails_ids_to_apply_discount, p.category, p.no_of_times_used, p.tenant_id, p.created_by_user_id, p.approved_by_user_id, p.requested_by_user_id, ( SELECT string_agg(c.name::text, ', '::text ORDER BY (c.name::text)) AS string_agg FROM city c WHERE c.id = ANY (p.city_ids)) AS city_names, ( SELECT string_agg(s.name::text, ', '::text ORDER BY (s.name::text)) AS string_agg FROM state s WHERE s.id = ANY (p.state_ids)) AS state_names, ( SELECT ARRAY( SELECT pr.program_code FROM program pr WHERE pr.id = ANY (p.program_ids) ORDER BY pr.program_code) AS "array") AS program_codes, p.is_applicant_personally_interviewed, p.is_requested, p.is_deleted, p.rejected_reason, p.discount_in_food_fee, p.discount_in_visitor_tax, p.created_by_user_role, p.is_internal_discount_code FROM org_product_discount_code p WHERE p.category = 'EVENT'::product_category AND (( SELECT get_accessible_event_discount_code_ids() = 'null'::jsonb) OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_event_discount_code_ids())::bigint AS jsonb_array_elements_text))));--> statement-breakpoint
CREATE VIEW "public"."org_product_discount_code_view" AS (SELECT p.id, p.created_at, p.organization_id, p.organization_product_id, p.program_ids, p.from_program_start_date, p.to_program_start_date, p.state_ids, p.city_ids, p.description, p.status, p.number_of_usage_allowed, p.activation_date, p.expiration_date, p.discount_type, p.discount_in_organization_fee, p.discount_in_expense_fee, p.discount_in_accommodation_fee, p.total_discount_fee, p.discount_code_type, p.discount_code, p.is_discount_applied_on_early_bird_fee, p.is_discount_applied_on_fee_level, p.is_discount_code_enabled_for_specific_emails, p.emails_ids_to_apply_discount, p.category, p.no_of_times_used, p.tenant_id, p.created_by_user_id, p.approved_by_user_id, p.requested_by_user_id, ( SELECT string_agg(c.name::text, ', '::text ORDER BY c.name) AS string_agg FROM city c WHERE c.id = ANY (p.city_ids)) AS city_names, ( SELECT string_agg(s.name::text, ', '::text ORDER BY s.name) AS string_agg FROM state s WHERE s.id = ANY (p.state_ids)) AS state_names, ( SELECT ARRAY( SELECT pr.program_code FROM program pr WHERE pr.id = ANY (p.program_ids) ORDER BY pr.program_code) AS "array") AS program_codes, p.is_applicant_personally_interviewed, p.is_requested, p.is_deleted, p.rejected_reason, p.discount_in_food_fee, p.discount_in_visitor_tax, p.created_by_user_role, p.is_internal_discount_code FROM org_product_discount_code p WHERE p.category = 'COURSE'::product_category AND (( SELECT get_accessible_course_discount_code_ids() = 'null'::jsonb) OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_course_discount_code_ids())::bigint AS jsonb_array_elements_text))));--> statement-breakpoint
CREATE VIEW "public"."participant_reassignment_history_view" WITH (security_invoker = true) AS (SELECT prh.id, prh.created_at, prh.approved_by_user_id, prh.from_participant_id, prh.from_program_id, prh.organization_id, prh.tenant_id, p_from.organization_product_id AS course_type_id, p_from.start_date AS from_course_start_date, p_to.start_date AS to_course_start_date, p_from.end_date AS from_course_end_date, p_to.end_date AS to_course_end_date, prh.participant_code, prh.raised_by_user_id, prh.reason_for_transfer, prh.to_participant_id, prh.to_program_id, prh.transfer_status, prh.updated_at, prh.reason_for_rejection, p_from.organization_product_id AS from_course_type_id, p_to.organization_product_id AS to_course_type_id, op_from.name AS from_course_name, op_to.name AS to_course_name, u_raised.full_name AS raised_by_user_name, u_approved.full_name AS approved_by_user_name, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS from_course_teachers FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = prh.from_program_id AND pa.program_user_action = 'TEACHER'::user_type) AS from_course_teachers, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS to_course_teachers FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = prh.to_program_id AND pa.program_user_action = 'TEACHER'::user_type) AS to_course_teachers, ( SELECT string_agg(pc.contact_name, ', '::text ORDER BY pc.contact_name) AS from_course_contact_names FROM program_contact_info pc WHERE pc.program_id = prh.from_program_id) AS from_course_contact_names, ( SELECT string_agg(pc.contact_name, ', '::text ORDER BY pc.contact_name) AS to_course_contact_names FROM program_contact_info pc WHERE pc.program_id = prh.to_program_id) AS to_course_contact_names, ( SELECT string_agg(pc.contact_email, ', '::text ORDER BY pc.contact_email) AS from_course_contact_emails FROM program_contact_info pc WHERE pc.program_id = prh.from_program_id) AS from_course_contact_emails, ( SELECT string_agg(pc.contact_email, ', '::text ORDER BY pc.contact_email) AS to_course_contact_emails FROM program_contact_info pc WHERE pc.program_id = prh.to_program_id) AS to_course_contact_emails, ( SELECT string_agg(pc.contact_number, ', '::text ORDER BY pc.contact_number) AS from_course_contact_mobiles FROM program_contact_info pc WHERE pc.program_id = prh.from_program_id) AS from_course_contact_mobiles, ( SELECT string_agg(pc.contact_number, ', '::text ORDER BY pc.contact_number) AS to_course_contact_mobiles FROM program_contact_info pc WHERE pc.program_id = prh.to_program_id) AS to_course_contact_mobiles, prh.from_program_code, prh.to_program_code, u_participant.full_name AS participant_name, prh.to_course_organization_fee, prh.from_course_accommodation_fee, prh.to_course_accommodation_fee, prh.from_course_expense_fee, prh.to_course_expense_fee, prh.from_course_total_fee, prh.to_course_total_fee, prh.from_course_program_fee_level_id, prh.to_course_program_fee_level_id, prh.from_course_program_accommodation_id, prh.to_course_program_accommodation_id, prh.from_course_organization_fee FROM participant_reassignment_history prh LEFT JOIN program p_from ON prh.from_program_id = p_from.id LEFT JOIN org_product op_from ON p_from.organization_product_id = op_from.id LEFT JOIN program p_to ON prh.to_program_id = p_to.id LEFT JOIN org_product op_to ON p_to.organization_product_id = op_to.id LEFT JOIN "user" u_raised ON prh.raised_by_user_id = u_raised.id LEFT JOIN "user" u_approved ON prh.approved_by_user_id = u_approved.id LEFT JOIN program_participant pp ON prh.from_participant_id = pp.id LEFT JOIN "user" u_participant ON pp.user_id = u_participant.id);--> statement-breakpoint
CREATE VIEW "public"."participant_refund_history_view" AS (SELECT prh.id, prh.created_at, prh.participant_id, prh.tenant_id, prh.organization_id, prh.program_id, prh.requested_by_user_id, prh.approved_by_user_id, prh.refund_status, prh.organization_fee, prh.accommodation_fee, prh.expense_fee, prh.approved_organization_fee, prh.approved_accommodation_fee, prh.approved_expense_fee, prh.participant_transaction_id, prh.updated_at, prh.payment_method_id, prh.cash_details, prh.bank_name, prh.cheque_number, prh.refund_transaction_id, prh.payment_transaction_id, prh.payment_receipt_url, prh.payment_receipt_file_name, prh.approved_amount, prh.requested_amount, prh.event_participants_amount_breakdown, prh.approve_or_reject_refund_remarks, prh.attendance_status, prh.request_refund_remarks, u.full_name AS participant_name, p.name AS course_name, pp.event_name, pp.subtitle AS course_subtitle, pp.program_code, pp.start_date AS course_start_date, pp.organization_product_id AS course_type_id, rbu.full_name AS requested_by_user_name FROM participant_refund_history prh LEFT JOIN program pp ON prh.program_id = pp.id LEFT JOIN org_product op ON pp.organization_product_id = op.id LEFT JOIN product p ON op.product_id = p.id LEFT JOIN program_participant ppt ON prh.participant_id = ppt.id LEFT JOIN "user" u ON ppt.user_id = u.id LEFT JOIN "user" rbu ON prh.requested_by_user_id = rbu.id);--> statement-breakpoint
CREATE VIEW "public"."program_iaolf_view" AS (SELECT p.id, p.program_code, p.status, p.fee_component_summary, p.cancelled_participant_fee_component_summary, p.program_accounting_status, p.end_date, p.start_date, p.city_id, p.subtitle, p.tenant_id, opd.iaolf_revenue_share, c.name AS city_name, opd.name AS organization_product_name, opd.id AS organization_product_id, count(*) FILTER (WHERE pf.fee_level = 'REGULAR'::program_fee_level AND pp.discount_code IS NULL AND pp.is_early_bird_used = false AND pp.registration_transaction_status <> 'FAILED'::participant_payment_status) AS full_fee_paid_participants_count, count(*) FILTER (WHERE ((pf.fee_level = ANY (ARRAY['STUDENT'::program_fee_level, 'SENIOR_CITIZEN'::program_fee_level])) OR pf.fee_level = 'REGULAR'::program_fee_level AND (pp.discount_code IS NOT NULL OR pp.is_early_bird_used = true)) AND pp.registration_transaction_status <> 'FAILED'::participant_payment_status) AS reduced_price_participant_count, count(*) FILTER (WHERE pf.fee_level = 'REPEATER'::program_fee_level AND pp.registration_transaction_status <> 'FAILED'::participant_payment_status) AS repeater_count, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY u.full_name) AS string_agg FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type) AS program_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS string_agg FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher opt ON opt.user_id = u.id AND opt.organization_product_id = p.organization_product_id WHERE pa.program_id = p.id AND pa.program_user_action = 'ASSISTANT_TEACHER'::user_type AND opt.ttp_certification_type = 'ASSIST'::ttp_certification_types) AS assist_teacher_names, p.organization_id FROM program p LEFT JOIN program_participant pp ON p.id = pp.program_id LEFT JOIN program_fee pf ON pp.program_fee_level_id = pf.id LEFT JOIN org_product opd ON p.organization_product_id = opd.id LEFT JOIN city c ON p.city_id = c.id WHERE p.category = 'COURSE'::product_category GROUP BY p.id, opd.iaolf_revenue_share, c.name, opd.name, opd.id);--> statement-breakpoint
CREATE VIEW "public"."program_participant_view" AS (SELECT pp.id, pp.created_at, pp.is_payment_refund_request, pp.is_payment_refunded, pp.program_fee_level_id, pp.program_id, pp.discount_code, pp.discounted_amount, pp.legal_agreement_version, pp.customer_device_details_section, pp.utm_parameters_section, pp.total_amount, pp.how_did_you_find_the_course, pp.health_declaration_consent_date, pp.program_agreement_date, pp.memo, pp.donation_date, pp.organization_id, pp.participant_code, pp.accommodation_snore, pp.roommate_preferences_1, pp.roommate_preferences_2, pp.roommate_preferences_3, pp.roommate_snore, pp.is_manual_registration, pp.balance_due, pp.program_accommodation_id, pp.retry_payment_url, pp.invoice_number, pp.attendance_status, pp.payment_type, pp.payment_status, pp.user_id, pp.health_declaration_status, pp.is_guest, pp.number_of_participant_registered, pp.program_schedules_id, pp.payment_method_id, pp.program_agreement_status, pp.tenant_id, pp.is_transfer_requested, pp.is_transferred, pp.is_online_payment, pp.is_early_bird_used, pp.eligibility_criteria_answer, pp.is_eligibility_criteria_checked, pp.selected_language_code, pp.invoice_url, pp.refund_invoice_number, pp.refund_invoice_url, pp.registration_id, pp.accommodation_discount_amount, pp.organization_discount_amount, pp.discount_description, pp.fee_level_response, pp.payment_or_attendance_status_updated_timestamp, pp.is_deleted, pp.send_transfer_email_to_designated_teacher, pp.send_transfer_email_to_participant, pp.company_name, pp.company_vat, pp.company_address, pp.company_country_id, pp.company_email, pp.send_additional_sale_email_to_participant, pp.send_additional_sale_email_to_teacher_or_organizer, pp.send_refund_email_to_participant, pp.send_refund_email_to_teacher_or_organizer, pp.parent1_user_id, pp.parent2_user_id, pp.expense_discount_amount, pp.food_discount_amount, pp.visitor_tax_discount_amount, pp.registration_transaction_status, pp.ticket_count, pp.primary_participant_id, pp.ticket_fee_level_break_down, pp.is_primary_participant, pp.deposit_type, pp.payment_info, pp.offline_registration_form_file_name, pp.offline_registration_form_url, pp.no_of_open_transactions > 0 AS is_transaction_pending, pp.event_ticket_url, pp.post_registration_discount_details, pp.open_fee_component_summary, p.registration_type, COALESCE(pp.primary_participant_id, pp.id) AS primary_participant_sort_id, COALESCE(( SELECT json_agg(pt.*) AS json_agg FROM program_participant_transaction pt WHERE pt.participant_code = pp.participant_code), '[]'::json) AS program_participant_transaction, COALESCE(( SELECT json_agg(red.*) AS json_agg FROM registration_email_delivery_log red WHERE red.participant_code = pp.participant_code), '[]'::json) AS registration_email_delivery_log, COALESCE(( SELECT json_agg(json_build_object('participant_name', u.full_name, 'participant_code', pp_related.participant_code, 'fee_level_id', pp_related.program_fee_level_id, 'fee_level_label', pf_related.custom_fee_label, 'fee_level_amount', CASE WHEN pp_related.is_early_bird_used THEN pf_related.early_bird_total ELSE pf_related.total END, 'accommodation_id', pp_related.program_accommodation_id, 'accommodation_type', pa_related.name, 'accommodation_amount', pa_related.total)) AS json_agg FROM program_participant pp_related LEFT JOIN "user" u ON pp_related.user_id = u.id LEFT JOIN program_fee pf_related ON pp_related.program_fee_level_id = pf_related.id LEFT JOIN program_accommodation pa_related ON pp_related.program_accommodation_id = pa_related.id WHERE (pp_related.primary_participant_id = pp.id OR pp_related.id = pp.id) AND pp.is_primary_participant = true AND p.registration_type = 'GROUP'::registartion_type), '[]'::json) AS participant_group_info, COALESCE( CASE WHEN pp.ticket_fee_level_break_down IS NOT NULL THEN (ARRAY( SELECT (ticket_json.ticket_json ->> 'fee_level_id'::text)::integer AS int4 FROM LATERAL unnest(pp.ticket_fee_level_break_down) ticket_json(ticket_json)))::bigint[] ELSE ARRAY[pp.program_fee_level_id] END, '{}'::integer[]::bigint[]) AS fee_level_ids, COALESCE(( SELECT json_agg(json_build_object('fee_level_label', pf_ticketed.custom_fee_label, 'fee_per_person', CASE WHEN pp.is_early_bird_used THEN pf_ticketed.early_bird_total ELSE pf_ticketed.total END, 'quantity', (ticket_json.ticket_json ->> 'no_of_tickets'::text)::integer, 'amount', ((ticket_json.ticket_json ->> 'no_of_tickets'::text)::integer)::numeric * CASE WHEN pp.is_early_bird_used THEN pf_ticketed.early_bird_total ELSE pf_ticketed.total END)) AS json_agg FROM LATERAL unnest(pp.ticket_fee_level_break_down) ticket_json(ticket_json) LEFT JOIN program_fee pf_ticketed ON ((ticket_json.ticket_json ->> 'fee_level_id'::text)::integer) = pf_ticketed.id WHERE p.registration_type = 'TICKET'::registartion_type), '[]'::json) AS participant_ticketed_info, jsonb_build_object('org_fee', COALESCE(payment_agg.org_fee, 0::numeric), 'accommodation_fee', COALESCE(payment_agg.accommodation_fee, 0::numeric), 'expense_fee', COALESCE(payment_agg.expense_fee, 0::numeric), 'food_fee', COALESCE(payment_agg.food_fee, 0::numeric), 'visitor_tax', COALESCE(payment_agg.visitor_tax, 0::numeric), 'total_paid', COALESCE(payment_agg.total_paid, 0::numeric)) AS payment_summary FROM program_participant pp LEFT JOIN program p ON pp.program_id = p.id LEFT JOIN ( SELECT pt.participant_code, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.organization_fee + pt.organization_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - (pt.organization_fee + pt.organization_tax) ELSE 0::numeric END) AS org_fee, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.accommodation_fee + pt.accommodation_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - (pt.accommodation_fee + pt.accommodation_tax) ELSE 0::numeric END) AS accommodation_fee, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.expense_fee + pt.expense_fee_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - (pt.expense_fee + pt.expense_fee_tax) ELSE 0::numeric END) AS expense_fee, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.food_fee + pt.food_fee_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - (pt.food_fee + pt.food_fee_tax) ELSE 0::numeric END) AS food_fee, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.visitor_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - pt.visitor_tax ELSE 0::numeric END) AS visitor_tax, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.total_amount WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - pt.total_amount ELSE 0::numeric END) AS total_paid FROM program_participant_transaction pt GROUP BY pt.participant_code) payment_agg ON pp.participant_code = payment_agg.participant_code);--> statement-breakpoint
CREATE VIEW "public"."program_participants_scheduled_emails_view" WITH (security_invoker = true) AS (SELECT participant_id.participant_id AS id, ppse.id AS program_participants_scheduled_emails_id, u.user_name, u.full_name, u.mobile, u.email, CASE WHEN p.category = 'EVENT'::product_category THEN ( SELECT jsonb_agg(jsonb_build_object('label', pf.custom_fee_label, 'quantity', (t.fee_level_jsonb ->> 'no_of_tickets'::text)::integer)) AS jsonb_agg FROM unnest(pp.ticket_fee_level_break_down) t(fee_level_jsonb) JOIN program_fee pf ON ((t.fee_level_jsonb ->> 'fee_level_id'::text)::integer) = pf.id) WHEN p.category = 'COURSE'::product_category THEN ( SELECT jsonb_agg(jsonb_build_object('custom_label', CASE WHEN pf.is_custom_fee THEN pf.custom_fee_label ELSE NULL::jsonb END, 'label', pf.fee_level::text)) AS jsonb_agg FROM program_fee pf WHERE pf.id = pp.program_fee_level_id) ELSE NULL::jsonb END AS fee_level_names, ppse.tenant_id FROM program_participants_scheduled_emails ppse JOIN LATERAL unnest(ppse.participant_ids) participant_id(participant_id) ON true JOIN program_participant pp ON pp.id = participant_id.participant_id JOIN "user" u ON u.id = pp.user_id JOIN program p ON p.id = pp.program_id);--> statement-breakpoint
CREATE VIEW "public"."program_total_revenue_view" AS (SELECT p.id AS program_id, CASE WHEN (( SELECT o.include_canceled_participants_in_caf FROM organization o WHERE o.id = p.organization_id)) = true THEN COALESCE(p.revenue, 0::numeric) + COALESCE(p.cancelled_participant_revenue, 0::numeric) ELSE COALESCE(p.revenue, 0::numeric) END + CASE WHEN (( SELECT (o.include_offline_revenue_with_participant_revenue ->> 'offline_revenue_other'::text)::boolean AS bool FROM organization o WHERE o.id = p.organization_id)) = true AND (( SELECT op.include_revenue_details_other FROM org_paf op WHERE op.organization_id = p.organization_id AND op.category = 'COURSE'::program_category)) = true AND (( SELECT ot.is_tax_enabled FROM org_tax_setting ot WHERE ot.organization_id = p.organization_id)) = false THEN COALESCE(( SELECT (pp.offline_revenue ->> 'offline_revenue_other'::text)::numeric AS "numeric" FROM program_paf pp WHERE pp.program_id = p.id), 0::numeric) ELSE 0::numeric END + CASE WHEN (( SELECT (o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean AS bool FROM organization o WHERE o.id = p.organization_id)) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(( SELECT op.revenue_fields_list FROM org_paf op WHERE op.organization_id = p.organization_id AND op.category = 'COURSE'::program_category)) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE(( SELECT (pp.offline_revenue ->> 'offline_revenue'::text)::numeric AS "numeric" FROM program_paf pp WHERE pp.program_id = p.id), 0::numeric) ELSE 0::numeric END AS total_revenue, CASE WHEN (( SELECT (o.include_offline_revenue_with_participant_revenue ->> 'offline_revenue_other'::text)::boolean AS bool FROM organization o WHERE o.id = p.organization_id)) = true AND (( SELECT op.include_revenue_details_other FROM org_paf op WHERE op.organization_id = p.organization_id AND op.category = 'COURSE'::program_category)) = true AND (( SELECT ot.is_tax_enabled FROM org_tax_setting ot WHERE ot.organization_id = p.organization_id)) = false THEN COALESCE(( SELECT (pp.offline_revenue ->> 'offline_revenue_other'::text)::numeric AS "numeric" FROM program_paf pp WHERE pp.program_id = p.id), 0::numeric) ELSE 0::numeric END + CASE WHEN (( SELECT (o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean AS bool FROM organization o WHERE o.id = p.organization_id)) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(( SELECT op.revenue_fields_list FROM org_paf op WHERE op.organization_id = p.organization_id AND op.category = 'COURSE'::program_category)) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE(( SELECT (pp.offline_revenue ->> 'offline_revenue'::text)::numeric AS "numeric" FROM program_paf pp WHERE pp.program_id = p.id), 0::numeric) ELSE 0::numeric END AS offline_revenue FROM program p WHERE p.category = 'COURSE'::product_category AND p.is_deleted = false);--> statement-breakpoint
CREATE VIEW "public"."program_view" AS (SELECT p.id, p.created_at, p.country_id, p.organization_id, p.venue_id, p.details_page_url, p.registration_url, p.program_code, p.program_description, p.email_notes, p.program_notes, p.use_default_fee, p.is_early_bird_enabled, p.status, p.is_residential_program, p.accommodation_fee_payment_mode, p.state_id, p.city_id, p.center_id, p.subtitle, p.created_date, p.created_by_user_id, p.approved_by_user_id, p.approved_date, p.modified_date, p.last_modified_by_user_id, p.is_geo_restriction_applicable, p.registration_allowed_countries, p.bcc_registration_confirmation_email_ids, p.disable_bank_transfer_paylater, p.early_bird_cut_off_period, p.hour_format, p.end_date, p.start_date, p.is_language_translation_for_participants, p.is_registration_required, p.max_capacity, p.online_url, p.time_zone_id, p.visibility, p.program_accounting_status, p.program_accounting_rejection_feedback, p.program_accounting_modified_at, p.course_accounting_user_consent, p.attendance_cancelled_participant_count, p.attendance_completed_participant_count, p.attendance_dropout_participant_count, p.attendance_pending_participant_count, p.fee_level_breakup, p.gender_breakup, p.revenue, p.total_participant_count, p.event_type, p.max_tickets_per_customer, p.is_group_information_requried, p.organization_product_id, p.tenant_id, p.cancelled_participant_revenue, p.is_questions_for_roommate_snoring_enabled, p.is_questions_for_snore_enabled, p.expense_fee_payment_mode, p.expense_amount, p.org_product_fee_config_id, opfc.is_expense_fee_enabled, p.is_visitor_tax_collected, p.is_food_fee_collected, p.visitor_tax_total_amount, p.visitor_tax_day_count, p.visitor_tax_per_day, p.food_fee_total_amount, p.food_fee_day_count, p.food_fee_per_day, p.food_fee_tax, p.expense_fee_tax, p.expense_fee_sub_total, p.food_fee_sub_total, p.participant_count, p.is_registration_via_3rd_party, p.fee_component_summary, CASE WHEN o.include_canceled_participants_in_caf = true THEN COALESCE(p.revenue, 0::numeric) + COALESCE(p.cancelled_participant_revenue, 0::numeric) ELSE COALESCE(p.revenue, 0::numeric) END + CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'offline_revenue_other'::text)::boolean) = true AND op.include_revenue_details_other = true AND ot.is_tax_enabled = false THEN COALESCE((pp.offline_revenue ->> 'offline_revenue_other'::text)::numeric, 0::numeric) ELSE 0::numeric END + CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(op.revenue_fields_list) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE((pp.offline_revenue ->> 'offline_revenue'::text)::numeric, 0::numeric) ELSE 0::numeric END AS total_revenue, CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'offline_revenue_other'::text)::boolean) = true AND op.include_revenue_details_other = true AND ot.is_tax_enabled = false THEN COALESCE((pp.offline_revenue ->> 'offline_revenue_other'::text)::numeric, 0::numeric) ELSE 0::numeric END + CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(op.revenue_fields_list) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE((pp.offline_revenue ->> 'offline_revenue'::text)::numeric, 0::numeric) ELSE 0::numeric END AS offline_revenue, CASE WHEN p.subtitle IS NOT NULL THEN ( SELECT jsonb_object_agg(jsonb_each_text.key, (jsonb_each_text.value || ' '::text) || COALESCE(p.subtitle ->> jsonb_each_text.key, ''::text)) AS jsonb_object_agg FROM jsonb_each_text(opd.name) jsonb_each_text(key, value)) ELSE opd.name END AS org_product_name_and_subtitle, ARRAY( SELECT pa.user_id FROM program_admin pa WHERE pa.program_id = p.id AND pa.program_user_action = 'PROGRAM_ORGANIZER'::user_type) AS program_organizer_ids, ARRAY( SELECT pa.user_id FROM program_admin pa WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type ORDER BY pa.user_id) AS program_teacher_ids, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS teacher_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type) AS program_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS teacher_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher opt ON opt.user_id = u.id AND opt.organization_product_id = p.organization_product_id WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type AND opt.ttp_certification_type = 'CERTIFIED'::ttp_certification_types) AS certified_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS teacher_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher opt ON opt.user_id = u.id AND opt.organization_product_id = p.organization_product_id WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type AND opt.ttp_certification_type = 'CO_TEACH'::ttp_certification_types) AS co_teach_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS teacher_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher opt ON opt.user_id = u.id AND opt.organization_product_id = p.organization_product_id WHERE pa.program_id = p.id AND pa.program_user_action = 'ASSISTANT_TEACHER'::user_type AND opt.ttp_certification_type = 'ASSIST'::ttp_certification_types) AS assist_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS organizer_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = p.id AND pa.program_user_action = 'PROGRAM_ORGANIZER'::user_type) AS program_organizer_names, ( SELECT json_agg(json_build_object(pa.program_user_action, hx.har_id)) AS json_agg FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher ot_1 ON ot_1.user_id = u.id JOIN bx_har_org_product_teacher hx ON hx.bx_id = ot_1.id WHERE pa.program_id = p.id AND (pa.program_user_action = 'TEACHER'::user_type OR pa.program_user_action = 'ASSISTANT_TEACHER'::user_type)) AS hx_ids, ( SELECT d.discount_code FROM org_product_discount_code d WHERE d.organization_id = p.organization_id AND d.organization_product_id = p.organization_product_id AND (p.id = ANY (d.program_ids)) AND d.is_deleted = false LIMIT 1) AS discount_code, ( SELECT org_product_discount_code_config.privilege_type FROM org_product_discount_code_config WHERE org_product_discount_code_config.organization_id = p.organization_id AND org_product_discount_code_config.org_product_id = p.organization_product_id LIMIT 1) AS discount_code_privilege, ( SELECT jsonb_agg(jsonb_set(elem.elem, '{total_revenue}'::text[], CASE WHEN o.include_canceled_participants_in_caf THEN ((elem.elem ->> 'participant_revenue'::text)::numeric) + ((elem.elem ->> 'canceled_participant_revenue'::text)::numeric) ELSE (elem.elem ->> 'participant_revenue'::text)::numeric END::text::jsonb)) AS jsonb_agg FROM LATERAL unnest(p.participant_report_summary) elem(elem)) AS participant_report_summary, p.manage_type, p.registration_end_date FROM program p JOIN organization o ON p.organization_id = o.id JOIN org_product_fee_config opfc ON p.org_product_fee_config_id = opfc.id LEFT JOIN org_paf op ON o.id = op.organization_id AND op.category = 'COURSE'::program_category LEFT JOIN program_paf pp ON p.id = pp.program_id LEFT JOIN org_tax_setting ot ON o.id = ot.organization_id LEFT JOIN org_product opd ON p.organization_product_id = opd.id WHERE p.category = 'COURSE'::product_category AND p.is_deleted = false AND ((( SELECT get_accessible_course_ids() AS accessible_course_ids)) = 'null'::jsonb OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_course_ids())::bigint AS jsonb_array_elements_text))));--> statement-breakpoint
CREATE VIEW "public"."test_view" AS (SELECT pp.program_id, count(pp.*) AS count FROM program_participant pp, program p, program_fee pf WHERE p.id = pp.program_id AND p.category = 'COURSE'::product_category AND pp.program_fee_level_id = pf.id AND pf.fee_level = 'REGULAR'::program_fee_level AND pp.discount_code IS NULL AND pp.is_early_bird_used = false GROUP BY pp.program_id);--> statement-breakpoint
CREATE VIEW "public"."venue_view_with_name" AS (SELECT v.id, v.created_at, v.state_id, v.city_id, v.center_id, v.postal_code, v.address, v.name, v.latitude, v.longitude, v.created_by_user_id, s.name AS state_name, c.name AS city_name, c.source AS city_source, ce.name AS center_name, v.is_deleted FROM venue v LEFT JOIN state s ON v.state_id = s.id LEFT JOIN city c ON v.city_id = c.id LEFT JOIN center ce ON v.center_id = ce.id);--> statement-breakpoint
CREATE POLICY "Enable update for authenticated users only" ON "program" AS PERMISSIVE FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);--> statement-breakpoint
CREATE POLICY "Enable read access for anon users" ON "program" AS PERMISSIVE FOR SELECT TO "anon";--> statement-breakpoint
CREATE POLICY "Enable read access based on user role" ON "program" AS PERMISSIVE FOR SELECT TO "authenticated";--> statement-breakpoint
CREATE POLICY "Enable insert for authenticated users only" ON "program" AS PERMISSIVE FOR INSERT TO "authenticated";--> statement-breakpoint
CREATE POLICY "Enable read access for all users" ON "authenticated_domain" AS PERMISSIVE FOR SELECT TO public USING (true);--> statement-breakpoint
CREATE POLICY "auth_domain" ON "country" AS PERMISSIVE FOR ALL TO public USING (domain_check());--> statement-breakpoint
CREATE POLICY "Allow all selects" ON "program_participant" AS PERMISSIVE FOR SELECT TO public USING (true);--> statement-breakpoint
CREATE POLICY "Enable update for authenticated users only" ON "org_product_discount_code" AS PERMISSIVE FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);--> statement-breakpoint
CREATE POLICY "Enable read access for anon users" ON "org_product_discount_code" AS PERMISSIVE FOR SELECT TO "anon";--> statement-breakpoint
CREATE POLICY "Enable read access based on user role" ON "org_product_discount_code" AS PERMISSIVE FOR SELECT TO "authenticated";--> statement-breakpoint
CREATE POLICY "Enable insert for authenticated users only" ON "org_product_discount_code" AS PERMISSIVE FOR INSERT TO "authenticated";--> statement-breakpoint
CREATE POLICY "Enable updating for all users" ON "organization" AS PERMISSIVE FOR UPDATE TO "anon", "authenticated" USING (true);--> statement-breakpoint
CREATE POLICY "Enable read access for anon users" ON "organization" AS PERMISSIVE FOR SELECT TO "anon";--> statement-breakpoint
CREATE POLICY "Enable insertion for all users" ON "organization" AS PERMISSIVE FOR INSERT TO "anon", "authenticated";--> statement-breakpoint
CREATE POLICY "Enable deleting for all users" ON "organization" AS PERMISSIVE FOR DELETE TO "anon", "authenticated";--> statement-breakpoint
CREATE POLICY "Enable update for authenticated users only" ON "participant_reassignment_history" AS PERMISSIVE FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);--> statement-breakpoint
CREATE POLICY "Enable read access for anon users" ON "participant_reassignment_history" AS PERMISSIVE FOR SELECT TO "anon";--> statement-breakpoint
CREATE POLICY "Enable raed access based on user role" ON "participant_reassignment_history" AS PERMISSIVE FOR SELECT TO "authenticated";--> statement-breakpoint
CREATE POLICY "Enable insert for authenticated users only" ON "participant_reassignment_history" AS PERMISSIVE FOR INSERT TO "authenticated";--> statement-breakpoint
CREATE POLICY "Enable update for authenticated users only" ON "participant_refund_history" AS PERMISSIVE FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);--> statement-breakpoint
CREATE POLICY "Enable read access for anon users" ON "participant_refund_history" AS PERMISSIVE FOR SELECT TO "anon";--> statement-breakpoint
CREATE POLICY "Enable read access based on user role" ON "participant_refund_history" AS PERMISSIVE FOR SELECT TO "authenticated";--> statement-breakpoint
CREATE POLICY "Enable insert for authenticated users only" ON "participant_refund_history" AS PERMISSIVE FOR INSERT TO "authenticated";
*/