// @ts-nocheck
import {
  pgTable,
  index,
  foreignKey,
  unique,
  pgPolicy,
  bigint,
  timestamp,
  boolean,
  text,
  jsonb,
  numeric,
  doublePrecision,
  smallint,
  uuid,
  integer,
  geometry,
  varchar,
  type AnyPgColumn,
  json,
  char,
  pgView,
  pgSequence,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const childHealthConditions = pgEnum('child_health_conditions', [
  'NONE',
  'ADHD',
  'ANXIETY',
  'ASTHMA',
  'AUTISM',
  'DEPRESSION',
  'DIABETES',
  'EPILEPSY',
  'PHYSICAL_DISABILITY',
]);
export const cxModeFilter = pgEnum('cx_mode_filter', [
  'CX_ONLINE',
  'CX_OFFLINE',
]);
export const cxStartDate = pgEnum('cx_start_date', [
  'TODAY_ONWARDS',
  'THIS_MONTH',
  'NEXT_MONTH',
  'STARTING_FROM',
]);
export const cxTimeFilter = pgEnum('cx_time_filter', [
  'MORNING',
  'AFTERNOON',
  'EVENING',
]);
export const dataMigrationSourceType = pgEnum('data_migration_source_type', [
  'BX',
  'HARMONY',
]);
export const discountCodeType = pgEnum('discount_code_type', [
  'SYSTEM_GENERATED_CODE',
  'CUSTOM_CODE',
]);
export const discountStatus = pgEnum('discount_status', [
  'ACTIVE',
  'INACTIVE',
  'EXPIRED',
  'PENDING_REVIEW',
  'REJECTED',
]);
export const discountType = pgEnum('discount_type', ['AMOUNT', 'PERCENTAGE']);
export const emailConfigTypes = pgEnum('email_config_types', [
  'PAF',
  'REFUND',
  'TRANSFER_PARTICIPANT',
  'DISCOUNT_CODE',
]);
export const emailToParticipantsStatus = pgEnum(
  'email_to_participants_status',
  ['CANCELLED', 'COMPLETED', 'DRAFT', 'SCHEDULED'],
);
export const emailTypeEnum = pgEnum('email_type_enum', [
  'CREATE_ACCOUNT_NOTIFICATION',
  'COUNTRY_ACCESS_NOTIFICATION',
]);
export const expensePayerType = pgEnum('expense_payer_type', [
  'USERS',
  'ORGANIZATION',
  'OTHER',
]);
export const healthDeclarationStatus = pgEnum('health_declaration_status', [
  'COMPLETED',
  'PENDING',
]);
export const hourFormat = pgEnum('hour_format', ['HOURS_12', 'HOURS_24']);
export const organizationStatus = pgEnum('organization_status', [
  'ACTIVE',
  'INACTIVE',
]);
export const organizationTaxType = pgEnum('organization_tax_type', [
  'COMBINED',
  'SEPARATE',
]);
export const pafRevenueCategory = pgEnum('paf_revenue_category', [
  'OFFLINE',
  'OTHER',
]);
export const pafRuleCategory = pgEnum('paf_rule_category', [
  'TEACHER',
  'GENERAL',
]);
export const pafRuleType = pgEnum('paf_rule_type', [
  'REVENUE_PERCENT',
  'EXPENSE_ACCOMM_FEE',
  'ORG_EXPENSE_ACCOMM_FEE',
]);
export const participantAttendanceStatus = pgEnum(
  'participant_attendance_status',
  ['PENDING', 'DROPOUT', 'COMPLETED', 'CANCELED'],
);
export const participantDepositType = pgEnum('participant_deposit_type', [
  'DEPOSIT',
  'FULL_AMOUNT',
]);
export const participantErrorMessage = pgEnum('participant_error_message', [
  'ALREADY_REGISTERED',
  'EARLIER_PAYMENT_FAILED',
]);
export const participantPaymentStatus = pgEnum('participant_payment_status', [
  'PENDING',
  'CONFIRMED',
  'FAILED',
  'NOT_RECEIVED',
  'PROCESSING',
]);
export const participantPaymentType = pgEnum('participant_payment_type', [
  'SALE',
  'REFUND',
  'PARTIAL_REFUND',
]);
export const participantsScheduledEmailType = pgEnum(
  'participants_scheduled_email_type',
  ['REMINDER', 'PROMOTIONAL'],
);
export const paymentMethodCode = pgEnum('payment_method_code', [
  'ONLINE',
  'OFFLINE',
  'GENERIC',
]);
export const paymentMode = pgEnum('payment_mode', ['ONLINE', 'OFFLINE']);
export const photoVideoAuthorizationAgreementStatus = pgEnum(
  'photo_video_authorization_agreement_status',
  ['AGREE', 'DISAGREE'],
);
export const privilegeType = pgEnum('privilege_type', [
  'CREATE',
  'REQUEST',
  'NONE',
]);
export const productCategory = pgEnum('product_category', ['COURSE', 'EVENT']);
export const productFeePriceModel = pgEnum('product_fee_price_model', [
  'FEE_LEVEL',
  'COUNTRY_GROUP',
]);
export const productStatus = pgEnum('product_status', [
  'ACTIVE',
  'PENDING',
  'CANCELED',
  'IN_REVIEW',
  'IN_ACTIVE',
]);
export const programAccountingStatus = pgEnum('program_accounting_status', [
  'NOT_SUBMITTED',
  'REJECTED',
  'PENDING_REVIEW',
  'CLOSED',
]);
export const programAgreementStatus = pgEnum('program_agreement_status', [
  'COMPLETED',
  'PENDING',
]);
export const programAnnouncementPrivilege = pgEnum(
  'program_announcement_privilege',
  ['ORGANIZERS_TEACHERS', 'NATIONAL_ONLY', 'NONE'],
);
export const programCategory = pgEnum('program_category', [
  'COURSE',
  'FOLLOWUP',
  'WORKSHOP',
  'CAMPAIGN',
  'EVENT',
]);
export const programCertificationLevel = pgEnum('program_certification_level', [
  'CERTIFIED',
  'ASSIST',
  'CO_TEACH',
  'SUSPENDED',
]);
export const programFeeLevel = pgEnum('program_fee_level', [
  'REGULAR',
  'STUDENT',
  'REPEATER',
  'SENIOR_CITIZEN',
]);
export const programFilterLevel = pgEnum('program_filter_level', [
  'STATE',
  'CITY',
  'VENUE',
]);
export const programLanguageType = pgEnum('program_language_type', [
  'TEACH',
  'TRANSLATE',
]);
export const programLevel = pgEnum('program_level', [
  'ENTRY_LEVEL',
  'GRADUATE',
  'FOLLOWUP',
]);
export const programManageType = pgEnum('program_manage_type', [
  'I_AM_TEACHING',
  'I_AM_CO_TEACHING',
  'I_AM_ORGANIZING',
]);
export const programQueueType = pgEnum('program_queue_type', [
  'STATUS_CHANGE',
  'DATA_SYNC',
  'CX_DETAILS_PAGE_DOWN',
  'REGISTRATION_CLOSED',
]);
export const programRepeatEndType = pgEnum('program_repeat_end_type', [
  'ENDS_ON',
  'ENDS_AFTER',
  'NEVER_END',
]);
export const programRepeatOnDays = pgEnum('program_repeat_on_days', [
  'SUN',
  'MON',
  'TUE',
  'WED',
  'THU',
  'FRI',
  'SAT',
]);
export const programRepeatOnWeeks = pgEnum('program_repeat_on_weeks', [
  'FIRST',
  'SECOND',
  'THIRD',
  'FOURTH',
  'FIFTH',
]);
export const programRepeatType = pgEnum('program_repeat_type', [
  'NEVER_REPEAT',
  'DAILY',
  'WEEKLY',
  'MONTHLY',
  'CUSTOM',
]);
export const programScheduleType = pgEnum('program_schedule_type', [
  'MORNING',
  'AFTERNOON',
  'EVENING',
]);
export const programStatus = pgEnum('program_status', [
  'FULL',
  'ACTIVE',
  'CANCELED',
  'COMPLETED',
  'DECLINED',
  'PENDING_REVIEW',
]);
export const programVisibility = pgEnum('program_visibility', [
  'PUBLIC',
  'PRIVATE',
]);
export const programWeeklyRepeatType = pgEnum('program_weekly_repeat_type', [
  '1_WEEK',
  '2_WEEKS',
  '3_WEEKS',
  '4_WEEKS',
]);
export const queueStatus = pgEnum('queue_status', [
  'QUEUED',
  'DEQUEUED',
  'COMPLETED',
]);
export const receipentFilterType = pgEnum('receipent_filter_type', [
  'ALL_PARTICIPANTS',
  'ALL_PARTICIPANTS_REGISTERED_AFTER_DATE',
  'OFFLINE_PAYMENT_NOT_RECEIVED',
  'OFFLINE_PAYMENT_PENDING',
  'SPECIFIC_PARTICIPANTS',
  'PARTICIPANTS_MEETING_SPECIFIC_CRITERIA',
]);
export const refundStatus = pgEnum('refund_status', [
  'PENDING',
  'APPROVED',
  'REJECTED',
]);
export const registartionType = pgEnum('registartion_type', [
  'SINGLE',
  'TICKET',
  'GROUP',
]);
export const rootProductLevel = pgEnum('root_product_level', [
  'ENTRY_LEVEL',
  'GRADUATE',
  'FOLLOWUP',
]);
export const sendType = pgEnum('send_type', [
  'SEND_ON',
  'SEND_NOW',
  'SEND_BEFORE',
]);
export const sourceType = pgEnum('source_type', ['OPEN', 'BX', 'RX']);
export const syncSettingStatus = pgEnum('sync_setting_status', [
  'SUCCESS',
  'PENDING',
  'FAILED',
  'STARTED',
]);
export const tenantCategories = pgEnum('tenant_categories', [
  'COUNTRY',
  'REGION',
  'GROUP_OF_COUNTRIES',
  'WORLD',
]);
export const termsStatus = pgEnum('terms_status', ['PENDING', 'COMPLETED']);
export const transactionPurpose = pgEnum('transaction_purpose', [
  'REGISTRATION_SALE',
  'DEPOSIT',
  'DEPOSIT_REMAINING_AMOUNT',
  'OFFLINE_SALE',
  'ADDITIONAL_SALE',
  'ADDITIONAL_SALE_FOR_TRANSFER',
]);
export const transferStatus = pgEnum('transfer_status', [
  'PENDING',
  'APPROVED',
  'REJECTED',
]);
export const ttpCertificationTypes = pgEnum('ttp_certification_types', [
  'CERTIFIED',
  'CO_TEACH',
  'ASSIST',
  'SUSPENDED',
]);
export const userType = pgEnum('user_type', [
  'TEACHER',
  'ASSISTANT_TEACHER',
  'PROGRAM_ORGANIZER',
]);

export const eventInvoiceNumberSequence = pgSequence(
  'event_invoice_number_sequence',
  {
    startWith: '1',
    increment: '1',
    minValue: '1',
    maxValue: '9223372036854775807',
    cache: '1',
    cycle: false,
  },
);
export const eventRefundInvoiceNumberSequence = pgSequence(
  'event_refund_invoice_number_sequence',
  {
    startWith: '1',
    increment: '1',
    minValue: '1',
    maxValue: '9223372036854775807',
    cache: '1',
    cycle: false,
  },
);
export const invoiceNumberSequence = pgSequence('invoice_number_sequence', {
  startWith: '1',
  increment: '1',
  minValue: '1',
  maxValue: '9223372036854775807',
  cache: '1',
  cycle: false,
});
export const refundInvoiceNumberSequence = pgSequence(
  'refund_invoice_number_sequence',
  {
    startWith: '1',
    increment: '1',
    minValue: '1',
    maxValue: '9223372036854775807',
    cache: '1',
    cycle: false,
  },
);

export const program = pgTable(
  'program',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    category: productCategory(),
    isRegistrationVia3RdParty: boolean('is_registration_via_3rd_party'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationProductId: bigint('organization_product_id', {
      mode: 'number',
    }),
    detailsPageUrl: text('details_page_url'),
    registrationUrl: text('registration_url'),
    programCode: text('program_code'),
    programDescription: jsonb('program_description'),
    emailNotes: jsonb('email_notes'),
    programNotes: jsonb('program_notes'),
    useDefaultFee: boolean('use_default_fee'),
    isEarlyBirdEnabled: boolean('is_early_bird_enabled'),
    status: programStatus(),
    isResidentialProgram: boolean('is_residential_program'),
    accommodationFeePaymentMode: paymentMode(
      'accommodation_fee_payment_mode',
    ).default('ONLINE'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    venueId: bigint('venue_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateId: bigint('state_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    cityId: bigint('city_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    centerId: bigint('center_id', { mode: 'number' }),
    subtitle: jsonb(),
    createdDate: timestamp('created_date', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
    approvedDate: timestamp('approved_date', {
      withTimezone: true,
      mode: 'string',
    }),
    modifiedDate: timestamp('modified_date', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    lastModifiedByUserId: bigint('last_modified_by_user_id', {
      mode: 'number',
    }),
    isGeoRestrictionApplicable: boolean('is_geo_restriction_applicable'),
    bccRegistrationConfirmationEmailIds: text(
      'bcc_registration_confirmation_email_ids',
    ),
    disableBankTransferPaylater: boolean('disable_bank_transfer_paylater'),
    earlyBirdCutOffPeriod: numeric('early_bird_cut_off_period'),
    hourFormat: hourFormat('hour_format'),
    endDate: timestamp('end_date', { withTimezone: true, mode: 'string' }),
    startDate: timestamp('start_date', { withTimezone: true, mode: 'string' }),
    isLanguageTranslationForParticipants: boolean(
      'is_language_translation_for_participants',
    ),
    isRegistrationRequired: boolean('is_registration_required'),
    maxCapacity: numeric('max_capacity'),
    onlineUrl: text('online_url'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    timeZoneId: bigint('time_zone_id', { mode: 'number' }),
    visibility: programVisibility(),
    programAccountingStatus: programAccountingStatus(
      'program_accounting_status',
    ),
    programAccountingRejectionFeedback: text(
      'program_accounting_rejection_feedback',
    ),
    programAccountingModifiedAt: timestamp('program_accounting_modified_at', {
      withTimezone: true,
      mode: 'string',
    }),
    courseAccountingUserConsent: boolean('course_accounting_user_consent'),
    attendanceCancelledParticipantCount: numeric(
      'attendance_cancelled_participant_count',
    ).default('0'),
    attendanceCompletedParticipantCount: numeric(
      'attendance_completed_participant_count',
    ).default('0'),
    attendanceDropoutParticipantCount: numeric(
      'attendance_dropout_participant_count',
    ).default('0'),
    attendancePendingParticipantCount: numeric(
      'attendance_pending_participant_count',
    ).default('0'),
    feeLevelBreakup: jsonb('fee_level_breakup'),
    genderBreakup: jsonb('gender_breakup'),
    participantCount: numeric('participant_count').default('0'),
    revenue: numeric().default('0'),
    totalParticipantCount: numeric('total_participant_count').default('0'),
    eventType: text('event_type'),
    maxTicketsPerCustomer: numeric('max_tickets_per_customer'),
    isGroupInformationRequried: boolean('is_group_information_requried'),
    isFacilitatorNameDisplayed: boolean('is_facilitator_name_displayed'),
    facilitatorName: text('facilitator_name'),
    repeatMonthlyDayOption: text('repeat_monthly_day_option'),
    manageType: programManageType('manage_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    onlineRedirectUrl: text('online_redirect_url'),
    programUniqueCode: text('program_unique_code'),
    isEarlyBirdCutOffPeriodEditable: boolean(
      'is_early_bird_cut_off_period_editable',
    ),
    cancelledParticipantRevenue: numeric(
      'cancelled_participant_revenue',
    ).default('0'),
    isEarlyBirdFeeEnabled: boolean('is_early_bird_fee_enabled').default(false),
    registrationAllowedCountries: text(
      'registration_allowed_countries',
    ).array(),
    programRejectionFeedback: text('program_rejection_feedback'),
    countrySummary: jsonb('country_summary'),
    feeComponentSummary: jsonb('fee_component_summary'),
    paymentMethodSummary: jsonb('payment_method_summary'),
    revenueSummary: jsonb('revenue_summary'),
    transactionStatusSummary: jsonb('transaction_status_summary'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    orgProductFeeConfigId: bigint('org_product_fee_config_id', {
      mode: 'number',
    }),
    cancelledParticipantCountrySummary: jsonb(
      'cancelled_participant_country_summary',
    ),
    cancelledParticipantFeeComponentSummary: jsonb(
      'cancelled_participant_fee_component_summary',
    ),
    cancelledParticipantPaymentMethodSummary: jsonb(
      'cancelled_participant_payment_method_summary',
    ),
    cancelledParticipantRevenueSummary: jsonb(
      'cancelled_participant_revenue_summary',
    ),
    expenseAmount: numeric('expense_amount'),
    expenseFeePaymentMode: paymentMode('expense_fee_payment_mode').default(
      'ONLINE',
    ),
    isQuestionsForRoommateSnoringEnabled: boolean(
      'is_questions_for_roommate_snoring_enabled',
    ).default(false),
    isQuestionsForSnoreEnabled: boolean(
      'is_questions_for_snore_enabled',
    ).default(false),
    oldStatus: programStatus('old_status'),
    foodFeeDayCount: numeric('food_fee_day_count'),
    foodFeePerDay: numeric('food_fee_per_day'),
    foodFeeTotalAmount: numeric('food_fee_total_amount'),
    isFoodFeeCollected: boolean('is_food_fee_collected')
      .default(false)
      .notNull(),
    isVisitorTaxCollected: boolean('is_visitor_tax_collected')
      .default(false)
      .notNull(),
    visitorTaxDayCount: numeric('visitor_tax_day_count'),
    visitorTaxPerDay: numeric('visitor_tax_per_day'),
    visitorTaxTotalAmount: numeric('visitor_tax_total_amount'),
    expenseFeeSubTotal: doublePrecision('expense_fee_sub_total'),
    expenseFeeTax: doublePrecision('expense_fee_tax'),
    foodFeeSubTotal: doublePrecision('food_fee_sub_total'),
    foodFeeTax: doublePrecision('food_fee_tax'),
    cancelledParticipantCount: numeric('cancelled_participant_count').default(
      '0',
    ),
    participantReportSummary: jsonb('participant_report_summary').array(),
    eventName: jsonb('event_name'),
    feeLevelLabel: jsonb('fee_level_label'),
    isAllParticipantsInfoRequired: boolean('is_all_participants_info_required'),
    isCustomEventName: boolean('is_custom_event_name').default(false),
    isOnline: boolean('is_online').default(false),
    isPaidProgram: boolean('is_paid_program'),
    isSameDayOfAllMonths: boolean('is_same_day_of_all_months'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    occuranceCount: bigint('occurance_count', { mode: 'number' }),
    facilitatorLabel: jsonb('facilitator_label'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    parentId: bigint('parent_id', { mode: 'number' }),
    repeatEndType: programRepeatEndType('repeat_end_type'),
    repeatOnDays: programRepeatOnDays('repeat_on_days').array(),
    repeatType: programRepeatType('repeat_type'),
    weeklyRepeatType: programWeeklyRepeatType('weekly_repeat_type'),
    minActiveOrFullInstancesIfExists: smallint(
      'min_active_or_full_instances_if_exists',
    ),
    registrationType: registartionType('registration_type'),
    repeatOnWeeks: programRepeatOnWeeks('repeat_on_weeks').array(),
    rrule: text(),
    repeatEndDate: timestamp('repeat_end_date', {
      withTimezone: true,
      mode: 'string',
    }),
    participantAccommodationTypeBreakUp: jsonb(
      'participant_accommodation_type_break_up',
    ).array(),
    participantFeeLevelBreakUp: jsonb('participant_fee_level_break_up').array(),
    isPafExpenseDisabled: boolean('is_paf_expense_disabled').default(false),
    isDeleted: boolean('is_deleted').default(false),
    messageQueueId: text('message_queue_id').array(),
    originalOccurrenceDate: timestamp('original_occurrence_date', {
      withTimezone: true,
      mode: 'string',
    }),
    registrationEndDate: timestamp('registration_end_date', {
      withTimezone: true,
      mode: 'string',
    }),
    registrationCutOffDays: smallint('registration_cut_off_days'),
  },
  (table) => [
    index('idx_event_parent_id_is_oline')
      .using(
        'btree',
        table.parentId.asc().nullsLast().op('int8_ops'),
        table.isOnline.asc().nullsLast().op('bool_ops'),
      )
      .where(sql`(category = 'EVENT'::product_category)`),
    index('idx_program_city_id').using(
      'btree',
      table.cityId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_program_course_multi_index')
      .using(
        'btree',
        table.tenantId.asc().nullsLast().op('enum_ops'),
        table.organizationId.asc().nullsLast().op('int8_ops'),
        table.status.asc().nullsLast().op('int8_ops'),
      )
      .where(sql`(category = 'COURSE'::product_category)`),
    index('idx_program_created_by_user_id').using(
      'btree',
      table.createdByUserId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_program_event_multi_index')
      .using(
        'btree',
        table.tenantId.asc().nullsLast().op('enum_ops'),
        table.organizationId.asc().nullsLast().op('int8_ops'),
        table.repeatType.asc().nullsLast().op('enum_ops'),
        table.parentId.asc().nullsLast().op('int8_ops'),
        table.status.asc().nullsLast().op('int8_ops'),
      )
      .where(sql`(category = 'EVENT'::product_category)`),
    index('idx_program_event_name')
      .using('gin', table.eventName.asc().nullsLast().op('jsonb_ops'))
      .where(sql`(category = 'EVENT'::product_category)`),
    index('idx_program_facilitator_name')
      .using('gin', table.facilitatorName.asc().nullsLast().op('gin_trgm_ops'))
      .where(sql`(category = 'EVENT'::product_category)`),
    index('idx_program_is_resedential').using(
      'btree',
      table.isResidentialProgram.asc().nullsLast().op('bool_ops'),
    ),
    index('idx_program_org_product_fee_config_id').using(
      'btree',
      table.orgProductFeeConfigId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_program_organization_id').using(
      'btree',
      table.organizationId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_program_organization_product_id')
      .using(
        'btree',
        table.organizationProductId.asc().nullsLast().op('int8_ops'),
      )
      .where(sql`(category = 'COURSE'::product_category)`),
    index('idx_program_program_accounting_status').using(
      'btree',
      table.programAccountingStatus.asc().nullsLast().op('enum_ops'),
    ),
    index('idx_program_program_code').using(
      'gin',
      table.programCode.asc().nullsLast().op('gin_trgm_ops'),
    ),
    index('idx_program_start_date').using(
      'btree',
      table.startDate.asc().nullsLast().op('timestamptz_ops'),
    ),
    index('idx_program_state_center').using(
      'btree',
      table.stateId.asc().nullsLast().op('int8_ops'),
      table.centerId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_program_state_city_center').using(
      'btree',
      table.stateId.asc().nullsLast().op('int8_ops'),
      table.cityId.asc().nullsLast().op('int8_ops'),
      table.centerId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.centerId],
      foreignColumns: [center.id],
      name: 'program_center_id_fkey',
    }),
    foreignKey({
      columns: [table.cityId],
      foreignColumns: [city.id],
      name: 'program_city_id_fkey',
    }),
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'program_country_id_fkey',
    }),
    foreignKey({
      columns: [table.lastModifiedByUserId],
      foreignColumns: [user.id],
      name: 'program_last_modified_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.orgProductFeeConfigId],
      foreignColumns: [orgProductFeeConfig.id],
      name: 'program_org_product_fee_config_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'program_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationProductId],
      foreignColumns: [orgProduct.id],
      name: 'program_organization_product_id_fkey',
    }),
    foreignKey({
      columns: [table.parentId],
      foreignColumns: [table.id],
      name: 'program_parent_id_fkey',
    }),
    foreignKey({
      columns: [table.stateId],
      foreignColumns: [state.id],
      name: 'program_state_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.venueId],
      foreignColumns: [venue.id],
      name: 'program_venue_id_fkey',
    }),
    foreignKey({
      columns: [table.approvedByUserId],
      foreignColumns: [user.id],
      name: 'public_program_approved_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.createdByUserId],
      foreignColumns: [user.id],
      name: 'public_program_created_by_user_id_fkey',
    }),
    unique('program_program_unique_code_key').on(table.programUniqueCode),
    pgPolicy('Enable update for authenticated users only', {
      as: 'permissive',
      for: 'update',
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
    pgPolicy('Enable read access for anon users', {
      as: 'permissive',
      for: 'select',
      to: ['anon'],
    }),
    pgPolicy('Enable read access based on user role', {
      as: 'permissive',
      for: 'select',
      to: ['authenticated'],
    }),
    pgPolicy('Enable insert for authenticated users only', {
      as: 'permissive',
      for: 'insert',
      to: ['authenticated'],
    }),
  ],
);

export const user = pgTable(
  'user',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'user_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    code: text(),
    authRefId: uuid('auth_ref_id'),
    // TODO: failed to parse database type 'citext'
    email: text('email').notNull(),
    userName: text('user_name'),
    firstName: text('first_name'),
    lastName: text('last_name'),
    gender: text(),
    mobileCountryCode: text('mobile_country_code'),
    mobile: text(),
    identificationNumber: text('identification_number'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    cityId: bigint('city_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateId: bigint('state_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
    postalCode: text('postal_code'),
    dateOfBirth: timestamp('date_of_birth', {
      withTimezone: true,
      mode: 'string',
    }),
    identificationType: text('identification_type'),
    preferredToReceiveNotifications: boolean(
      'preferred_to_receive_notifications',
    ),
    workPhone: text('work_phone'),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    occupation: text(),
    address: text(),
    // TODO: failed to parse database type 'citext'
    fullName: text('full_name'),
    profilePhotoLastUpdatedAt: text('profile_photo_last_updated_at'),
    modifiedAt: timestamp('modified_at', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    parentUserIds: bigint('parent_user_ids', { mode: 'number' })
      .array()
      .default([]),
  },
  (table) => [
    foreignKey({
      columns: [table.cityId],
      foreignColumns: [city.id],
      name: 'user_city_id_fkey',
    }),
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'user_country_id_fkey',
    }),
    foreignKey({
      columns: [table.stateId],
      foreignColumns: [state.id],
      name: 'user_state_id_fkey',
    }),
    unique('user_code_key').on(table.code),
    unique('user_auth_ref_id_key').on(table.authRefId),
    unique('user_email_key').on(table.email),
    unique('user_user_name_key').on(table.userName),
  ],
);

export const accommodationType = pgTable(
  'accommodation_type',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'accommodation_type_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: jsonb(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'accommodation_type_tenant_id_fkey',
    }),
  ],
);

export const authenticatedDomain = pgTable(
  'authenticated_domain',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'authenticated_domain_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    domainUrl: text('domain_url').notNull(),
    isActive: boolean('is_active').notNull(),
    updatedAt: timestamp('updated_at', {
      withTimezone: true,
      mode: 'string',
    }).defaultNow(),
  },
  (table) => [
    pgPolicy('Enable read access for all users', {
      as: 'permissive',
      for: 'select',
      to: ['public'],
      using: sql`true`,
    }),
  ],
);

export const bxHarAccommodationType = pgTable(
  'bx_har_accommodation_type',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_accommodation_type_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [accommodationType.id],
      name: 'bx_har_accommodation_type_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_accommodation_type_tenant_id_fkey',
    }),
    unique('bx_har_accommodation_type_har_id_tenant_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarCenter = pgTable(
  'bx_har_center',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_center_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [center.id],
      name: 'bx_har_center_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_center_tenant_id_fkey',
    }),
    unique('bx_har_center_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarCity = pgTable(
  'bx_har_city',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_city_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [city.id],
      name: 'bx_har_city_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_city_tenant_id_fkey',
    }),
    unique('bx_har_city_tenant_id_har_id_key').on(table.harId, table.tenantId),
  ],
);

export const bxHarCountry = pgTable(
  'bx_har_country',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_country_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [country.id],
      name: 'bx_har_country_bx_id_fkey',
    }),
  ],
);

export const bxHarCountryConfig = pgTable(
  'bx_har_country_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_country_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [countryConfig.id],
      name: 'bx_har_country_config_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_country_config_tenant_id_fkey',
    }),
  ],
);

export const bxHarFeeLevelQuestion = pgTable(
  'bx_har_fee_level_question',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_fee_level_question_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [feeLevelQuestion.id],
      name: 'bx_har_fee_level_question_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_fee_level_question_tenant_id_fkey',
    }),
    unique('bx_har_fee_level_question_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarHealthType = pgTable(
  'bx_har_health_type',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_health_type_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [healthType.id],
      name: 'bx_har_health_type_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_health_type_tenant_id_fkey',
    }),
    unique('bx_har_health_type_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarLanguage = pgTable(
  'bx_har_language',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_language_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [language.id],
      name: 'bx_har_language_bx_id_fkey',
    }),
    unique('bx_har_language_har_id_key').on(table.harId),
  ],
);

export const bxHarOrgLanguage = pgTable(
  'bx_har_org_language',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_language_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgLanguage.id],
      name: 'bx_har_org_language_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'bx_har_org_language_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_language_tenant_id_fkey',
    }),
    unique('bx_har_org_language_tenant_id_har_id_org_id_key').on(
      table.harId,
      table.tenantId,
      table.organizationId,
    ),
  ],
);

export const bxHarOrgPaf = pgTable(
  'bx_har_org_paf',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_paf_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgPaf.id],
      name: 'bx_har_org_paf_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_paf_tenant_id_fkey',
    }),
    unique('bx_har_org_paf_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarOrgPafExpenseCategory = pgTable(
  'bx_har_org_paf_expense_category',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_paf_expense_category_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgPafExpenseCategory.id],
      name: 'bx_har_org_paf_expense_category_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_paf_expense_category_tenant_id_fkey',
    }),
    unique('bx_har_org_paf_expense_category_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarOrgPafExpenseRule = pgTable(
  'bx_har_org_paf_expense_rule',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_paf_expense_rule_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgPafExpenseRule.id],
      name: 'bx_har_org_paf_expense_rule_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_paf_expense_rule_tenant_id_fkey',
    }),
    unique('bx_har_org_paf_expense_rule_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarOrgPafSubmissionEmailConfig = pgTable(
  'bx_har_org_paf_submission_email_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_paf_submission_email_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationPafId: bigint('organization_paf_id', { mode: 'number' }),
    role: text(),
    configType: emailConfigTypes('config_type'),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgPafSubmissionEmailConfig.id],
      name: 'bx_har_org_paf_submission_email_config_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationPafId],
      foreignColumns: [orgPaf.id],
      name: 'bx_har_org_paf_submission_email_config_organization_paf_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_paf_submission_email_config_tenant_id_fkey',
    }),
    unique(
      'bx_har_org_paf_submission_email_config_tenant_id_har_id_role_or',
    ).on(
      table.harId,
      table.tenantId,
      table.organizationPafId,
      table.role,
      table.configType,
    ),
  ],
);

export const bxHarOrgProduct = pgTable(
  'bx_har_org_product',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_product_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    harCourseTypeIds: numeric('har_course_type_ids').array().notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgProduct.id],
      name: 'bx_har_org_product_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_product_tenant_id_fkey',
    }),
    unique('bx_har_org_product_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarOrgProductDiscountCodeConfig = pgTable(
  'bx_har_org_product_discount_code_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_product_discount_code_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }),
    harId: text('har_id'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgProductDiscountCodeConfig.id],
      name: 'bx_har_org_product_discount_code_config_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_product_discount_code_config_tenant_id_fkey',
    }),
  ],
);

export const bxHarOrgProductFeeConfig = pgTable(
  'bx_har_org_product_fee_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_product_fee_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgProductFeeConfig.id],
      name: 'bx_har_org_product_fee_config_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_product_fee_config_tenant_id_fkey',
    }),
    unique('bx_har_org_product_fee_config_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarOrgProductFeeLevelConfig = pgTable(
  'bx_har_org_product_fee_level_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_product_fee_level_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgProductFeeLevelConfig.id],
      name: 'bx_har_org_product_fee_level_config_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_product_fee_level_config_tenant_id_fkey',
    }),
    unique('bx_har_org_product_fee_level_config_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarOrgProductTeacher = pgTable(
  'bx_har_org_product_teacher',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_product_teacher_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgProductTeacher.id],
      name: 'bx_har_org_product_teacher_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_product_teacher_tenant_id_fkey',
    }),
    unique('bx_har_org_product_teacher_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarOrgTaxSetting = pgTable(
  'bx_har_org_tax_setting',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_org_tax_setting_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [orgTaxSetting.id],
      name: 'bx_har_org_tax_setting_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_org_tax_setting_tenant_id_fkey',
    }),
    unique('bx_har_org_tax_setting_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarOrganization = pgTable(
  'bx_har_organization',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_organization_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [organization.id],
      name: 'bx_har_organization_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_organization_tenant_id_fkey',
    }),
    unique('bx_har_organization_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarPaymentMethod = pgTable(
  'bx_har_payment_method',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_payment_method_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }),
    harId: text('har_id'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    mode: paymentMethodCode(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [paymentMethod.id],
      name: 'bx_har_payment_method_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'bx_har_payment_method_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_payment_method_tenant_id_fkey',
    }),
    unique('bx_har_payment_method_tenant_id_har_id_organization_id_key').on(
      table.harId,
      table.tenantId,
      table.organizationId,
    ),
  ],
);

export const bxHarProduct = pgTable(
  'bx_har_product',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_product_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [product.id],
      name: 'bx_har_product_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_product_tenant_id_fkey',
    }),
    unique('bx_har_product_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarRole = pgTable(
  'bx_har_role',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_role_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [role.id],
      name: 'bx_har_role_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_role_tenant_id_fkey',
    }),
    unique('bx_har_role_tenant_id_har_id_key').on(table.harId, table.tenantId),
  ],
);

export const bxHarRootProduct = pgTable(
  'bx_har_root_product',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_root_product_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [rootProduct.id],
      name: 'bx_har_root_product_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_root_product_tenant_id_fkey',
    }),
    unique('bx_har_root_product_har_id_key').on(table.harId),
  ],
);

export const bxHarRootProductTeacher = pgTable(
  'bx_har_root_product_teacher',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_root_product_teacher_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [rootProductTeacher.id],
      name: 'bx_har_root_product_teacher_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_root_product_teacher_tenant_id_fkey',
    }),
    unique('bx_har_root_product_teacher_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarState = pgTable(
  'bx_har_state',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_state_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [state.id],
      name: 'bx_har_state_bx_id_fkey',
    }),
  ],
);

export const bxHarTenantVatConditionOption = pgTable(
  'bx_har_tenant_vat_condition_option',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_tenant_vat_condition_option_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [tenantVatConditionOption.id],
      name: 'bx_har_tenant_vat_condition_option_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_tenant_vat_condition_option_tenant_id_fkey',
    }),
    unique('bx_har_tenant_vat_condition_option_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarTenantVatRateOption = pgTable(
  'bx_har_tenant_vat_rate_option',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_tenant_vat_rate_option_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [tenantVatRateOption.id],
      name: 'bx_har_tenant_vat_rate_option_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_tenant_vat_rate_option_tenant_id_fkey',
    }),
    unique('bx_har_tenant_vat_rate_option_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxHarUser = pgTable(
  'bx_har_user',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_user_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    drupalId: text('drupal_id').notNull(),
    harContactId: text('har_contact_id').notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [user.id],
      name: 'bx_har_user_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_user_tenant_id_fkey',
    }),
    unique('bx_har_user_tenant_id_har_id_key').on(
      table.tenantId,
      table.drupalId,
    ),
  ],
);

export const bxHarUserRole = pgTable(
  'bx_har_user_role',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_user_role_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    harRoleId: text('har_role_id'),
    harUserId: text('har_user_id'),
    organizationId: integer('organization_id'),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [userRole.id],
      name: 'bx_har_user_role_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_user_role_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'fk_bx_har_organization',
    }),
    unique('bx_har_user_role_tenant_id_har_user_id_har_role_id_org_id_key').on(
      table.tenantId,
      table.harRoleId,
      table.harUserId,
      table.organizationId,
    ),
  ],
);

export const bxHarUserTeacher = pgTable(
  'bx_har_user_teacher',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'bx_har_user_teacher_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    bxId: bigint('bx_id', { mode: 'number' }).notNull(),
    harId: text('har_id').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.bxId],
      foreignColumns: [userTeacher.id],
      name: 'bx_har_user_teacher_bx_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'bx_har_user_teacher_tenant_id_fkey',
    }),
    unique('bx_har_user_teacher_tenant_id_har_id_key').on(
      table.harId,
      table.tenantId,
    ),
  ],
);

export const bxLeads = pgTable('bx_leads', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
    name: 'bx_leads_id_seq',
    startWith: 1,
    increment: 1,
    minValue: 1,
    maxValue: 9223372036854775807,
    cache: 1,
  }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow()
    .notNull(),
  cxFormId: text('cx_form_id'),
  cxEventId: text('cx_event_id'),
  countryCode: text('country_code'),
  name: text(),
  email: text(),
  mobile: text(),
  termsOfUse: text('terms_of_use'),
});

export const center = pgTable(
  'center',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'center_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // TODO: failed to parse database type 'citext'
    name: text('name').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    cityId: bigint('city_id', { mode: 'number' }),
    latitude: doublePrecision(),
    longitude: doublePrecision(),
    hxPkey: text('hx_pkey'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateId: bigint('state_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.cityId],
      foreignColumns: [city.id],
      name: 'center_city_id_fkey',
    }),
    foreignKey({
      columns: [table.stateId],
      foreignColumns: [state.id],
      name: 'center_state_id_fkey',
    }),
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'public_center_country_id_fkey',
    }),
    unique('center_hx_pkey_key').on(table.hxPkey),
  ],
);

export const city = pgTable(
  'city',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'city_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateId: bigint('state_id', { mode: 'number' }),
    // TODO: failed to parse database type 'citext'
    name: text('name'),
    latitude: numeric(),
    longitude: numeric(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
    source: sourceType().default('OPEN'),
    adminCode2: text('admin_code2'),
    adminCode3: text('admin_code3'),
    // TODO: failed to parse database type 'citext'
    adminName2: text('admin_name2'),
    // TODO: failed to parse database type 'citext'
    adminName3: text('admin_name3'),
    coordinates: geometry({ type: 'point', srid: 4326 }),
    postalCode: text('postal_code').array(),
  },
  (table) => [
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'city_country_id_fkey',
    }),
    foreignKey({
      columns: [table.stateId],
      foreignColumns: [state.id],
      name: 'city_state_id_fkey',
    }),
  ],
);

export const country = pgTable(
  'country',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'country_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    alpha2Code: text('alpha2_code'),
    alpha3Code: text('alpha3_code'),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: text(),
  },
  (table) => [
    pgPolicy('auth_domain', {
      as: 'permissive',
      for: 'all',
      to: ['public'],
      using: sql`domain_check()`,
    }),
  ],
);

export const countryConfig = pgTable(
  'country_config',
  {
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'country_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    decimalDelimiter: varchar('decimal_delimiter'),
    defaultCurrencyCode: varchar('default_currency_code'),
    defaultCurrencyName: text('default_currency_name'),
    defaultCurrencySymbol: varchar('default_currency_symbol'),
    defaultLanguageCode: varchar('default_language_code'),
    defaultLanguageName: text('default_language_name'),
    monetaryAmountDisplay: text('monetary_amount_display'),
    monetaryValueDisplay: text('monetary_value_display'),
    thousandsSeparator: varchar('thousands_separator'),
    localizationCountrySupportEmailAddress: text(
      'localization_country_support_email_address',
    ).notNull(),
    localizationCurrencySettings: jsonb(
      'localization_currency_settings',
    ).notNull(),
    localizationDateTimeSettings: jsonb(
      'localization_date_time_settings',
    ).notNull(),
    localizationDefaultLanguage: jsonb(
      'localization_default_language',
    ).notNull(),
    localizationFeeDisplay: text('localization_fee_display').notNull(),
    localizationHaveSpecialCode: boolean(
      'localization_have_special_code',
    ).notNull(),
    localizationAvailableLanguages: jsonb('localization_available_languages')
      .array()
      .notNull(),
    localizationHealthSettings: jsonb('localization_health_settings')
      .array()
      .notNull(),
    questions: jsonb().array().notNull(),
    localizationPersonalDetails: jsonb('localization_personal_details')
      .array()
      .notNull(),
    communicationPreference: boolean('communication_preference'),
    gender: jsonb().array(),
    identificationType: jsonb('identification_type').array(),
    hourFormatType: hourFormat('hour_format_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    defaultParticipantSettings: jsonb('default_participant_settings'),
    isTestPayment: boolean('is_test_payment').default(true).notNull(),
    courseParticipantTransferRules: jsonb('course_participant_transfer_rules')
      .default({
        allow_transfer_to_past_course: false,
        allow_transfer_with_out_course_status: false,
        allow_transfer_with_different_fee_level: false,
        is_transfer_enable_for_completed_course: false,
      })
      .notNull(),
    questionsForSnoreConfig: jsonb('questions_for_snore_config').default({
      is_questions_for_snoring_enabled: true,
      is_questions_for_roommate_snoring_enabled: true,
    }),
    socialMediaUrls: jsonb('social_media_urls'),
    localizationChildPersonalDetails: jsonb(
      'localization_child_personal_details',
    ).array(),
    settings: jsonb().default({}),
    localizationPersonalDetailsForEvent: jsonb(
      'localization_personal_details_for_event',
    )
      .array()
      .notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'public_country_config_tenant_id_fkey',
    }),
    unique('country_config_id_key').on(table.id),
  ],
);

export const orgProduct = pgTable(
  'org_product',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_product_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    productId: bigint('product_id', { mode: 'number' }),
    isProgramAgeLimitEditable: boolean('is_program_age_limit_editable'),
    isApprovalRequired: boolean('is_approval_required'),
    isProgramDescriptionEditable: boolean('is_program_description_editable'),
    subtitleList: jsonb('subtitle_list').array(),
    isOnline: boolean('is_online'),
    showOnlineMeetingUrl: boolean('show_online_meeting_url'),
    isGeoRestrictionApplicableForRegistrations: boolean(
      'is_geo_restriction_applicable_for_registrations',
    ),
    isRegistrationRequired: boolean('is_registration_required'),
    isRefundPolicyEditable: boolean('is_refund_policy_editable'),
    programAnnouncementPrivileges: programAnnouncementPrivilege(
      'program_announcement_privileges',
    ).default('NONE'),
    eligibilityCriteriaText: jsonb('eligibility_criteria_text'),
    healthPrivacyPolicy: jsonb('health_privacy_policy'),
    printablePolicy: jsonb('printable_policy'),
    privacyPolicy: jsonb('privacy_policy'),
    refundPolicy: jsonb('refund_policy'),
    userAgreement: jsonb('user_agreement'),
    waiverOfLiabilityRiskAndIndemnityAgreement: jsonb(
      'waiver_of_liability_risk_and_indemnity_agreement',
    ),
    organizationTaxFeeComponent: numeric('organization_tax_fee_component'),
    medicalInformationFormDescription: jsonb(
      'medical_information_form_description',
    ),
    isAttendanceTrackingEnabled: boolean('is_attendance_tracking_enabled'),
    isRegisterationAllowedAfterEventStartDate: boolean(
      'is_registeration_allowed_after_event_start_date',
    ),
    arePresetNamesDefined: boolean('are_preset_names_defined'),
    areCustomNamesAllowed: boolean('are_custom_names_allowed'),
    eventTicketLabel: jsonb('event_ticket_label'),
    canPoEditEventTicketLabel: boolean('can_po_edit_event_ticket_label'),
    isTaxFeeComponentConfigured: boolean('is_tax_fee_component_configured'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    maxTicketsPerCustomer: bigint('max_tickets_per_customer', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    allowedCountries: text('allowed_countries').array(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    healthTypeId: bigint('health_type_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    maximumCapacity: bigint('maximum_capacity', { mode: 'number' }),
    isEligibilityCriteriaOnRegFormDisplayed: boolean(
      'is_eligibility_criteria_on_reg_form_displayed',
    ),
    iaolfRevenueShare: numeric('iaolf_revenue_share'),
    name: jsonb(),
    areQuestionsForEligibilityCriteriaCollected: boolean(
      'are_questions_for_eligibility_criteria_collected',
    ),
    isActive: boolean('is_active'),
    maxAgeLimit: smallint('max_age_limit'),
    minAgeLimit: smallint('min_age_limit'),
    questionForEligibilityCriteria: jsonb('question_for_eligibility_criteria'),
    productDescription: jsonb('product_description'),
    nationAdminsEmails: text('nation_admins_emails'),
    otherEmails: text('other_emails'),
    sendMailNotificationsToApproversAfterCourseChanges: boolean(
      'send_mail_notifications_to_approvers_after_course_changes',
    ).default(false),
    isMultipleRegistrationAllowed: boolean('is_multiple_registration_allowed'),
    accommodationFeeTaxRate: numeric('accommodation_fee_tax_rate'),
    isAccommodationFeeTaxConfigured: boolean(
      'is_accommodation_fee_tax_configured',
    ).default(false),
    isKnowledgeFeeTaxConfigured: boolean(
      'is_knowledge_fee_tax_configured',
    ).default(false),
    knowledgeFeeTaxRate: numeric('knowledge_fee_tax_rate'),
    canPoOrTeacherDisableBankTransferPaylater: boolean(
      'can_po_or_teacher_disable_bank_transfer_paylater',
    ).default(false),
  },
  (table) => [
    index('idx_org_product_organization_id').using(
      'btree',
      table.organizationId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_product_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.productId],
      foreignColumns: [product.id],
      name: 'org_product_product_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_product_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.healthTypeId],
      foreignColumns: [healthType.id],
      name: 'public_org_product_health_type_id_fkey',
    }),
  ],
);

export const paymentMethod = pgTable(
  'payment_method',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'payment_method_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    label: jsonb(),
    value: text(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    mode: paymentMethodCode(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    isActive: boolean('is_active').default(true),
  },
  (table) => [
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'payment_method_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'payment_method_tenant_id_fkey',
    }),
    unique('unique_payment_method').on(
      table.value,
      table.tenantId,
      table.mode,
      table.organizationId,
    ),
  ],
);

export const programParticipant = pgTable(
  'program_participant',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_participant_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    isPaymentRefundRequest: boolean('is_payment_refund_request'),
    isPaymentRefunded: boolean('is_payment_refunded').default(false),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programFeeLevelId: bigint('program_fee_level_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }).notNull(),
    discountCode: text('discount_code'),
    discountedAmount: numeric('discounted_amount'),
    customerDeviceDetailsSection: jsonb(
      'customer_device_details_section',
    ).array(),
    utmParametersSection: jsonb('utm_parameters_section').array(),
    totalAmount: numeric('total_amount'),
    howDidYouFindTheCourse: text('how_did_you_find_the_course'),
    healthDeclarationConsentDate: timestamp('health_declaration_consent_date', {
      withTimezone: true,
      mode: 'string',
    }),
    programAgreementDate: timestamp('program_agreement_date', {
      withTimezone: true,
      mode: 'string',
    }),
    memo: varchar(),
    donationDate: timestamp('donation_date', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    participantCode: text('participant_code'),
    accommodationSnore: boolean('accommodation_snore'),
    roommatePreferences1: text('roommate_preferences_1'),
    roommatePreferences2: text('roommate_preferences_2'),
    roommatePreferences3: text('roommate_preferences_3'),
    roommateSnore: boolean('roommate_snore'),
    isManualRegistration: boolean('is_manual_registration').default(false),
    balanceDue: numeric('balance_due'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programAccommodationId: bigint('program_accommodation_id', {
      mode: 'number',
    }),
    retryPaymentUrl: text('retry_payment_url'),
    invoiceNumber: text('invoice_number'),
    attendanceStatus: participantAttendanceStatus('attendance_status'),
    paymentType: participantPaymentType('payment_type'),
    paymentStatus: participantPaymentStatus('payment_status'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    healthDeclarationStatus: healthDeclarationStatus(
      'health_declaration_status',
    ),
    isGuest: boolean('is_guest'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    numberOfParticipantRegistered: bigint('number_of_participant_registered', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programSchedulesId: bigint('program_schedules_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    paymentMethodId: bigint('payment_method_id', { mode: 'number' }),
    programAgreementStatus: programAgreementStatus('program_agreement_status'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    isTransferRequested: boolean('is_transfer_requested'),
    isTransferred: boolean('is_transferred').default(false),
    isOnlinePayment: boolean('is_online_payment'),
    isEarlyBirdUsed: boolean('is_early_bird_used').default(false),
    eligibilityCriteriaAnswer: text('eligibility_criteria_answer'),
    isEligibilityCriteriaChecked: boolean('is_eligibility_criteria_checked'),
    selectedLanguageCode: text('selected_language_code'),
    invoiceUrl: text('invoice_url'),
    refundInvoiceNumber: text('refund_invoice_number'),
    refundInvoiceUrl: text('refund_invoice_url'),
    registrationId: uuid('registration_id').default(sql`uuid_generate_v4()`),
    accommodationDiscountAmount: numeric('accommodation_discount_amount'),
    organizationDiscountAmount: numeric('organization_discount_amount'),
    discountDescription: text('discount_description'),
    feeLevelResponse: jsonb('fee_level_response'),
    paymentOrAttendanceStatusUpdatedTimestamp: timestamp(
      'payment_or_attendance_status_updated_timestamp',
      { withTimezone: true, mode: 'string' },
    ),
    isDeleted: boolean('is_deleted').default(false),
    sendTransferEmailToDesignatedTeacher: boolean(
      'send_transfer_email_to_designated_teacher',
    ).default(true),
    sendTransferEmailToParticipant: boolean(
      'send_transfer_email_to_participant',
    ).default(true),
    companyName: text('company_name'),
    companyVat: text('company_vat'),
    sendAdditionalSaleEmailToParticipant: boolean(
      'send_additional_sale_email_to_participant',
    ),
    sendAdditionalSaleEmailToTeacherOrOrganizer: boolean(
      'send_additional_sale_email_to_teacher_or_organizer',
    ),
    companyAddress: text('company_address'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    companyCountryId: bigint('company_country_id', { mode: 'number' }),
    companyEmail: text('company_email'),
    sendRefundEmailToParticipant: boolean('send_refund_email_to_participant')
      .default(false)
      .notNull(),
    sendRefundEmailToTeacherOrOrganizer: boolean(
      'send_refund_email_to_teacher_or_organizer',
    )
      .default(false)
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    parent1UserId: bigint('parent1_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    parent2UserId: bigint('parent2_user_id', { mode: 'number' }),
    expenseDiscountAmount: numeric('expense_discount_amount'),
    foodDiscountAmount: numeric('food_discount_amount'),
    visitorTaxDiscountAmount: numeric('visitor_tax_discount_amount'),
    registrationTransactionStatus: participantPaymentStatus(
      'registration_transaction_status',
    )
      .default('PENDING')
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    primaryParticipantId: bigint('primary_participant_id', { mode: 'number' }),
    ticketCount: numeric('ticket_count'),
    ticketFeeLevelBreakDown: jsonb('ticket_fee_level_break_down').array(),
    isTransactionPending: boolean('is_transaction_pending').default(false),
    isPrimaryParticipant: boolean('is_primary_participant').default(false),
    depositType: participantDepositType('deposit_type').default('FULL_AMOUNT'),
    paymentInfo: jsonb('payment_info'),
    offlineRegistrationFormFileName: text(
      'offline_registration_form_file_name',
    ),
    offlineRegistrationFormUrl: text('offline_registration_form_url'),
    eventTicketUrl: text('event_ticket_url'),
    legalAgreementVersion: text('legal_agreement_version'),
    feeComponentSummary: jsonb('fee_component_summary'),
    paymentMethodSummary: jsonb('payment_method_summary'),
    revenueSummary: jsonb('revenue_summary'),
    noOfOpenTransactions: smallint('no_of_open_transactions')
      .default(0)
      .notNull(),
    openFeeComponentSummary: jsonb('open_fee_component_summary'),
    postRegistrationDiscountDetails: jsonb(
      'post_registration_discount_details',
    ),
  },
  (table) => [
    foreignKey({
      columns: [table.companyCountryId],
      foreignColumns: [country.id],
      name: 'fk_company_country',
    }),
    foreignKey({
      columns: [table.parent1UserId],
      foreignColumns: [user.id],
      name: 'fk_parent1_user',
    }),
    foreignKey({
      columns: [table.parent2UserId],
      foreignColumns: [user.id],
      name: 'fk_parent2_user',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'program_participant_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.paymentMethodId],
      foreignColumns: [paymentMethod.id],
      name: 'program_participant_payment_method_id_fkey',
    }),
    foreignKey({
      columns: [table.primaryParticipantId],
      foreignColumns: [table.id],
      name: 'program_participant_primary_participant_id_fkey',
    }),
    foreignKey({
      columns: [table.programAccommodationId],
      foreignColumns: [programAccommodation.id],
      name: 'program_participant_program_accommodation_id_fkey',
    }),
    foreignKey({
      columns: [table.programFeeLevelId],
      foreignColumns: [programFee.id],
      name: 'program_participant_program_fee_level_id_fkey',
    }),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_participant_program_id_fkey',
    }),
    foreignKey({
      columns: [table.programSchedulesId],
      foreignColumns: [programSchedule.id],
      name: 'program_participant_program_schedules_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_participant_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'program_participant_user_id_fkey',
    }),
    pgPolicy('Allow all selects', {
      as: 'permissive',
      for: 'select',
      to: ['public'],
      using: sql`true`,
    }),
  ],
);

export const programParticipantTransaction = pgTable(
  'program_participant_transaction',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_participant_transaction_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    paymentTransactionId: text('payment_transaction_id'),
    currencyCode: varchar('currency_code'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantId: bigint('participant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }).notNull(),
    totalAmount: numeric('total_amount').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    sourceUserId: bigint('source_user_id', { mode: 'number' }),
    sourceText: text('source_text'),
    sourceTimestamp: timestamp('source_timestamp', {
      withTimezone: true,
      mode: 'string',
    }),
    accommodationFee: numeric('accommodation_fee'),
    expenseFee: numeric('expense_fee'),
    organizationFee: numeric('organization_fee'),
    refundReason: text('refund_reason'),
    organizationTax: numeric('organization_tax'),
    errorMessage: text('error_message'),
    paymentTransactionDate: timestamp('payment_transaction_date', {
      withTimezone: true,
      mode: 'string',
    }),
    responseMessage: text('response_message'),
    isPaymentConfirmationSend: boolean('is_payment_confirmation_send'),
    pgName: text('pg_name'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programAccommodationId: bigint('program_accommodation_id', {
      mode: 'number',
    }),
    capsTransactionId: text('caps_transaction_id'),
    paymentTransactionStatus: participantPaymentStatus(
      'payment_transaction_status',
    ),
    feeLevel: programFeeLevel('fee_level'),
    paymentTransactionType: participantPaymentType('payment_transaction_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    paymentMethodId: bigint('payment_method_id', { mode: 'number' }),
    invoiceUrl: text('invoice_url'),
    accommodationTax: numeric('accommodation_tax'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    bankName: text('bank_name'),
    chequeNumber: text('cheque_number'),
    refundReferenceId: text('refund_reference_id'),
    invoiceNumber: text('invoice_number'),
    refundInvoiceNumber: text('refund_invoice_number'),
    refundInvoiceUrl: text('refund_invoice_url'),
    paymentReceiptUrl: text('payment_receipt_url'),
    paymentReceiptFileName: text('payment_receipt_file_name'),
    participantCode: text('participant_code'),
    isAdditionalSale: boolean('is_additional_sale').default(false),
    reasonForAdditionalSale: text('reason_for_additional_sale'),
    expenseFeeTax: numeric('expense_fee_tax'),
    foodFee: numeric('food_fee'),
    foodFeeDayCount: numeric('food_fee_day_count'),
    foodFeeTax: numeric('food_fee_tax'),
    visitorTax: numeric('visitor_tax'),
    cashDetails: text('cash_details'),
    isSponsorByCompany: boolean('is_sponsor_by_company')
      .default(false)
      .notNull(),
    updateBalanceDueWithAdditionalSaleAmount: boolean(
      'update_balance_due_with_additional_sale_amount',
    )
      .default(false)
      .notNull(),
    ticketFeeLevelBreakDown: jsonb('ticket_fee_level_break_down').array(),
    additionalSaleRevokeTimestamp: timestamp(
      'additional_sale_revoke_timestamp',
      { withTimezone: true, mode: 'string' },
    ),
    isDepositPayment: boolean('is_deposit_payment').default(false),
    isOfflinePayment: boolean('is_offline_payment').default(false),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    updatedByUserId: bigint('updated_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    refundHistoryId: bigint('refund_history_id', { mode: 'number' }),
    purpose: transactionPurpose(),
  },
  (table) => [
    foreignKey({
      columns: [table.createdByUserId],
      foreignColumns: [user.id],
      name: 'program_participant_transaction_created_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.participantId],
      foreignColumns: [programParticipant.id],
      name: 'program_participant_transaction_participant_id_fkey',
    }),
    foreignKey({
      columns: [table.paymentMethodId],
      foreignColumns: [paymentMethod.id],
      name: 'program_participant_transaction_payment_method_id_fkey',
    }),
    foreignKey({
      columns: [table.programAccommodationId],
      foreignColumns: [programAccommodation.id],
      name: 'program_participant_transaction_program_accommodation_id_fkey',
    }),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_participant_transaction_program_id_fkey',
    }),
    foreignKey({
      columns: [table.refundHistoryId],
      foreignColumns: [participantRefundHistory.id],
      name: 'program_participant_transaction_refund_history_id_fkey',
    }),
    foreignKey({
      columns: [table.sourceUserId],
      foreignColumns: [user.id],
      name: 'program_participant_transaction_source_user_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_participant_transaction_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.updatedByUserId],
      foreignColumns: [user.id],
      name: 'program_participant_transaction_updated_by_user_id_fkey',
    }),
    unique('unique_caps_transaction_id').on(table.capsTransactionId),
  ],
);

export const product = pgTable(
  'product',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'product_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: jsonb(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    rootProductId: bigint('root_product_id', { mode: 'number' }),
    hasSudarshanKriyaIntiation: boolean('has_sudarshan_kriya_intiation'),
    minAgeLimit: smallint('min_age_limit'),
    maxAgeLimit: smallint('max_age_limit'),
    isOrientationRequired: boolean('is_orientation_required'),
    duration: numeric(),
    description: jsonb(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    primaryTagId: bigint('primary_tag_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    uxEntityId: bigint('ux_entity_id', { mode: 'number' }),
    status: productStatus(),
    category: productCategory(),
    code: text(),
    level: rootProductLevel().array(),
  },
  (table) => [
    foreignKey({
      columns: [table.rootProductId],
      foreignColumns: [rootProduct.id],
      name: 'product_root_product_id_fkey',
    }),
    unique('product_code_key').on(table.code),
  ],
);

export const tenant = pgTable(
  'tenant',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'tenant_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    category: tenantCategories(),
    name: text(),
    code: text().notNull(),
  },
  (table) => [unique('tenant_code_key').on(table.code)],
);

export const orgPaf = pgTable(
  'org_paf',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_paf_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    isPafEnabled: boolean('is_paf_enabled'),
    category: programCategory(),
    revenueFieldsList: jsonb('revenue_fields_list'),
    expenseDetailsFieldsList: jsonb('expense_details_fields_list'),
    individualExpenseLimit: numeric('individual_expense_limit'),
    isExcessExpenseLimitAllowed: boolean('is_excess_expense_limit_allowed'),
    isExpenseFileUploadAllowed: boolean('is_expense_file_upload_allowed'),
    isReimbursementSummaryDisplayEnabled: boolean(
      'is_reimbursement_summary_display_enabled',
    ),
    personToReimburseDetailsList: jsonb('person_to_reimburse_details_list'),
    instructionsText: jsonb('instructions_text'),
    reminderTextBeforeSubmission: jsonb('reminder_text_before_submission'),
    pafAgreementText: jsonb('paf_agreement_text'),
    isHonorariumEnabled: boolean('is_honorarium_enabled'),
    honorariumPercentageValue: numeric('honorarium_percentage_value'),
    reimbursementInstructions: jsonb('reimbursement_instructions'),
    isPafSubmissionRemindersEnabled: boolean(
      'is_paf_submission_reminders_enabled',
    ),
    isReminderEmailSendingOnLastDayEnabled: boolean(
      'is_reminder_email_sending_on_last_day_enabled',
    ),
    reminder1: numeric(),
    reminder2: numeric(),
    submissionPreferences: jsonb('submission_preferences'),
    isCenterAdminEnabledForEmail: boolean('is_center_admin_enabled_for_email'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    includeRevenueDetailsOther: boolean('include_revenue_details_other'),
  },
  (table) => [
    index('idx_org_paf_organization').using(
      'btree',
      table.organizationId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_paf_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_paf_tenant_id_fkey',
    }),
  ],
);

export const orgProductDiscountCode = pgTable(
  'org_product_discount_code',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_product_discount_code_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationProductId: bigint('organization_product_id', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programIds: bigint('program_ids', { mode: 'number' }).array(),
    fromProgramStartDate: timestamp('from_program_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    toProgramStartDate: timestamp('to_program_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateIds: bigint('state_ids', { mode: 'number' }).array(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    cityIds: bigint('city_ids', { mode: 'number' }).array(),
    description: text(),
    status: discountStatus().default('ACTIVE').notNull(),
    numberOfUsageAllowed: numeric('number_of_usage_allowed'),
    activationDate: timestamp('activation_date', {
      withTimezone: true,
      mode: 'string',
    }),
    expirationDate: timestamp('expiration_date', {
      withTimezone: true,
      mode: 'string',
    }),
    discountType: discountType('discount_type'),
    discountInOrganizationFee: numeric('discount_in_organization_fee'),
    discountInExpenseFee: numeric('discount_in_expense_fee'),
    discountInAccommodationFee: numeric('discount_in_accommodation_fee'),
    totalDiscountFee: numeric('total_discount_fee'),
    discountCode: text('discount_code'),
    isDiscountAppliedOnEarlyBirdFee: boolean(
      'is_discount_applied_on_early_bird_fee',
    ),
    isDiscountAppliedOnFeeLevel: boolean('is_discount_applied_on_fee_level'),
    isDiscountCodeEnabledForSpecificEmails: boolean(
      'is_discount_code_enabled_for_specific_emails',
    ),
    emailsIdsToApplyDiscount: text('emails_ids_to_apply_discount').array(),
    category: productCategory(),
    noOfTimesUsed: numeric('no_of_times_used'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    discountCodeType: discountCodeType('discount_code_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    requestedByUserId: bigint('requested_by_user_id', { mode: 'number' }),
    isApplicantPersonallyInterviewed: boolean(
      'is_applicant_personally_interviewed',
    ),
    isRequested: boolean('is_requested'),
    isDeleted: boolean('is_deleted').default(false),
    rejectedReason: text('rejected_reason'),
    discountInFoodFee: numeric('discount_in_food_fee'),
    discountInVisitorTax: numeric('discount_in_visitor_tax'),
    createdByUserRole: text('created_by_user_role'),
    isInternalDiscountCode: boolean('is_internal_discount_code').default(false),
  },
  (table) => [
    index('idx_activation_date').using(
      'btree',
      table.activationDate.asc().nullsLast().op('timestamptz_ops'),
    ),
    index('idx_approved_by_user').using(
      'btree',
      table.approvedByUserId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_created_by_user').using(
      'btree',
      table.createdByUserId.asc().nullsLast().op('int8_ops'),
      table.createdByUserRole.asc().nullsLast().op('text_ops'),
    ),
    index('idx_discount_code_btree').using(
      'btree',
      table.discountCode.asc().nullsLast().op('text_ops'),
    ),
    index('idx_discount_code_gin').using(
      'gin',
      table.discountCode.asc().nullsLast().op('gin_trgm_ops'),
    ),
    index('idx_discount_fees').using(
      'btree',
      table.discountInOrganizationFee.asc().nullsLast().op('numeric_ops'),
      table.discountInAccommodationFee.asc().nullsLast().op('numeric_ops'),
      table.discountInExpenseFee.asc().nullsLast().op('numeric_ops'),
    ),
    index('idx_expiration_date').using(
      'btree',
      table.expirationDate.asc().nullsLast().op('timestamptz_ops'),
    ),
    index('idx_no_of_times_used').using(
      'btree',
      table.noOfTimesUsed.asc().nullsLast().op('numeric_ops'),
    ),
    index('idx_number_of_usage_allowed').using(
      'btree',
      table.numberOfUsageAllowed.asc().nullsLast().op('numeric_ops'),
    ),
    index('idx_org_product').using(
      'btree',
      table.organizationProductId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_program_ids').using(
      'gin',
      table.programIds.asc().nullsLast().op('array_ops'),
    ),
    index('idx_requested_by_user').using(
      'btree',
      table.requestedByUserId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_state_city_gin').using(
      'gin',
      table.stateIds.asc().nullsLast().op('array_ops'),
      table.cityIds.asc().nullsLast().op('array_ops'),
    ),
    index('idx_status').using(
      'btree',
      table.status.asc().nullsLast().op('enum_ops'),
    ),
    index('idx_tenant_org_status').using(
      'btree',
      table.tenantId.asc().nullsLast().op('int8_ops'),
      table.organizationId.asc().nullsLast().op('int8_ops'),
      table.status.asc().nullsLast().op('enum_ops'),
    ),
    foreignKey({
      columns: [table.approvedByUserId],
      foreignColumns: [user.id],
      name: 'org_product_discount_code_approved_by_user_id_fkey',
    })
      .onUpdate('cascade')
      .onDelete('cascade'),
    foreignKey({
      columns: [table.createdByUserId],
      foreignColumns: [user.id],
      name: 'org_product_discount_code_created_by_user_id_fkey',
    })
      .onUpdate('cascade')
      .onDelete('cascade'),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_product_discount_code_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationProductId],
      foreignColumns: [orgProduct.id],
      name: 'org_product_discount_code_organization_product_id_fkey',
    }),
    foreignKey({
      columns: [table.requestedByUserId],
      foreignColumns: [user.id],
      name: 'org_product_discount_code_requested_by_user_id_fkey',
    })
      .onUpdate('cascade')
      .onDelete('cascade'),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_product_discount_code_tenant_id_fkey',
    }),
    pgPolicy('Enable update for authenticated users only', {
      as: 'permissive',
      for: 'update',
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
    pgPolicy('Enable read access for anon users', {
      as: 'permissive',
      for: 'select',
      to: ['anon'],
    }),
    pgPolicy('Enable read access based on user role', {
      as: 'permissive',
      for: 'select',
      to: ['authenticated'],
    }),
    pgPolicy('Enable insert for authenticated users only', {
      as: 'permissive',
      for: 'insert',
      to: ['authenticated'],
    }),
  ],
);

export const orgProductDiscountCodeConfig = pgTable(
  'org_product_discount_code_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_product_discount_code_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    orgProductId: bigint('org_product_id', { mode: 'number' }),
    privilegeType: privilegeType('privilege_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.orgProductId],
      foreignColumns: [orgProduct.id],
      name: 'org_product_discount_code_config_org_product_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_product_discount_code_config_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_product_discount_code_config_tenant_id_fkey',
    }),
  ],
);

export const orgTaxSetting = pgTable(
  'org_tax_setting',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_tax_setting_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    isTaxEnabled: boolean('is_tax_enabled'),
    combinedTaxPercentage: numeric('combined_tax_percentage'),
    taxDisplayLabel: jsonb('tax_display_label'),
    registeredTaxNumber: text('registered_tax_number'),
    invoiceNote: jsonb('invoice_note'),
    isTaxAmountIncludedInTotalFee: boolean(
      'is_tax_amount_included_in_total_fee',
    ),
    companyNumber: text('company_number'),
    taxType: organizationTaxType('tax_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    accommodationTaxPercentage: numeric('accommodation_tax_percentage'),
    knowledgeFeeTaxPercentage: numeric('knowledge_fee_tax_percentage'),
  },
  (table) => [
    index('idx_org_tax_setting_organization').using(
      'btree',
      table.organizationId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_tax_setting_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_tax_setting_tenant_id_fkey',
    }),
  ],
);

export const organization = pgTable(
  'organization',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'organization_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // TODO: failed to parse database type 'citext'
    name: text('name'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
    isNgo: boolean('is_ngo'),
    status: organizationStatus(),
    languagePreferenceForCourses: boolean('language_preference_for_courses'),
    allowEditsToCourseFeesWithExisitingCourse: boolean(
      'allow_edits_to_course_fees_with_exisiting_course',
    ),
    canNationalAdminChangeTax: boolean('can_national_admin_change_tax'),
    countrySupportEmail: text('country_support_email'),
    displayName: jsonb('display_name'),
    enableInvoiceRefundForCourse: boolean('enable_invoice_refund_for_course'),
    enableInvoiceRefundForEvent: boolean('enable_invoice_refund_for_event'),
    enableInvoicesForCourses: boolean('enable_invoices_for_courses'),
    enableInvoicesForEvents: boolean('enable_invoices_for_events'),
    enableReminderEmailForParticipants: boolean(
      'enable_reminder_email_for_participants',
    ),
    includeInvoiceAsAttachmentForCourse: boolean(
      'include_invoice_as_attachment_for_course',
    ),
    includeInvoiceAsAttachmentForEvent: boolean(
      'include_invoice_as_attachment_for_event',
    ),
    languagePreferenceForEvents: boolean('language_preference_for_events'),
    minAgeForAdultProgram: smallint('min_age_for_adult_program'),
    organizationSupportEmail: text('organization_support_email'),
    participantEmailReminder1: smallint('participant_email_reminder_1'),
    participantEmailReminder2: smallint('participant_email_reminder_2'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    includeCanceledParticipantsInCaf: boolean(
      'include_canceled_participants_in_caf',
    ),
    fromEmailInfo: jsonb('from_email_info').array(),
    isCourseParticipantTransferEnabled: boolean(
      'is_course_participant_transfer_enabled',
    ).default(true),
    taxIncluded: boolean('tax_included').default(false).notNull(),
    includeOfflineRevenueWithParticipantRevenue: jsonb(
      'include_offline_revenue_with_participant_revenue',
    ),
    isApprovalRequiredForTransferringCourseParticipant: boolean(
      'is_approval_required_for_transferring_course_participant',
    ).default(false),
    accommodationFeeText: text('accommodation_fee_text'),
    expenseFeeText: text('expense_fee_text'),
    isAccommodationFeeEnabled: boolean('is_accommodation_fee_enabled')
      .default(false)
      .notNull(),
    isExpenseFeeEnabled: boolean('is_expense_fee_enabled')
      .default(false)
      .notNull(),
    youthCourseActivitiesAndParticipantTerms: jsonb(
      'youth_course_activities_and_participant_terms',
    ),
    youthCourseAssignedPickupAgreement: jsonb(
      'youth_course_assigned_pickup_agreement',
    ),
    youthCourseCheckInTerms: jsonb('youth_course_check_in_terms'),
    youthCourseLiabilityMedicalReleaseTerms: jsonb(
      'youth_course_liability_medical_release_terms',
    ),
    youthCoursePhotoVideoConsentAgreement: jsonb(
      'youth_course_photo_video_consent_agreement',
    ),
    collectDoctorDetailsInYouthCourseReg: boolean(
      'collect_doctor_details_in_youth_course_reg',
    ).default(false),
    isFoodFeeEnabled: boolean('is_food_fee_enabled').default(false).notNull(),
    isVisitorTaxEnabled: boolean('is_visitor_tax_enabled')
      .default(false)
      .notNull(),
    isOfflinePaymentOptionEnable: boolean('is_offline_payment_option_enable')
      .default(false)
      .notNull(),
    isOnlinePaymentOptionEnable: boolean('is_online_payment_option_enable')
      .default(false)
      .notNull(),
    isPayLaterOptionEnabled: boolean('is_pay_later_option_enabled')
      .default(false)
      .notNull(),
    payLaterLabel: jsonb('pay_later_label'),
    registrationPagePayLaterInstruction: jsonb(
      'registration_page_pay_later_instruction',
    ),
    thankYouPagePayLaterInstruction: jsonb(
      'thank_you_page_pay_later_instruction',
    ),
    enableOrCode: jsonb('enable_OR_code').default({
      course: false,
      free_event: false,
      paid_event: false,
    }),
    enableAttendanceRecordUpload: jsonb(
      'enable_attendance_record_upload',
    ).default({ event: false, course: false }),
    includeMeetingUrlInEmailForCoursePendingTransaction: boolean(
      'include_meeting_url_in_email_for_course_pending_transaction',
    ).default(false),
    includeMeetingUrlInEmailForEventPendingTransaction: boolean(
      'include_meeting_url_in_email_for_event_pending_transaction',
    ).default(false),
    isOfflinePaymentOptionEnabledForEvent: boolean(
      'is_offline_payment_option_enabled_for_event',
    ).default(false),
    isOfflinePaymentReceiptsUploadEnabledForCourse: boolean(
      'is_offline_payment_receipts_upload_enabled_for_course',
    ).default(false),
    isOfflinePaymentReceiptsUploadEnabledForEvent: boolean(
      'is_offline_payment_receipts_upload_enabled_for_event',
    ).default(false),
    isOnlinePaymentOptionEnabledForEvent: boolean(
      'is_online_payment_option_enabled_for_event',
    ).default(false),
    isPayLaterOptionEnabledForEvent: boolean(
      'is_pay_later_option_enabled_for_event',
    ).default(false),
    isPaymentStatusForObtEditableByNaAndFaForCourse: boolean(
      'is_payment_status_for_obt_editable_by_na_and_fa_for_course',
    ).default(false),
    isPaymentStatusForObtEditableByNaAndFaForEvent: boolean(
      'is_payment_status_for_obt_editable_by_na_and_fa_for_event',
    ).default(false),
    payLaterLabelForEvent: jsonb('pay_later_label_for_event'),
    registrationPagePayLaterInstructionForEvent: jsonb(
      'registration_page_pay_later_instruction_for_event',
    ),
    thankYouPagePayLaterInstructionForEvent: jsonb(
      'thank_you_page_pay_later_instruction_for_event',
    ),
    settings: jsonb().default({}),
    maxInstancesToCreate: smallint('max_instances_to_create')
      .default(sql`'8'`)
      .notNull(),
    allowUserToDisableExpenseInPaf: boolean(
      'allow_user_to_disable_expense_in_paf',
    ).default(true),
    ppaAndHealthDeclarationVersion: text('ppa_and_health_declaration_version'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    maximumNoOfEmailsSentForCourseParticipants: bigint(
      'maximum_no_of_emails_sent_for_course_participants',
      { mode: 'number' },
    ),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    maximumNoOfEmailsSentForEventParticipants: bigint(
      'maximum_no_of_emails_sent_for_event_participants',
      { mode: 'number' },
    ),
    allowEmailsToSendAfterCourseRegistrationDate: boolean(
      'allow_emails_to_send_after_course_registration_date',
    ).default(false),
    allowEmailsToSendAfterEventRegistrationDate: boolean(
      'allow_emails_to_send_after_event_registration_date',
    ).default(false),
    includeCanceledParticipantsInEaf: boolean(
      'include_canceled_participants_in_eaf',
    ).default(false),
    isSponsorByBusinessEnable: boolean('is_sponsor_by_business_enable')
      .default(false)
      .notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'organization_country_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'organization_tenant_id_fkey',
    }),
    pgPolicy('Enable updating for all users', {
      as: 'permissive',
      for: 'update',
      to: ['anon', 'authenticated'],
      using: sql`true`,
    }),
    pgPolicy('Enable read access for anon users', {
      as: 'permissive',
      for: 'select',
      to: ['anon'],
    }),
    pgPolicy('Enable insertion for all users', {
      as: 'permissive',
      for: 'insert',
      to: ['anon', 'authenticated'],
    }),
    pgPolicy('Enable deleting for all users', {
      as: 'permissive',
      for: 'delete',
      to: ['anon', 'authenticated'],
    }),
  ],
);

export const programAdmin = pgTable(
  'program_admin',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_admin_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    programUserAction: userType('program_user_action'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    isDeleted: boolean('is_deleted').default(false),
    sortOrder: smallint('sort_order'),
  },
  (table) => [
    index('idx_program_admin_program_id').using(
      'btree',
      table.programId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_program_admin_user_id').using(
      'btree',
      table.userId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_admin_program_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_admin_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'program_admin_user_id_fkey',
    }),
  ],
);

export const programPaf = pgTable(
  'program_paf',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_paf_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    status: programAccountingStatus(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    isUserCheckedPafConsent: boolean('is_user_checked_paf_consent'),
    programAccountingModifiedAt: timestamp('program_accounting_modified_at', {
      withTimezone: true,
      mode: 'string',
    }),
    totalExpense: numeric('total_expense'),
    totalRevenue: numeric('total_revenue'),
    totalReimbursableExpense: numeric('total_reimbursable_expense'),
    totalNonReimbursableExpense: numeric('total_non_reimbursable_expense'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    offlineRevenue: jsonb('offline_revenue'),
    isUserCheckedPafRevenueConsent: boolean(
      'is_user_checked_paf_revenue_consent',
    ).default(false),
  },
  (table) => [
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_paf_program_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_paf_tenant_id_fkey',
    }),
  ],
);

export const feeLevelQuestion = pgTable(
  'fee_level_question',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'fee_level_question_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    question: jsonb(),
    feeLevel: programFeeLevel('fee_level'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'fee_level_question_tenant_id_fkey',
    }),
  ],
);

export const gurudevQuote = pgTable('gurudev_quote', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
    name: 'gurudev_quote_id_seq',
    startWith: 1,
    increment: 1,
    minValue: 1,
    maxValue: 9223372036854775807,
    cache: 1,
  }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow()
    .notNull(),
  category: text(),
  quotes: text(),
  visibleToTeachers: boolean('visible_to_teachers').default(false),
  visibleToParticipants: boolean('visible_to_participants').default(false),
});

export const healthType = pgTable(
  'health_type',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'health_type_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: text(),
    healthDeclaration: jsonb('health_declaration'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    isActive: boolean('is_active').default(false),
    sortOrder: numeric('sort_order'),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'health_type_tenant_id_fkey',
    }),
  ],
);

export const language = pgTable('language', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
    name: 'language_id_seq',
    startWith: 1,
    increment: 1,
    minValue: 1,
    maxValue: 9223372036854775807,
    cache: 1,
  }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow()
    .notNull(),
  // TODO: failed to parse database type 'citext'
  name: text('name'),
  code: text(),
});

export const masterCity = pgTable(
  'master_city',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'master_city_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: text(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateId: bigint('state_id', { mode: 'number' }),
    latitude: text(),
    longitude: text(),
  },
  (table) => [
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'master_city_country_id_fkey',
    }),
    foreignKey({
      columns: [table.stateId],
      foreignColumns: [masterState.id],
      name: 'master_city_state_id_fkey',
    }),
  ],
);

export const masterState = pgTable(
  'master_state',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'master_state_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: text(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
    latitude: text(),
    longitude: text(),
  },
  (table) => [
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'master_state_country_id_fkey',
    }),
  ],
);

export const orgCalendarConfig = pgTable(
  'org_calendar_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_calendar_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    filterLevel: programFilterLevel('filter_level'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_calendar_config_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_calendar_config_tenant_id_fkey',
    }),
  ],
);

export const orgLanguage = pgTable(
  'org_language',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_language_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    languageId: bigint('language_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    isActive: boolean('is_active').default(true),
  },
  (table) => [
    foreignKey({
      columns: [table.languageId],
      foreignColumns: [language.id],
      name: 'org_language_language_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_language_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_language_tenant_id_fkey',
    }),
  ],
);

export const orgPafExpenseCategory = pgTable(
  'org_paf_expense_category',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_paf_expense_category_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: jsonb(),
    categoryId: text('category_id'),
    isEnabled: boolean('is_enabled'),
    tooltipText: jsonb('tooltip_text'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationPafId: bigint('organization_paf_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.organizationPafId],
      foreignColumns: [orgPaf.id],
      name: 'org_paf_expense_category_organization_paf_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_paf_expense_category_tenant_id_fkey',
    }),
  ],
);

export const orgPafExpenseRule = pgTable(
  'org_paf_expense_rule',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_paf_expense_rule_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    ruleCategory: pafRuleCategory('rule_category'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateId: bigint('state_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    centerId: bigint('center_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationProductId: bigint('organization_product_id', {
      mode: 'number',
    }),
    ruleType: pafRuleType('rule_type'),
    expenseLimit: numeric('expense_limit'),
    isDeleted: boolean('is_deleted').default(false).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationPafId: bigint('organization_paf_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.centerId],
      foreignColumns: [center.id],
      name: 'organization_paf_expense_rule_center_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationProductId],
      foreignColumns: [orgProduct.id],
      name: 'organization_paf_expense_rule_organization_product_id_fkey',
    }),
    foreignKey({
      columns: [table.stateId],
      foreignColumns: [state.id],
      name: 'organization_paf_expense_rule_state_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'organization_paf_expense_rule_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'organization_paf_expense_rule_user_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationPafId],
      foreignColumns: [orgPaf.id],
      name: 'public_org_paf_expense_rule_organization_paf_id_fkey',
    }),
  ],
);

export const orgPafSubmissionEmailConfig = pgTable(
  'org_paf_submission_email_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_paf_submission_email_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    emailId: text('email_id'),
    role: text(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenant: bigint({ mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationPafId: bigint('organization_paf_id', { mode: 'number' }),
    configType: emailConfigTypes('config_type'),
  },
  (table) => [
    foreignKey({
      columns: [table.tenant],
      foreignColumns: [tenant.id],
      name: 'organization_paf_submission_email_config_tenant_fkey',
    }),
    foreignKey({
      columns: [table.organizationPafId],
      foreignColumns: [orgPaf.id],
      name: 'public_org_paf_submission_email_config_organization_paf_id_fkey',
    }),
  ],
);

export const state = pgTable(
  'state',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'state_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // TODO: failed to parse database type 'citext'
    name: text('name'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
    abbr: text(),
    adminCode: text('admin_code'),
  },
  (table) => [
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'state_country_id_fkey',
    }),
  ],
);

export const orgProductFeeConfig = pgTable(
  'org_product_fee_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_product_fee_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateId: bigint('state_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    cityId: bigint('city_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    centerId: bigint('center_id', { mode: 'number' }),
    isDateBasedPricing: boolean('is_date_based_pricing'),
    toProgramStartDate: timestamp('to_program_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    fromProgramStartDate: timestamp('from_program_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    isEarlyBirdFeeEnabled: boolean('is_early_bird_fee_enabled'),
    isEarlyBirdCutOffPeriodEditable: boolean(
      'is_early_bird_cut_off_period_editable',
    ),
    earlyBirdCutOffPeriod: smallint('early_bird_cut_off_period'),
    isProgramFeeEditable: boolean('is_program_fee_editable'),
    isDepositsEnabled: boolean('is_deposits_enabled'),
    depositsAcceptingDaysFromStartDate: numeric(
      'deposits_accepting_days_from_start_date',
    ),
    isActive: boolean('is_active'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    hxEntityId: bigint('hx_entity_id', { mode: 'number' }),
    pricingModel: productCategory('pricing_model'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationProductId: bigint('organization_product_id', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    isExpenseFeeEnabled: boolean('is_expense_fee_enabled')
      .default(false)
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' })
      .default(sql`(now() AT TIME ZONE 'utc'::text)`)
      .notNull(),
    isPaymentTypeDepositOnly: boolean('is_payment_type_deposit_only').default(
      false,
    ),
    depositTextOnRegistrationForm: jsonb('deposit_text_on_registration_form'),
  },
  (table) => [
    foreignKey({
      columns: [table.centerId],
      foreignColumns: [center.id],
      name: 'org_product_fee_config_center_id_fkey',
    }),
    foreignKey({
      columns: [table.cityId],
      foreignColumns: [city.id],
      name: 'org_product_fee_config_city_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_product_fee_config_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationProductId],
      foreignColumns: [orgProduct.id],
      name: 'org_product_fee_config_organization_product_id_fkey',
    }),
    foreignKey({
      columns: [table.stateId],
      foreignColumns: [state.id],
      name: 'org_product_fee_config_state_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_product_fee_config_tenant_id_fkey',
    }),
  ],
);

export const orgProductFeeLevelConfig = pgTable(
  'org_product_fee_level_config',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_product_fee_level_config_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    total: numeric(),
    isEnable: boolean('is_enable'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    productFeeSettingId: bigint('product_fee_setting_id', { mode: 'number' }),
    isCustomFee: boolean('is_custom_fee').default(false),
    earlyBirdTotal: numeric('early_bird_total'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    hxEntityId: bigint('hx_entity_id', { mode: 'number' }),
    customFeeLabel: jsonb('custom_fee_label'),
    feeLevel: programFeeLevel('fee_level'),
    pricingModelType: productFeePriceModel('pricing_model_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenant: bigint({ mode: 'number' }).notNull(),
    depositTotal: numeric('deposit_total'),
    isDepositEnabled: boolean('is_deposit_enabled').default(false),
  },
  (table) => [
    foreignKey({
      columns: [table.productFeeSettingId],
      foreignColumns: [orgProductFeeConfig.id],
      name: 'org_product_fee_level_config_product_fee_setting_id_fkey',
    }),
    foreignKey({
      columns: [table.tenant],
      foreignColumns: [tenant.id],
      name: 'org_product_fee_level_config_tenant_fkey',
    }),
  ],
);

export const orgProductTeacher = pgTable(
  'org_product_teacher',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'org_product_teacher_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationProductId: bigint('organization_product_id', {
      mode: 'number',
    }),
    ttpCertificationType: ttpCertificationTypes('ttp_certification_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    isActive: boolean('is_active').default(true),
  },
  (table) => [
    index('idx_org_product_teacher_multi_column_index').using(
      'btree',
      table.tenantId.asc().nullsLast().op('int8_ops'),
      table.userId.asc().nullsLast().op('int8_ops'),
      table.organizationId.asc().nullsLast().op('int8_ops'),
      table.organizationProductId.asc().nullsLast().op('int8_ops'),
    ),
    index('idx_org_product_teacher_user_id').using(
      'btree',
      table.userId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'org_product_teacher_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationProductId],
      foreignColumns: [orgProduct.id],
      name: 'org_product_teacher_organization_product_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'org_product_teacher_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'org_product_teacher_user_id_fkey',
    }),
  ],
);

export const pafSubmissionRule = pgTable('paf_submission_rule', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
    name: 'paf_submission_rule_id_seq',
    startWith: 1,
    increment: 1,
    minValue: 1,
    maxValue: 9223372036854775807,
    cache: 1,
  }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow()
    .notNull(),
  name: jsonb(),
  key: text(),
});

export const participantReassignmentHistory = pgTable(
  'participant_reassignment_history',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'participant_reassignment_history_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromParticipantId: bigint('from_participant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromProgramId: bigint('from_program_id', { mode: 'number' }).notNull(),
    participantCode: text('participant_code'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    raisedByUserId: bigint('raised_by_user_id', { mode: 'number' }),
    reasonForTransfer: text('reason_for_transfer'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toParticipantId: bigint('to_participant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toProgramId: bigint('to_program_id', { mode: 'number' }),
    transferStatus: transferStatus('transfer_status'),
    updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' }),
    reasonForRejection: text('reason_for_rejection'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    fromProgramCode: text('from_program_code'),
    toProgramCode: text('to_program_code'),
    fromCourseAccommodationFee: numeric('from_course_accommodation_fee'),
    fromCourseExpenseFee: numeric('from_course_expense_fee'),
    fromCourseOrganizationFee: numeric('from_course_organization_fee'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromCourseProgramAccommodationId: bigint(
      'from_course_program_accommodation_id',
      { mode: 'number' },
    ),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromCourseProgramFeeLevelId: bigint('from_course_program_fee_level_id', {
      mode: 'number',
    }),
    fromCourseTotalFee: numeric('from_course_total_fee'),
    toCourseAccommodationFee: numeric('to_course_accommodation_fee'),
    toCourseExpenseFee: numeric('to_course_expense_fee'),
    toCourseOrganizationFee: numeric('to_course_organization_fee'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toCourseProgramAccommodationId: bigint(
      'to_course_program_accommodation_id',
      { mode: 'number' },
    ),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toCourseProgramFeeLevelId: bigint('to_course_program_fee_level_id', {
      mode: 'number',
    }),
    toCourseTotalFee: numeric('to_course_total_fee'),
    isDiscountCodeUsed: boolean('is_discount_code_used')
      .default(false)
      .notNull(),
    isEarlyBirdUsed: boolean('is_early_bird_used').default(false).notNull(),
    organizationDiscountAmount: numeric('organization_discount_amount'),
    accommodationDiscountAmount: numeric('accommodation_discount_amount'),
    discountDescription: text('discount_description'),
    discountedAmount: numeric('discounted_amount'),
    expenseDiscountAmount: numeric('expense_discount_amount'),
  },
  (table) => [
    foreignKey({
      columns: [table.fromCourseProgramAccommodationId],
      foreignColumns: [programAccommodation.id],
      name: 'participant_reassignment_hist_from_course_program_accommod_fkey',
    }),
    foreignKey({
      columns: [table.fromCourseProgramFeeLevelId],
      foreignColumns: [programFee.id],
      name: 'participant_reassignment_hist_from_course_program_fee_leve_fkey',
    }),
    foreignKey({
      columns: [table.toCourseProgramAccommodationId],
      foreignColumns: [programAccommodation.id],
      name: 'participant_reassignment_hist_to_course_program_accommodat_fkey',
    }),
    foreignKey({
      columns: [table.toCourseProgramFeeLevelId],
      foreignColumns: [programFee.id],
      name: 'participant_reassignment_hist_to_course_program_fee_level__fkey',
    }),
    foreignKey({
      columns: [table.approvedByUserId],
      foreignColumns: [user.id],
      name: 'participant_reassignment_history_approved_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.fromParticipantId],
      foreignColumns: [programParticipant.id],
      name: 'participant_reassignment_history_from_participant_id_fkey',
    }),
    foreignKey({
      columns: [table.fromProgramId],
      foreignColumns: [program.id],
      name: 'participant_reassignment_history_from_program_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'participant_reassignment_history_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.raisedByUserId],
      foreignColumns: [user.id],
      name: 'participant_reassignment_history_raised_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'participant_reassignment_history_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.toParticipantId],
      foreignColumns: [programParticipant.id],
      name: 'participant_reassignment_history_to_participant_id_fkey',
    }),
    foreignKey({
      columns: [table.toProgramId],
      foreignColumns: [program.id],
      name: 'participant_reassignment_history_to_program_id_fkey',
    }),
    pgPolicy('Enable update for authenticated users only', {
      as: 'permissive',
      for: 'update',
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
    pgPolicy('Enable read access for anon users', {
      as: 'permissive',
      for: 'select',
      to: ['anon'],
    }),
    pgPolicy('Enable raed access based on user role', {
      as: 'permissive',
      for: 'select',
      to: ['authenticated'],
    }),
    pgPolicy('Enable insert for authenticated users only', {
      as: 'permissive',
      for: 'insert',
      to: ['authenticated'],
    }),
  ],
);

export const programContactInfo = pgTable(
  'program_contact_info',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_contact_info_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    contactName: text('contact_name'),
    contactEmail: text('contact_email'),
    contactNumber: text('contact_number'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    index('idx_program_contact_info_program_id').using(
      'btree',
      table.programId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_contact_info_program_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_contact_info_tenant_id_fkey',
    }),
  ],
);

export const participantRefundHistory = pgTable(
  'participant_refund_history',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'participant_refund_history_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantId: bigint('participant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    requestedByUserId: bigint('requested_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
    refundStatus: refundStatus('refund_status').notNull(),
    organizationFee: numeric('organization_fee').notNull(),
    accommodationFee: numeric('accommodation_fee').notNull(),
    expenseFee: numeric('expense_fee'),
    approvedOrganizationFee: numeric('approved_organization_fee'),
    approvedAccommodationFee: numeric('approved_accommodation_fee'),
    approvedExpenseFee: numeric('approved_expense_fee'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantTransactionId: bigint('participant_transaction_id', {
      mode: 'number',
    }).notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    paymentMethodId: bigint('payment_method_id', { mode: 'number' }),
    cashDetails: text('cash_details'),
    bankName: text('bank_name'),
    chequeNumber: text('cheque_number'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    refundTransactionId: bigint('refund_transaction_id', { mode: 'number' }),
    paymentTransactionId: text('payment_transaction_id'),
    paymentReceiptUrl: text('payment_receipt_url'),
    paymentReceiptFileName: text('payment_receipt_file_name'),
    approvedAmount: numeric('approved_amount'),
    requestedAmount: numeric('requested_amount').notNull(),
    approveOrRejectRefundRemarks: text('approve_or_reject_refund_remarks'),
    attendanceStatus:
      participantAttendanceStatus('attendance_status').notNull(),
    requestRefundRemarks: text('request_refund_remarks'),
    eventParticipantsAmountBreakdown: jsonb(
      'event_participants_amount_breakdown',
    ).array(),
  },
  (table) => [
    foreignKey({
      columns: [table.approvedByUserId],
      foreignColumns: [user.id],
      name: 'participant_refund_history_approved_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'participant_refund_history_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.participantId],
      foreignColumns: [programParticipant.id],
      name: 'participant_refund_history_participant_id_fkey',
    }),
    foreignKey({
      columns: [table.participantTransactionId],
      foreignColumns: [programParticipantTransaction.id],
      name: 'participant_refund_history_participant_transaction_id_fkey',
    }),
    foreignKey({
      columns: [table.paymentMethodId],
      foreignColumns: [paymentMethod.id],
      name: 'participant_refund_history_payment_method_id_fkey',
    }),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'participant_refund_history_program_id_fkey',
    }),
    foreignKey({
      columns: [table.refundTransactionId],
      foreignColumns: [programParticipantTransaction.id],
      name: 'participant_refund_history_refund_transaction_id_fkey',
    }),
    foreignKey({
      columns: [table.requestedByUserId],
      foreignColumns: [user.id],
      name: 'participant_refund_history_requested_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'participant_refund_history_tenant_id_fkey',
    }),
    pgPolicy('Enable update for authenticated users only', {
      as: 'permissive',
      for: 'update',
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
    pgPolicy('Enable read access for anon users', {
      as: 'permissive',
      for: 'select',
      to: ['anon'],
    }),
    pgPolicy('Enable read access based on user role', {
      as: 'permissive',
      for: 'select',
      to: ['authenticated'],
    }),
    pgPolicy('Enable insert for authenticated users only', {
      as: 'permissive',
      for: 'insert',
      to: ['authenticated'],
    }),
  ],
);

export const participantTransactionHistoryLog = pgTable(
  'participant_transaction_history_log',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'participant_transaction_history_log_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantTransactionId: bigint('participant_transaction_id', {
      mode: 'number',
    }).notNull(),
    isUpdatedBySystem: boolean('is_updated_by_system').default(false).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    modifiedByUserId: bigint('modified_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantId: bigint('participant_id', { mode: 'number' }).notNull(),
    participantCode: text('participant_code').notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    transactionLog: jsonb('transaction_log').array().notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.modifiedByUserId],
      foreignColumns: [user.id],
      name: 'participant_transaction_history_log_modified_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'participant_transaction_history_log_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.participantId],
      foreignColumns: [programParticipant.id],
      name: 'participant_transaction_history_log_participant_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'participant_transaction_history_log_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.participantTransactionId],
      foreignColumns: [programParticipantTransaction.id],
      name: 'participant_transaction_history_participant_transaction_id_fkey',
    }),
    unique('participant_transaction_history_log_id_key').on(table.id),
  ],
);

export const pathfinderflexbaselogs = pgTable('pathfinderflexbaselogs', {});

export const pathfindertransportdb = pgTable('pathfindertransportdb', {});

export const productTag = pgTable(
  'product_tag',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'product_tag_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tagId: bigint('tag_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    productId: bigint('product_id', { mode: 'number' }),
    isPrimaryTag: boolean('is_primary_tag'),
  },
  (table) => [
    foreignKey({
      columns: [table.productId],
      foreignColumns: [product.id],
      name: 'product_tag_product_id_fkey',
    }),
    foreignKey({
      columns: [table.tagId],
      foreignColumns: [tag.id],
      name: 'product_tag_tag_id_fkey',
    }),
  ],
);

export const programAccommodation = pgTable(
  'program_accommodation',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_accommodation_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: jsonb(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    accommodationTypeId: bigint('accommodation_type_id', { mode: 'number' }),
    noOfResidentialSpots: numeric('no_of_residential_spots'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    tax: doublePrecision(),
    total: numeric(),
    subTotal: numeric('sub_total'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    isDeleted: boolean('is_deleted').default(false),
    bookedSlots: numeric('booked_slots').default('0'),
    sequenceNumber: smallint('sequence_number')
      .default(sql`'1'`)
      .notNull(),
    sortOrder: smallint('sort_order').notNull(),
    uniqueId: uuid('unique_id').defaultRandom().notNull(),
  },
  (table) => [
    index('idx_program_accommodation_program_id').using(
      'btree',
      table.programId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.accommodationTypeId],
      foreignColumns: [accommodationType.id],
      name: 'program_accommodation_accommodation_type_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_accommodation_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'public_program_accommodation_program_id_fkey',
    }),
  ],
);

export const programFee = pgTable(
  'program_fee',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_fee_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    feeLevel: programFeeLevel('fee_level'),
    isEnable: boolean('is_enable'),
    total: numeric(),
    subTotal: numeric('sub_total'),
    tax: numeric(),
    earlyBirdTotal: numeric('early_bird_total'),
    earlyBirdSubTotal: numeric('early_bird_sub_total'),
    earlyBirdTax: numeric('early_bird_tax'),
    isCustomFee: boolean('is_custom_fee'),
    customFeeLabel: jsonb('custom_fee_label'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    isDeleted: boolean('is_deleted').default(false),
    feeLevelDescription: jsonb('fee_level_description'),
    maxCapacity: numeric('max_capacity'),
    bookedSlots: numeric('booked_slots').default('0'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    orgProductFeeLevelConfigId: bigint('org_product_fee_level_config_id', {
      mode: 'number',
    }),
    sequenceNumber: smallint('sequence_number')
      .default(sql`'1'`)
      .notNull(),
    sortOrder: smallint('sort_order').notNull(),
    uniqueId: uuid('unique_id').defaultRandom().notNull(),
  },
  (table) => [
    index('idx_program_fee_program_id').using(
      'btree',
      table.programId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.orgProductFeeLevelConfigId],
      foreignColumns: [orgProductFeeLevelConfig.id],
      name: 'program_fee_org_product_fee_level_config_id_fkey',
    }),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_fee_program_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_fee_tenant_id_fkey',
    }),
  ],
);

export const programLanguage = pgTable(
  'program_language',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_language_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    languageId: bigint('language_id', { mode: 'number' }),
    languageType: programLanguageType('language_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    index('idx_program_languages_program_id').using(
      'btree',
      table.programId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_language_program_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_language_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.languageId],
      foreignColumns: [orgLanguage.id],
      name: 'public_program_language_language_id_fkey',
    }),
  ],
);

export const programPafActivity = pgTable(
  'program_paf_activity',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_paf_activity_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programPafId: bigint('program_paf_id', { mode: 'number' }),
    changedStatus: programAccountingStatus('changed_status'),
    note: text(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.programPafId],
      foreignColumns: [programPaf.id],
      name: 'program_paf_activity_program_paf_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_paf_activity_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'program_paf_activity_user_id_fkey',
    }),
  ],
);

export const programPafExpense = pgTable(
  'program_paf_expense',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_paf_expense_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationPafExpenseCategoryId: bigint(
      'organization_paf_expense_category_id',
      { mode: 'number' },
    ),
    details: text(),
    receiptNumber: text('receipt_number'),
    purchaseDate: timestamp('purchase_date', {
      withTimezone: true,
      mode: 'string',
    }),
    amount: numeric(),
    isReimbursable: boolean('is_reimbursable'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    userName: text('user_name'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantVatConditionOptionId: bigint('tenant_vat_condition_option_id', {
      mode: 'number',
    }),
    vatTaxNumber: numeric('vat_tax_number'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantVatRateOptionId: bigint('tenant_vat_rate_option_id', {
      mode: 'number',
    }),
    userPhoneOfReimbursement: text('user_phone_of_reimbursement'),
    userAddressOfReimbursement: text('user_address_of_reimbursement'),
    userCustomFieldOfReimbursement: text('user_custom_field_of_reimbursement'),
    userEmailOfReimbursement: text('user_email_of_reimbursement'),
    isDeleted: boolean('is_deleted'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programPafId: bigint('program_paf_id', { mode: 'number' }),
    attachmentUrl: text('attachment_url'),
    vendorName: text('vendor_name'),
    attachmentUrlName: text('attachment_url_name'),
    expensePayerType: expensePayerType('expense_payer_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    paymentMethodId: bigint('payment_method_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.organizationPafExpenseCategoryId],
      foreignColumns: [orgPafExpenseCategory.id],
      name: 'program_paf_expense_organization_paf_expense_category_id_fkey',
    }),
    foreignKey({
      columns: [table.paymentMethodId],
      foreignColumns: [paymentMethod.id],
      name: 'program_paf_expense_payment_method_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_paf_expense_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantVatConditionOptionId],
      foreignColumns: [tenantVatConditionOption.id],
      name: 'program_paf_expense_tenant_vat_condition_option_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantVatRateOptionId],
      foreignColumns: [tenantVatRateOption.id],
      name: 'program_paf_expense_tenant_vat_rate_option_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'program_paf_expense_user_id_fkey',
    }),
    foreignKey({
      columns: [table.programPafId],
      foreignColumns: [programPaf.id],
      name: 'public_program_paf_expense_program_paf_id_fkey',
    }),
  ],
);

export const programPafRevenue = pgTable(
  'program_paf_revenue',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_paf_revenue_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    category: pafRevenueCategory(),
    amount: numeric(),
    date: timestamp({ withTimezone: true, mode: 'string' }),
    notes: text(),
    isDeleted: boolean('is_deleted'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programPafId: bigint('program_paf_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    transactionId: text('transaction_id'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    paymentMethodId: bigint('payment_method_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'program_paf_revenue_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.paymentMethodId],
      foreignColumns: [paymentMethod.id],
      name: 'program_paf_revenue_payment_method_id_fkey',
    }),
    foreignKey({
      columns: [table.programPafId],
      foreignColumns: [programPaf.id],
      name: 'program_paf_revenue_program_paf_id_fkey',
    }),
  ],
);

export const programParticipantDetails = pgTable(
  'program_participant_details',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_participant_details_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantId: bigint('participant_id', { mode: 'number' }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    specialConcernsForChild: text('special_concerns_for_child'),
    healthDetails: childHealthConditions('health_details').array().notNull(),
    prescriptionDetails: text('prescription_details'),
    allergiesDetails: text('allergies_details'),
    emergency1ContactPhone: text('emergency1_contact_phone'),
    emergency2ContactPhone: text('emergency2_contact_phone'),
    doctorContactPhone: text('doctor_contact_phone'),
    photoVideoAuthorizationAgreementStatus:
      photoVideoAuthorizationAgreementStatus(
        'photo_video_authorization_agreement_status',
      ),
    checkInTermsStatus: termsStatus('check_in_terms_status'),
    activitiesAndParticipantTermsStatus: termsStatus(
      'activities_and_participant_terms_status',
    ),
    liabilityMedicalReleaseTermsStatus: termsStatus(
      'liability_medical_release_terms_status',
    ),
    assignedPickUpNeeded: boolean('assigned_pick_up_needed'),
    assignedPersonFullName: text('assigned_person_full_name'),
    participantCode: text('participant_code'),
    otherHealthDetails: text('other_health_details'),
    doctorContactFullName: text('doctor_contact_full_name'),
    emergency1ContactFullName: text('emergency1_contact_full_name'),
    emergency2ContactFullName: text('emergency2_contact_full_name'),
    // TODO: failed to parse database type 'citext'
    doctorContactEmail: text('doctor_contact_email'),
    doctorContactCountryCode: text('doctor_contact_country_code'),
    emergency1ContactCountryCode: text('emergency1_contact_country_code'),
    emergency2ContactCountryCode: text('emergency2_contact_country_code'),
  },
  (table) => [
    foreignKey({
      columns: [table.participantId],
      foreignColumns: [programParticipant.id],
      name: 'child_program_participant_participant_id_fkey',
    }),
  ],
);

export const registrationEmailDeliveryLog = pgTable(
  'registration_email_delivery_log',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'registration_email_delivery_log_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    type: text(),
    source: text(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantRegistrationId: bigint('participant_registration_id', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    hxPkey: bigint('hx_pkey', { mode: 'number' }),
    modifiedAt: timestamp('modified_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    deliveryStatus: text('delivery_status'),
    deliveryTimeStamp: timestamp('delivery_time_stamp', {
      withTimezone: true,
      mode: 'string',
    }),
    openTimeStamp: timestamp('open_time_stamp', {
      withTimezone: true,
      mode: 'string',
    }),
    participantCode: text('participant_code'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programParticipantEmailScheduledId: bigint(
      'program_participant_email_scheduled_id',
      { mode: 'number' },
    ),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programParticipantsScheduledEmailId: bigint(
      'program_participants_scheduled_email_id',
      { mode: 'number' },
    ),
  },
  (table) => [
    foreignKey({
      columns: [table.programParticipantEmailScheduledId],
      foreignColumns: [programParticipantsScheduledEmails.id],
      name: 'registration_email_delivery_l_program_participant_email_sc_fkey',
    }),
    foreignKey({
      columns: [table.programParticipantsScheduledEmailId],
      foreignColumns: [programParticipantsScheduledEmails.id],
      name: 'registration_email_delivery_l_program_participants_schedul_fkey',
    }),
    foreignKey({
      columns: [table.participantRegistrationId],
      foreignColumns: [programParticipant.id],
      name: 'registration_email_delivery_log_participant_registration_id_fke',
    }),
    unique('registration_email_delivery_logs_hx_pkey_key').on(table.hxPkey),
  ],
);

export const programParticipantsScheduledEmails = pgTable(
  'program_participants_scheduled_emails',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_participants_scheduled_emails_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    fromEmail: text('from_email'),
    replyToEmail: text('reply_to_email'),
    subject: jsonb(),
    emailBodyLink: jsonb('email_body_link'),
    testEmail: text('test_email'),
    sendType: sendType('send_type'),
    scheduledDateAndTime: timestamp('scheduled_date_and_time', {
      withTimezone: true,
      mode: 'string',
    }),
    sendBeforeDuration: json('send_before_duration'),
    status: emailToParticipantsStatus(),
    receipentFilterType: receipentFilterType('receipent_filter_type'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    orgProductId: bigint('org_product_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    messageQueueId: text('message_queue_id').array(),
    registrationDate: timestamp('registration_date', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantIds: bigint('participant_ids', { mode: 'number' }).array(),
    filtersForParticipantsMeetingSpecificCriteria: jsonb(
      'filters_for_participants_meeting_specific_criteria',
    ),
    emailType: participantsScheduledEmailType('email_type'),
  },
  (table) => [
    foreignKey({
      columns: [table.createdByUserId],
      foreignColumns: [user.id],
      name: 'program_participants_scheduled_emails_created_by_user_id_fkey',
    }),
    foreignKey({
      columns: [table.orgProductId],
      foreignColumns: [orgProduct.id],
      name: 'program_participants_scheduled_emails_org_product_id_fkey',
    }),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'program_participants_scheduled_emails_organization_id_fkey',
    }),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_participants_scheduled_emails_program_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_participants_scheduled_emails_tenant_id_fkey',
    }),
  ],
);

export const programQueueTasks = pgTable(
  'program_queue_tasks',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_queue_tasks_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    queueId: text('queue_id'),
    queueType: programQueueType('queue_type'),
    queueStatus: queueStatus('queue_status'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    unixTimeStamp: bigint('unix_time_stamp', { mode: 'number' }),
  },
  (table) => [
    index('idx_program_queue_tasks_program_status_type').using(
      'btree',
      table.programId.asc().nullsLast().op('enum_ops'),
      table.queueStatus.asc().nullsLast().op('int8_ops'),
      table.queueType.asc().nullsLast().op('enum_ops'),
    ),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_queue_tasks_program_id_fkey',
    }),
  ],
);

export const programSchedule = pgTable(
  'program_schedule',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'program_schedule_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    startTime: timestamp('start_time', { withTimezone: true, mode: 'string' }),
    endTime: timestamp('end_time', { withTimezone: true, mode: 'string' }),
    programScheduleName: text('program_schedule_name'),
    sortOrder: numeric('sort_order'),
    scheduleType: programScheduleType('schedule_type'),
    eventCode: text('event_code'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
  },
  (table) => [
    index('idx_program_schedule_program_id').using(
      'btree',
      table.programId.asc().nullsLast().op('int8_ops'),
    ),
    foreignKey({
      columns: [table.programId],
      foreignColumns: [program.id],
      name: 'program_schedule_program_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'program_schedule_tenant_id_fkey',
    }),
  ],
);

export const role = pgTable(
  'role',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'role_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    code: text().notNull(),
    name: text(),
    description: text(),
  },
  (table) => [unique('role_code_key').on(table.code)],
);

export const rootProduct = pgTable(
  'root_product',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'root_product_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    name: jsonb(),
    level: rootProductLevel(),
    hasSudarshanKriyaIntiation: boolean('has_sudarshan_kriya_intiation'),
    minAgeLimit: smallint('min_age_limit'),
    maxAgeLimit: smallint('max_age_limit'),
    description: jsonb(),
    duration: smallint(),
    eligibilityCriteriaText: jsonb('eligibility_criteria_text'),
    status: productStatus().default('PENDING'),
    isProgramApprovalRequired: boolean('is_program_approval_required'),
    isProductAgeLimitEditable: boolean('is_product_age_limit_editable'),
    healthPrivacyPolicy: jsonb('health_privacy_policy'),
    printablePolicy: jsonb('printable_policy'),
    privacyPolicy: jsonb('privacy_policy'),
    refundPolicy: jsonb('refund_policy'),
    userAgreement: jsonb('user_agreement'),
    waiverOfLiabilityRiskAndIndemnityAgreement: jsonb(
      'waiver_of_liability_risk_and_indemnity_agreement',
    ),
    medicalInformationFormDescription: jsonb(
      'medical_information_form_description',
    ),
    code: text(),
  },
  (table) => [unique('root_product_code_key').on(table.code)],
);

export const rootProductTeacher = pgTable(
  'root_product_teacher',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'root_product_teacher_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    rootProductId: bigint('root_product_id', { mode: 'number' }),
    ttpCertificationType: ttpCertificationTypes('ttp_certification_type'),
  },
  (table) => [
    foreignKey({
      columns: [table.rootProductId],
      foreignColumns: [rootProduct.id],
      name: 'root_product_teacher_root_product_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'root_product_teacher_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'root_product_teacher_user_id_fkey',
    }),
  ],
);

export const schemaMigrations = pgTable('schema_migrations', {
  version: varchar({ length: 128 }).primaryKey().notNull(),
});

export const syncSettingLog = pgTable(
  'sync_setting_log',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'sync_setting_log_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    countryCode: text('country_code'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    status: syncSettingStatus(),
    errorMessage: text('error_message'),
    startedAt: timestamp('started_at', {
      withTimezone: true,
      mode: 'string',
    }).defaultNow(),
    endedAt: timestamp('ended_at', { withTimezone: true, mode: 'string' }),
    harId: text('har_id'),
    source: dataMigrationSourceType().default('HARMONY'),
    messageId: text('message_id'),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'sync_setting_log_tenant_id_fkey',
    }),
  ],
);

export const tag = pgTable('tag', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
    name: 'tag_id_seq',
    startWith: 1,
    increment: 1,
    minValue: 1,
    maxValue: 9223372036854775807,
    cache: 1,
  }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow()
    .notNull(),
  name: jsonb(),
});

export const tenantCountry = pgTable(
  'tenant_country',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'tenant_country_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    countryId: bigint('country_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.countryId],
      foreignColumns: [country.id],
      name: 'tenant_country_country_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'tenant_country_tenant_id_fkey',
    }),
  ],
);

export const tenantVatConditionOption = pgTable(
  'tenant_vat_condition_option',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'tenant_vat_condition_option_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    label: jsonb(),
    value: text(),
    description: jsonb(),
    isReserved: boolean('is_reserved'),
    isEnabled: boolean('is_enabled'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'tenant_vat_condition_option_tenant_id_fkey',
    }),
  ],
);

export const tenantVatRateOption = pgTable(
  'tenant_vat_rate_option',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'tenant_vat_rate_option_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    label: text(),
    value: text(),
    description: jsonb(),
    sortOrder: numeric('sort_order'),
    isReserved: boolean('is_reserved'),
    isEnabled: boolean('is_enabled'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'tenant_vat_rate_option_tenant_id_fkey',
    }),
  ],
);

export const timeZone = pgTable('time_zone', {
  zoneName: varchar('zone_name', { length: 35 }),
  countryCode: char('country_code', { length: 2 }),
  abbreviation: varchar({ length: 6 }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  timeStart: bigint('time_start', { mode: 'number' }),
  gmtOffset: integer('gmt_offset'),
  dst: char({ length: 1 }),
});

export const userBrowserHistory = pgTable(
  'user_browser_history',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'user_browser_history_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }).notNull(),
    key: text().notNull(),
    value: text().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'public_user_browser_history_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'user_browser_history_user_id_fkey',
    }),
  ],
);

export const userDataPreference = pgTable(
  'user_data_preference',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'user_data_preference_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }).notNull(),
    courseTableColumnList: jsonb('course_table_column_list'),
    discountTableColumnList: jsonb('discount_table_column_list'),
    participantTableColumnList: jsonb('participant_table_column_list'),
    transferParticipantTableColumnList: jsonb(
      'transfer_participant_table_column_list',
    ),
    refundTableColumnList: jsonb('refund_table_column_list'),
    eventDiscountTableColumnList: jsonb('event_discount_table_column_list'),
    allEventsTableColumnList: jsonb('all_events_table_column_list'),
    instanceEventsTableColumnList: jsonb('instance_events_table_column_list'),
    repeatEventsTableColumnList: jsonb('repeat_events_table_column_list'),
    eventRefundTableColumnList: jsonb('event_refund_table_column_list'),
    courseAdditionalSaleColumnList: jsonb('course_additional_sale_column_list'),
    eventAdditionalSaleColumnList: jsonb('event_additional_sale_column_list'),
    eventParticipantFreeGroupTableColumnList: jsonb(
      'event_participant_free_group_table_column_list',
    ),
    eventParticipantFreeSingleTableColumnList: jsonb(
      'event_participant_free_single_table_column_list',
    ),
    eventParticipantFreeTicketTableColumnList: jsonb(
      'event_participant_free_ticket_table_column_list',
    ),
    eventParticipantPaidGroupTableColumnList: jsonb(
      'event_participant_paid_group_table_column_list',
    ),
    eventParticipantPaidSingleTableColumnList: jsonb(
      'event_participant_paid_single_table_column_list',
    ),
    eventParticipantPaidTicketTableColumnList: jsonb(
      'event_participant_paid_ticket_table_column_list',
    ),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'public_user_data_preference_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'public_user_data_preference_user_id_fkey',
    }),
    unique('user_data_preference_user_id_key').on(table.userId),
  ],
);

export const userEmailHistoryLog = pgTable(
  'user_email_history_log',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'user_email_history_log_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }).notNull(),
    oldEmail: text('old_email').notNull(),
    newEmail: text('new_email').notNull(),
    changedAt: timestamp('changed_at', { mode: 'string' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'user_email_history_log_user_id_fkey',
    }),
  ],
);

export const userEmailInvitationLog = pgTable(
  'user_email_invitation_log',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'user_email_invitation_log_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    emailType: emailTypeEnum('email_type'),
    dynamicFields: jsonb('dynamic_fields'),
    sentAt: timestamp('sent_at', { mode: 'string' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'user_email_invitation_log_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'user_email_invitation_log_user_id_fkey',
    }),
  ],
);

export const userPreference = pgTable(
  'user_preference',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'user_preference_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    preferences: jsonb(),
    communicationPreferences: jsonb('communication_preferences'),
    isParticipantTransferRulesChecked: boolean(
      'is_participant_transfer_rules_checked',
    ).default(false),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'public_user_preference_user_id_fkey',
    }),
    unique('user_preference_user_id_key').on(table.userId),
  ],
);

export const userRole = pgTable(
  'user_role',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'user_role_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    roleId: bigint('role_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    isActive: boolean('is_active'),
    organizationId: integer('organization_id'),
  },
  (table) => [
    index('idx_user_role_multi_column_index').using(
      'btree',
      table.tenantId.asc().nullsLast().op('int4_ops'),
      table.userId.asc().nullsLast().op('int8_ops'),
      table.roleId.asc().nullsLast().op('int8_ops'),
      table.organizationId.asc().nullsLast().op('int4_ops'),
    ),
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organization.id],
      name: 'fk_user_role_organization',
    }),
    foreignKey({
      columns: [table.roleId],
      foreignColumns: [role.id],
      name: 'user_role_role_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'user_role_tenant_id_fkey',
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'user_role_user_id_fkey',
    }),
    unique('user_role_unique_constraint').on(
      table.userId,
      table.roleId,
      table.tenantId,
      table.organizationId,
    ),
  ],
);

export const userTeacher = pgTable(
  'user_teacher',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'user_teacher_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    image: text(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    userId: bigint('user_id', { mode: 'number' }),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: 'user_teacher_user_id_fkey',
    }),
  ],
);

export const venue = pgTable(
  'venue',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }).primaryKey().generatedByDefaultAsIdentity({
      name: 'venue_id_seq',
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 9223372036854775807,
      cache: 1,
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateId: bigint('state_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    cityId: bigint('city_id', { mode: 'number' }),
    // TODO: failed to parse database type 'citext'
    postalCode: text('postal_code'),
    // TODO: failed to parse database type 'citext'
    address: text('address'),
    name: text(),
    latitude: numeric(),
    longitude: numeric(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    centerId: bigint('center_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
    isDeleted: boolean('is_deleted').default(false),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.centerId],
      foreignColumns: [center.id],
      name: 'venue_center_id_fkey',
    }),
    foreignKey({
      columns: [table.cityId],
      foreignColumns: [city.id],
      name: 'venue_city_id_fkey',
    }),
    foreignKey({
      columns: [table.stateId],
      foreignColumns: [state.id],
      name: 'venue_state_id_fkey',
    }),
    foreignKey({
      columns: [table.tenantId],
      foreignColumns: [tenant.id],
      name: 'venue_tenant_id_fkey',
    }),
  ],
);
export const courseAdditionalSaleView = pgView('course_additional_sale_view', {
  // TODO: failed to parse database type 'citext'
  name: text('name'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }),
  registrationId: text('registration_id'),
  paymentTransactionStatus: participantPaymentStatus(
    'payment_transaction_status',
  ),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  tenantId: bigint('tenant_id', { mode: 'number' }),
  totalAmount: numeric('total_amount'),
  accommodationFee: numeric('accommodation_fee'),
  expenseFee: numeric('expense_fee'),
  organizationFee: numeric('organization_fee'),
  organizationTax: numeric('organization_tax'),
  expenseFeeTax: numeric('expense_fee_tax'),
  accommodationTax: numeric('accommodation_tax'),
  paymentMode: paymentMethodCode('payment_mode'),
  requestedDate: timestamp('requested_date', {
    withTimezone: true,
    mode: 'string',
  }),
  reasonForAdditionalSale: text('reason_for_additional_sale'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programParticipantId: bigint('program_participant_id', { mode: 'number' }),
  courseType: jsonb('course_type'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  courseTypeId: bigint('course_type_id', { mode: 'number' }),
  courseSubtitle: jsonb('course_subtitle'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  courseId: bigint('course_id', { mode: 'number' }),
  courseCode: text('course_code'),
  courseStartDate: timestamp('course_start_date', {
    withTimezone: true,
    mode: 'string',
  }),
  // TODO: failed to parse database type 'citext'
  cityName: text('city_name'),
  paymentTransactionId: text('payment_transaction_id'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationId: bigint('organization_id', { mode: 'number' }),
}).as(
  sql`SELECT DISTINCT ON (ppt.id) u.full_name AS name, ppt.id, ppt.participant_code AS registration_id, ppt.payment_transaction_status, ppt.tenant_id, ppt.total_amount, ppt.accommodation_fee, ppt.expense_fee, ppt.organization_fee, ppt.organization_tax, ppt.expense_fee_tax, ppt.accommodation_tax, pm.mode AS payment_mode, ppt.created_at AS requested_date, ppt.reason_for_additional_sale, pp.id AS program_participant_id, op.name AS course_type, op.id AS course_type_id, p.subtitle AS course_subtitle, p.id AS course_id, p.program_code AS course_code, p.start_date AS course_start_date, c.name AS city_name, ppt.payment_transaction_id, pp.organization_id FROM program_participant_transaction ppt JOIN program p ON ppt.program_id = p.id JOIN program_participant pp ON ppt.participant_code = pp.participant_code JOIN "user" u ON pp.user_id = u.id LEFT JOIN payment_method pm ON ppt.payment_method_id = pm.id JOIN org_product op ON p.organization_product_id = op.id JOIN city c ON p.city_id = c.id WHERE ppt.is_additional_sale = true AND p.category = 'COURSE'::product_category AND pp.is_deleted = false AND ((( SELECT get_accessible_course_ids() AS get_accessible_course_ids)) = 'null'::jsonb OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_course_ids())::bigint AS jsonb_array_elements_text)))`,
);

export const cxTeamProductMappingView = pgView('cx_team_product_mapping_view', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }),
  country: text(),
  productName: text('product_name'),
  harmonyIds: numeric('harmony_ids'),
}).as(
  sql`SELECT bhop.id, t.name AS country, p.name ->> 'en'::text AS product_name, bhop.har_course_type_ids AS harmony_ids FROM bx_har_org_product bhop, tenant t, org_product op, product p WHERE t.id = bhop.tenant_id AND bhop.bx_id = op.id AND op.product_id = p.id ORDER BY bhop.id`,
);

export const eventAdditionalSaleView = pgView('event_additional_sale_view', {
  // TODO: failed to parse database type 'citext'
  name: text('name'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }),
  registrationId: text('registration_id'),
  paymentTransactionStatus: participantPaymentStatus(
    'payment_transaction_status',
  ),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  tenantId: bigint('tenant_id', { mode: 'number' }),
  totalAmount: numeric('total_amount'),
  accommodationFee: numeric('accommodation_fee'),
  expenseFee: numeric('expense_fee'),
  organizationFee: numeric('organization_fee'),
  organizationTax: numeric('organization_tax'),
  expenseFeeTax: numeric('expense_fee_tax'),
  accommodationTax: numeric('accommodation_tax'),
  paymentMode: paymentMethodCode('payment_mode'),
  requestedDate: timestamp('requested_date', {
    withTimezone: true,
    mode: 'string',
  }),
  reasonForAdditionalSale: text('reason_for_additional_sale'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programParticipantId: bigint('program_participant_id', { mode: 'number' }),
  eventType: jsonb('event_type'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  eventTypeId: bigint('event_type_id', { mode: 'number' }),
  eventName: jsonb('event_name'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  eventId: bigint('event_id', { mode: 'number' }),
  eventCode: text('event_code'),
  eventStartDate: timestamp('event_start_date', {
    withTimezone: true,
    mode: 'string',
  }),
  // TODO: failed to parse database type 'citext'
  cityName: text('city_name'),
  paymentTransactionId: text('payment_transaction_id'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationId: bigint('organization_id', { mode: 'number' }),
}).as(
  sql`SELECT DISTINCT ON (ppt.id) u.full_name AS name, ppt.id, ppt.participant_code AS registration_id, ppt.payment_transaction_status, ppt.tenant_id, ppt.total_amount, ppt.accommodation_fee, ppt.expense_fee, ppt.organization_fee, ppt.organization_tax, ppt.expense_fee_tax, ppt.accommodation_tax, pm.mode AS payment_mode, ppt.created_at AS requested_date, ppt.reason_for_additional_sale, pp.id AS program_participant_id, op.name AS event_type, op.id AS event_type_id, p.event_name, p.id AS event_id, p.program_code AS event_code, p.start_date AS event_start_date, c.name AS city_name, ppt.payment_transaction_id, pp.organization_id FROM program_participant_transaction ppt JOIN program p ON ppt.program_id = p.id JOIN program_participant pp ON ppt.participant_code = pp.participant_code JOIN "user" u ON pp.user_id = u.id LEFT JOIN payment_method pm ON ppt.payment_method_id = pm.id JOIN org_product op ON p.organization_product_id = op.id JOIN city c ON p.city_id = c.id WHERE ppt.is_additional_sale = true AND p.category = 'EVENT'::product_category AND ((( SELECT get_accessible_event_ids() AS get_accessible_event_ids)) = 'null'::jsonb OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_event_ids())::bigint AS jsonb_array_elements_text)))`,
);

export const eventView = pgView('event_view', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  countryId: bigint('country_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationId: bigint('organization_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  venueId: bigint('venue_id', { mode: 'number' }),
  detailsPageUrl: text('details_page_url'),
  registrationUrl: text('registration_url'),
  programCode: text('program_code'),
  programDescription: jsonb('program_description'),
  emailNotes: jsonb('email_notes'),
  programNotes: jsonb('program_notes'),
  isEarlyBirdEnabled: boolean('is_early_bird_enabled'),
  status: programStatus(),
  isResidentialProgram: boolean('is_residential_program'),
  accommodationFeePaymentMode: paymentMode('accommodation_fee_payment_mode'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  stateId: bigint('state_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  cityId: bigint('city_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  centerId: bigint('center_id', { mode: 'number' }),
  createdDate: timestamp('created_date', {
    withTimezone: true,
    mode: 'string',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
  approvedDate: timestamp('approved_date', {
    withTimezone: true,
    mode: 'string',
  }),
  modifiedDate: timestamp('modified_date', {
    withTimezone: true,
    mode: 'string',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  lastModifiedByUserId: bigint('last_modified_by_user_id', { mode: 'number' }),
  isGeoRestrictionApplicable: boolean('is_geo_restriction_applicable'),
  registrationAllowedCountries: text('registration_allowed_countries'),
  bccRegistrationConfirmationEmailIds: text(
    'bcc_registration_confirmation_email_ids',
  ),
  disableBankTransferPaylater: boolean('disable_bank_transfer_paylater'),
  earlyBirdCutOffPeriod: numeric('early_bird_cut_off_period'),
  hourFormat: hourFormat('hour_format'),
  endDate: timestamp('end_date', { withTimezone: true, mode: 'string' }),
  startDate: timestamp('start_date', { withTimezone: true, mode: 'string' }),
  isLanguageTranslationForParticipants: boolean(
    'is_language_translation_for_participants',
  ),
  isRegistrationRequired: boolean('is_registration_required'),
  maxCapacity: numeric('max_capacity'),
  onlineUrl: text('online_url'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  timeZoneId: bigint('time_zone_id', { mode: 'number' }),
  visibility: programVisibility(),
  programAccountingStatus: programAccountingStatus('program_accounting_status'),
  programAccountingRejectionFeedback: text(
    'program_accounting_rejection_feedback',
  ),
  programAccountingModifiedAt: timestamp('program_accounting_modified_at', {
    withTimezone: true,
    mode: 'string',
  }),
  revenue: numeric(),
  totalParticipantCount: numeric('total_participant_count'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationProductId: bigint('organization_product_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  tenantId: bigint('tenant_id', { mode: 'number' }),
  cancelledParticipantRevenue: numeric('cancelled_participant_revenue'),
  isQuestionsForRoommateSnoringEnabled: boolean(
    'is_questions_for_roommate_snoring_enabled',
  ),
  isQuestionsForSnoreEnabled: boolean('is_questions_for_snore_enabled'),
  expenseFeePaymentMode: paymentMode('expense_fee_payment_mode'),
  expenseAmount: numeric('expense_amount'),
  isVisitorTaxCollected: boolean('is_visitor_tax_collected'),
  isFoodFeeCollected: boolean('is_food_fee_collected'),
  visitorTaxTotalAmount: numeric('visitor_tax_total_amount'),
  visitorTaxDayCount: numeric('visitor_tax_day_count'),
  visitorTaxPerDay: numeric('visitor_tax_per_day'),
  foodFeeTotalAmount: numeric('food_fee_total_amount'),
  foodFeeDayCount: numeric('food_fee_day_count'),
  foodFeePerDay: numeric('food_fee_per_day'),
  foodFeeTax: doublePrecision('food_fee_tax'),
  expenseFeeTax: doublePrecision('expense_fee_tax'),
  expenseFeeSubTotal: doublePrecision('expense_fee_sub_total'),
  foodFeeSubTotal: doublePrecision('food_fee_sub_total'),
  participantCount: numeric('participant_count'),
  isRegistrationVia3RdParty: boolean('is_registration_via_3rd_party'),
  eventName: jsonb('event_name'),
  isCustomEventName: boolean('is_custom_event_name'),
  isFacilitatorNameDisplayed: boolean('is_facilitator_name_displayed'),
  isOnline: boolean('is_online'),
  facilitatorName: text('facilitator_name'),
  facilitatorLabel: jsonb('facilitator_label'),
  maxTicketsPerCustomer: numeric('max_tickets_per_customer'),
  isAllParticipantsInfoRequired: boolean('is_all_participants_info_required'),
  repeatType: programRepeatType('repeat_type'),
  repeatEndType: programRepeatEndType('repeat_end_type'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  occuranceCount: bigint('occurance_count', { mode: 'number' }),
  weeklyRepeatType: programWeeklyRepeatType('weekly_repeat_type'),
  repeatOnDays: programRepeatOnDays('repeat_on_days'),
  repeatOnWeeks: programRepeatOnWeeks('repeat_on_weeks'),
  isSameDayOfAllMonths: boolean('is_same_day_of_all_months'),
  isPaidProgram: boolean('is_paid_program'),
  feeLevelLabel: jsonb('fee_level_label'),
  rrule: text(),
  repeatEndDate: timestamp('repeat_end_date', {
    withTimezone: true,
    mode: 'string',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  parentId: bigint('parent_id', { mode: 'number' }),
  isDeleted: boolean('is_deleted'),
  oldStatus: programStatus('old_status'),
  offlineRevenue: numeric('offline_revenue'),
  isRegOffRepeatEvent: boolean('is_reg_off_repeat_event'),
  totalRevenue: numeric('total_revenue'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programOrganizerIds: bigint('program_organizer_ids', { mode: 'number' }),
  programOrganizerNames: text('program_organizer_names'),
  discountCode: text('discount_code'),
  discountCodePrivilege: privilegeType('discount_code_privilege'),
  registrationEndDate: timestamp('registration_end_date', {
    withTimezone: true,
    mode: 'string',
  }),
  registrationCutOffDays: smallint('registration_cut_off_days'),
}).as(
  sql`SELECT p.id, p.created_at, p.country_id, p.organization_id, p.venue_id, p.details_page_url, p.registration_url, p.program_code, p.program_description, p.email_notes, p.program_notes, p.is_early_bird_enabled, p.status, p.is_residential_program, p.accommodation_fee_payment_mode, p.state_id, p.city_id, p.center_id, p.created_date, p.created_by_user_id, p.approved_by_user_id, p.approved_date, p.modified_date, p.last_modified_by_user_id, p.is_geo_restriction_applicable, p.registration_allowed_countries, p.bcc_registration_confirmation_email_ids, p.disable_bank_transfer_paylater, p.early_bird_cut_off_period, p.hour_format, p.end_date, p.start_date, p.is_language_translation_for_participants, p.is_registration_required, p.max_capacity, p.online_url, p.time_zone_id, p.visibility, p.program_accounting_status, p.program_accounting_rejection_feedback, p.program_accounting_modified_at, p.revenue, p.total_participant_count, p.organization_product_id, p.tenant_id, p.cancelled_participant_revenue, p.is_questions_for_roommate_snoring_enabled, p.is_questions_for_snore_enabled, p.expense_fee_payment_mode, p.expense_amount, p.is_visitor_tax_collected, p.is_food_fee_collected, p.visitor_tax_total_amount, p.visitor_tax_day_count, p.visitor_tax_per_day, p.food_fee_total_amount, p.food_fee_day_count, p.food_fee_per_day, p.food_fee_tax, p.expense_fee_tax, p.expense_fee_sub_total, p.food_fee_sub_total, p.participant_count, p.is_registration_via_3rd_party, p.event_name, p.is_custom_event_name, p.is_facilitator_name_displayed, p.is_online, p.facilitator_name, p.facilitator_label, p.max_tickets_per_customer, p.is_all_participants_info_required, p.repeat_type, p.repeat_end_type, p.occurance_count, p.weekly_repeat_type, p.repeat_on_days, p.repeat_on_weeks, p.is_same_day_of_all_months, p.is_paid_program, p.fee_level_label, p.rrule, p.repeat_end_date, p.parent_id, p.is_deleted, p.old_status, CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(op.revenue_fields_list) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE((pp.offline_revenue ->> 'offline_revenue'::text)::numeric, 0::numeric) ELSE 0::numeric END AS offline_revenue, CASE WHEN p.is_registration_required = false AND p.repeat_type <> 'NEVER_REPEAT'::program_repeat_type THEN true ELSE false END AS is_reg_off_repeat_event, CASE WHEN o.include_canceled_participants_in_eaf = true THEN COALESCE(p.revenue, 0::numeric) + COALESCE(p.cancelled_participant_revenue, 0::numeric) ELSE COALESCE(p.revenue, 0::numeric) END + COALESCE( CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(op.revenue_fields_list) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN (pp.offline_revenue ->> 'offline_revenue'::text)::numeric ELSE 0::numeric END, 0::numeric) AS total_revenue, ARRAY( SELECT pa.user_id FROM program_admin pa WHERE pa.program_id = p.id AND pa.program_user_action = 'PROGRAM_ORGANIZER'::user_type) AS program_organizer_ids, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS organizer_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = p.id AND pa.program_user_action = 'PROGRAM_ORGANIZER'::user_type) AS program_organizer_names, ( SELECT d.discount_code FROM org_product_discount_code d WHERE d.organization_id = p.organization_id AND d.organization_product_id = p.organization_product_id AND (p.id = ANY (d.program_ids)) AND d.is_deleted = false LIMIT 1) AS discount_code, ( SELECT org_product_discount_code_config.privilege_type FROM org_product_discount_code_config WHERE org_product_discount_code_config.organization_id = p.organization_id AND org_product_discount_code_config.org_product_id = p.organization_product_id LIMIT 1) AS discount_code_privilege, p.registration_end_date, p.registration_cut_off_days FROM program p JOIN organization o ON p.organization_id = o.id LEFT JOIN org_paf op ON o.id = op.organization_id AND op.category = 'EVENT'::program_category LEFT JOIN program_paf pp ON p.id = pp.program_id LEFT JOIN org_tax_setting ot ON o.id = ot.organization_id LEFT JOIN org_product opd ON p.organization_product_id = opd.id WHERE p.category = 'EVENT'::product_category AND p.is_deleted = false AND ((( SELECT get_accessible_event_ids() AS accessible_event_ids)) = 'null'::jsonb OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_event_ids())::bigint AS jsonb_array_elements_text)))`,
);

export const hypopgListIndexes = pgView('hypopg_list_indexes', {
  // TODO: failed to parse database type 'oid'
  indexrelid: text('indexrelid'),
  indexName: text('index_name'),
  // TODO: failed to parse database type 'name'
  schemaName: text('schema_name'),
  // TODO: failed to parse database type 'name'
  tableName: text('table_name'),
  // TODO: failed to parse database type 'name'
  amName: text('am_name'),
}).as(
  sql`SELECT h.indexrelid, h.indexname AS index_name, n.nspname AS schema_name, COALESCE(c.relname, '<dropped>'::name) AS table_name, am.amname AS am_name FROM hypopg() h(indexname, indexrelid, indrelid, innatts, indisunique, indkey, indcollation, indclass, indoption, indexprs, indpred, amid) LEFT JOIN pg_class c ON c.oid = h.indrelid LEFT JOIN pg_namespace n ON n.oid = c.relnamespace LEFT JOIN pg_am am ON am.oid = h.amid`,
);

export const hypopgHiddenIndexes = pgView('hypopg_hidden_indexes', {
  // TODO: failed to parse database type 'oid'
  indexrelid: text('indexrelid'),
  // TODO: failed to parse database type 'name'
  indexName: text('index_name'),
  // TODO: failed to parse database type 'name'
  schemaName: text('schema_name'),
  // TODO: failed to parse database type 'name'
  tableName: text('table_name'),
  // TODO: failed to parse database type 'name'
  amName: text('am_name'),
  isHypo: boolean('is_hypo'),
}).as(
  sql`SELECT h.indexid AS indexrelid, i.relname AS index_name, n.nspname AS schema_name, t.relname AS table_name, m.amname AS am_name, false AS is_hypo FROM hypopg_hidden_indexes() h(indexid) JOIN pg_index x ON x.indexrelid = h.indexid JOIN pg_class i ON i.oid = h.indexid JOIN pg_namespace n ON n.oid = i.relnamespace JOIN pg_class t ON t.oid = x.indrelid JOIN pg_am m ON m.oid = i.relam UNION ALL SELECT hl.indexrelid, hl.index_name, hl.schema_name, hl.table_name, hl.am_name, true AS is_hypo FROM hypopg_hidden_indexes() hi(indexid) JOIN hypopg_list_indexes hl ON hl.indexrelid = hi.indexid ORDER BY 2`,
);

export const orgProductDiscountCodeEventView = pgView(
  'org_product_discount_code_event_view',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationProductId: bigint('organization_product_id', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programIds: bigint('program_ids', { mode: 'number' }),
    fromProgramStartDate: timestamp('from_program_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    toProgramStartDate: timestamp('to_program_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateIds: bigint('state_ids', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    cityIds: bigint('city_ids', { mode: 'number' }),
    description: text(),
    status: discountStatus(),
    numberOfUsageAllowed: numeric('number_of_usage_allowed'),
    activationDate: timestamp('activation_date', {
      withTimezone: true,
      mode: 'string',
    }),
    expirationDate: timestamp('expiration_date', {
      withTimezone: true,
      mode: 'string',
    }),
    discountType: discountType('discount_type'),
    discountInOrganizationFee: numeric('discount_in_organization_fee'),
    discountInExpenseFee: numeric('discount_in_expense_fee'),
    discountInAccommodationFee: numeric('discount_in_accommodation_fee'),
    totalDiscountFee: numeric('total_discount_fee'),
    discountCodeType: discountCodeType('discount_code_type'),
    discountCode: text('discount_code'),
    isDiscountAppliedOnEarlyBirdFee: boolean(
      'is_discount_applied_on_early_bird_fee',
    ),
    isDiscountAppliedOnFeeLevel: boolean('is_discount_applied_on_fee_level'),
    isDiscountCodeEnabledForSpecificEmails: boolean(
      'is_discount_code_enabled_for_specific_emails',
    ),
    emailsIdsToApplyDiscount: text('emails_ids_to_apply_discount'),
    category: productCategory(),
    noOfTimesUsed: numeric('no_of_times_used'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    requestedByUserId: bigint('requested_by_user_id', { mode: 'number' }),
    cityNames: text('city_names'),
    stateNames: text('state_names'),
    programCodes: text('program_codes'),
    isApplicantPersonallyInterviewed: boolean(
      'is_applicant_personally_interviewed',
    ),
    isRequested: boolean('is_requested'),
    isDeleted: boolean('is_deleted'),
    rejectedReason: text('rejected_reason'),
    discountInFoodFee: numeric('discount_in_food_fee'),
    discountInVisitorTax: numeric('discount_in_visitor_tax'),
    createdByUserRole: text('created_by_user_role'),
    isInternalDiscountCode: boolean('is_internal_discount_code'),
  },
).as(
  sql`SELECT p.id, p.created_at, p.organization_id, p.organization_product_id, p.program_ids, p.from_program_start_date, p.to_program_start_date, p.state_ids, p.city_ids, p.description, p.status, p.number_of_usage_allowed, p.activation_date, p.expiration_date, p.discount_type, p.discount_in_organization_fee, p.discount_in_expense_fee, p.discount_in_accommodation_fee, p.total_discount_fee, p.discount_code_type, p.discount_code, p.is_discount_applied_on_early_bird_fee, p.is_discount_applied_on_fee_level, p.is_discount_code_enabled_for_specific_emails, p.emails_ids_to_apply_discount, p.category, p.no_of_times_used, p.tenant_id, p.created_by_user_id, p.approved_by_user_id, p.requested_by_user_id, ( SELECT string_agg(c.name::text, ', '::text ORDER BY (c.name::text)) AS string_agg FROM city c WHERE c.id = ANY (p.city_ids)) AS city_names, ( SELECT string_agg(s.name::text, ', '::text ORDER BY (s.name::text)) AS string_agg FROM state s WHERE s.id = ANY (p.state_ids)) AS state_names, ( SELECT ARRAY( SELECT pr.program_code FROM program pr WHERE pr.id = ANY (p.program_ids) ORDER BY pr.program_code) AS "array") AS program_codes, p.is_applicant_personally_interviewed, p.is_requested, p.is_deleted, p.rejected_reason, p.discount_in_food_fee, p.discount_in_visitor_tax, p.created_by_user_role, p.is_internal_discount_code FROM org_product_discount_code p WHERE p.category = 'EVENT'::product_category AND (( SELECT get_accessible_event_discount_code_ids() = 'null'::jsonb) OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_event_discount_code_ids())::bigint AS jsonb_array_elements_text)))`,
);

export const orgProductDiscountCodeView = pgView(
  'org_product_discount_code_view',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationProductId: bigint('organization_product_id', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programIds: bigint('program_ids', { mode: 'number' }),
    fromProgramStartDate: timestamp('from_program_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    toProgramStartDate: timestamp('to_program_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    stateIds: bigint('state_ids', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    cityIds: bigint('city_ids', { mode: 'number' }),
    description: text(),
    status: discountStatus(),
    numberOfUsageAllowed: numeric('number_of_usage_allowed'),
    activationDate: timestamp('activation_date', {
      withTimezone: true,
      mode: 'string',
    }),
    expirationDate: timestamp('expiration_date', {
      withTimezone: true,
      mode: 'string',
    }),
    discountType: discountType('discount_type'),
    discountInOrganizationFee: numeric('discount_in_organization_fee'),
    discountInExpenseFee: numeric('discount_in_expense_fee'),
    discountInAccommodationFee: numeric('discount_in_accommodation_fee'),
    totalDiscountFee: numeric('total_discount_fee'),
    discountCodeType: discountCodeType('discount_code_type'),
    discountCode: text('discount_code'),
    isDiscountAppliedOnEarlyBirdFee: boolean(
      'is_discount_applied_on_early_bird_fee',
    ),
    isDiscountAppliedOnFeeLevel: boolean('is_discount_applied_on_fee_level'),
    isDiscountCodeEnabledForSpecificEmails: boolean(
      'is_discount_code_enabled_for_specific_emails',
    ),
    emailsIdsToApplyDiscount: text('emails_ids_to_apply_discount'),
    category: productCategory(),
    noOfTimesUsed: numeric('no_of_times_used'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    requestedByUserId: bigint('requested_by_user_id', { mode: 'number' }),
    cityNames: text('city_names'),
    stateNames: text('state_names'),
    programCodes: text('program_codes'),
    isApplicantPersonallyInterviewed: boolean(
      'is_applicant_personally_interviewed',
    ),
    isRequested: boolean('is_requested'),
    isDeleted: boolean('is_deleted'),
    rejectedReason: text('rejected_reason'),
    discountInFoodFee: numeric('discount_in_food_fee'),
    discountInVisitorTax: numeric('discount_in_visitor_tax'),
    createdByUserRole: text('created_by_user_role'),
    isInternalDiscountCode: boolean('is_internal_discount_code'),
  },
).as(
  sql`SELECT p.id, p.created_at, p.organization_id, p.organization_product_id, p.program_ids, p.from_program_start_date, p.to_program_start_date, p.state_ids, p.city_ids, p.description, p.status, p.number_of_usage_allowed, p.activation_date, p.expiration_date, p.discount_type, p.discount_in_organization_fee, p.discount_in_expense_fee, p.discount_in_accommodation_fee, p.total_discount_fee, p.discount_code_type, p.discount_code, p.is_discount_applied_on_early_bird_fee, p.is_discount_applied_on_fee_level, p.is_discount_code_enabled_for_specific_emails, p.emails_ids_to_apply_discount, p.category, p.no_of_times_used, p.tenant_id, p.created_by_user_id, p.approved_by_user_id, p.requested_by_user_id, ( SELECT string_agg(c.name::text, ', '::text ORDER BY c.name) AS string_agg FROM city c WHERE c.id = ANY (p.city_ids)) AS city_names, ( SELECT string_agg(s.name::text, ', '::text ORDER BY s.name) AS string_agg FROM state s WHERE s.id = ANY (p.state_ids)) AS state_names, ( SELECT ARRAY( SELECT pr.program_code FROM program pr WHERE pr.id = ANY (p.program_ids) ORDER BY pr.program_code) AS "array") AS program_codes, p.is_applicant_personally_interviewed, p.is_requested, p.is_deleted, p.rejected_reason, p.discount_in_food_fee, p.discount_in_visitor_tax, p.created_by_user_role, p.is_internal_discount_code FROM org_product_discount_code p WHERE p.category = 'COURSE'::product_category AND (( SELECT get_accessible_course_discount_code_ids() = 'null'::jsonb) OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_course_discount_code_ids())::bigint AS jsonb_array_elements_text)))`,
);

export const participantReassignmentHistoryView = pgView(
  'participant_reassignment_history_view',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromParticipantId: bigint('from_participant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromProgramId: bigint('from_program_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    courseTypeId: bigint('course_type_id', { mode: 'number' }),
    fromCourseStartDate: timestamp('from_course_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    toCourseStartDate: timestamp('to_course_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    fromCourseEndDate: timestamp('from_course_end_date', {
      withTimezone: true,
      mode: 'string',
    }),
    toCourseEndDate: timestamp('to_course_end_date', {
      withTimezone: true,
      mode: 'string',
    }),
    participantCode: text('participant_code'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    raisedByUserId: bigint('raised_by_user_id', { mode: 'number' }),
    reasonForTransfer: text('reason_for_transfer'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toParticipantId: bigint('to_participant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toProgramId: bigint('to_program_id', { mode: 'number' }),
    transferStatus: transferStatus('transfer_status'),
    updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' }),
    reasonForRejection: text('reason_for_rejection'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromCourseTypeId: bigint('from_course_type_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toCourseTypeId: bigint('to_course_type_id', { mode: 'number' }),
    fromCourseName: jsonb('from_course_name'),
    toCourseName: jsonb('to_course_name'),
    // TODO: failed to parse database type 'citext'
    raisedByUserName: text('raised_by_user_name'),
    // TODO: failed to parse database type 'citext'
    approvedByUserName: text('approved_by_user_name'),
    fromCourseTeachers: text('from_course_teachers'),
    toCourseTeachers: text('to_course_teachers'),
    fromCourseContactNames: text('from_course_contact_names'),
    toCourseContactNames: text('to_course_contact_names'),
    fromCourseContactEmails: text('from_course_contact_emails'),
    toCourseContactEmails: text('to_course_contact_emails'),
    fromCourseContactMobiles: text('from_course_contact_mobiles'),
    toCourseContactMobiles: text('to_course_contact_mobiles'),
    fromProgramCode: text('from_program_code'),
    toProgramCode: text('to_program_code'),
    // TODO: failed to parse database type 'citext'
    participantName: text('participant_name'),
    toCourseOrganizationFee: numeric('to_course_organization_fee'),
    fromCourseAccommodationFee: numeric('from_course_accommodation_fee'),
    toCourseAccommodationFee: numeric('to_course_accommodation_fee'),
    fromCourseExpenseFee: numeric('from_course_expense_fee'),
    toCourseExpenseFee: numeric('to_course_expense_fee'),
    fromCourseTotalFee: numeric('from_course_total_fee'),
    toCourseTotalFee: numeric('to_course_total_fee'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromCourseProgramFeeLevelId: bigint('from_course_program_fee_level_id', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toCourseProgramFeeLevelId: bigint('to_course_program_fee_level_id', {
      mode: 'number',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    fromCourseProgramAccommodationId: bigint(
      'from_course_program_accommodation_id',
      { mode: 'number' },
    ),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    toCourseProgramAccommodationId: bigint(
      'to_course_program_accommodation_id',
      { mode: 'number' },
    ),
    fromCourseOrganizationFee: numeric('from_course_organization_fee'),
  },
)
  .with({ securityInvoker: true })
  .as(
    sql`SELECT prh.id, prh.created_at, prh.approved_by_user_id, prh.from_participant_id, prh.from_program_id, prh.organization_id, prh.tenant_id, p_from.organization_product_id AS course_type_id, p_from.start_date AS from_course_start_date, p_to.start_date AS to_course_start_date, p_from.end_date AS from_course_end_date, p_to.end_date AS to_course_end_date, prh.participant_code, prh.raised_by_user_id, prh.reason_for_transfer, prh.to_participant_id, prh.to_program_id, prh.transfer_status, prh.updated_at, prh.reason_for_rejection, p_from.organization_product_id AS from_course_type_id, p_to.organization_product_id AS to_course_type_id, op_from.name AS from_course_name, op_to.name AS to_course_name, u_raised.full_name AS raised_by_user_name, u_approved.full_name AS approved_by_user_name, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS from_course_teachers FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = prh.from_program_id AND pa.program_user_action = 'TEACHER'::user_type) AS from_course_teachers, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS to_course_teachers FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = prh.to_program_id AND pa.program_user_action = 'TEACHER'::user_type) AS to_course_teachers, ( SELECT string_agg(pc.contact_name, ', '::text ORDER BY pc.contact_name) AS from_course_contact_names FROM program_contact_info pc WHERE pc.program_id = prh.from_program_id) AS from_course_contact_names, ( SELECT string_agg(pc.contact_name, ', '::text ORDER BY pc.contact_name) AS to_course_contact_names FROM program_contact_info pc WHERE pc.program_id = prh.to_program_id) AS to_course_contact_names, ( SELECT string_agg(pc.contact_email, ', '::text ORDER BY pc.contact_email) AS from_course_contact_emails FROM program_contact_info pc WHERE pc.program_id = prh.from_program_id) AS from_course_contact_emails, ( SELECT string_agg(pc.contact_email, ', '::text ORDER BY pc.contact_email) AS to_course_contact_emails FROM program_contact_info pc WHERE pc.program_id = prh.to_program_id) AS to_course_contact_emails, ( SELECT string_agg(pc.contact_number, ', '::text ORDER BY pc.contact_number) AS from_course_contact_mobiles FROM program_contact_info pc WHERE pc.program_id = prh.from_program_id) AS from_course_contact_mobiles, ( SELECT string_agg(pc.contact_number, ', '::text ORDER BY pc.contact_number) AS to_course_contact_mobiles FROM program_contact_info pc WHERE pc.program_id = prh.to_program_id) AS to_course_contact_mobiles, prh.from_program_code, prh.to_program_code, u_participant.full_name AS participant_name, prh.to_course_organization_fee, prh.from_course_accommodation_fee, prh.to_course_accommodation_fee, prh.from_course_expense_fee, prh.to_course_expense_fee, prh.from_course_total_fee, prh.to_course_total_fee, prh.from_course_program_fee_level_id, prh.to_course_program_fee_level_id, prh.from_course_program_accommodation_id, prh.to_course_program_accommodation_id, prh.from_course_organization_fee FROM participant_reassignment_history prh LEFT JOIN program p_from ON prh.from_program_id = p_from.id LEFT JOIN org_product op_from ON p_from.organization_product_id = op_from.id LEFT JOIN program p_to ON prh.to_program_id = p_to.id LEFT JOIN org_product op_to ON p_to.organization_product_id = op_to.id LEFT JOIN "user" u_raised ON prh.raised_by_user_id = u_raised.id LEFT JOIN "user" u_approved ON prh.approved_by_user_id = u_approved.id LEFT JOIN program_participant pp ON prh.from_participant_id = pp.id LEFT JOIN "user" u_participant ON pp.user_id = u_participant.id`,
  );

export const participantRefundHistoryView = pgView(
  'participant_refund_history_view',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantId: bigint('participant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    organizationId: bigint('organization_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programId: bigint('program_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    requestedByUserId: bigint('requested_by_user_id', { mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
    refundStatus: refundStatus('refund_status'),
    organizationFee: numeric('organization_fee'),
    accommodationFee: numeric('accommodation_fee'),
    expenseFee: numeric('expense_fee'),
    approvedOrganizationFee: numeric('approved_organization_fee'),
    approvedAccommodationFee: numeric('approved_accommodation_fee'),
    approvedExpenseFee: numeric('approved_expense_fee'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    participantTransactionId: bigint('participant_transaction_id', {
      mode: 'number',
    }),
    updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    paymentMethodId: bigint('payment_method_id', { mode: 'number' }),
    cashDetails: text('cash_details'),
    bankName: text('bank_name'),
    chequeNumber: text('cheque_number'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    refundTransactionId: bigint('refund_transaction_id', { mode: 'number' }),
    paymentTransactionId: text('payment_transaction_id'),
    paymentReceiptUrl: text('payment_receipt_url'),
    paymentReceiptFileName: text('payment_receipt_file_name'),
    approvedAmount: numeric('approved_amount'),
    requestedAmount: numeric('requested_amount'),
    eventParticipantsAmountBreakdown: jsonb(
      'event_participants_amount_breakdown',
    ),
    approveOrRejectRefundRemarks: text('approve_or_reject_refund_remarks'),
    attendanceStatus: participantAttendanceStatus('attendance_status'),
    requestRefundRemarks: text('request_refund_remarks'),
    // TODO: failed to parse database type 'citext'
    participantName: text('participant_name'),
    courseName: jsonb('course_name'),
    eventName: jsonb('event_name'),
    courseSubtitle: jsonb('course_subtitle'),
    programCode: text('program_code'),
    courseStartDate: timestamp('course_start_date', {
      withTimezone: true,
      mode: 'string',
    }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    courseTypeId: bigint('course_type_id', { mode: 'number' }),
    // TODO: failed to parse database type 'citext'
    requestedByUserName: text('requested_by_user_name'),
  },
).as(
  sql`SELECT prh.id, prh.created_at, prh.participant_id, prh.tenant_id, prh.organization_id, prh.program_id, prh.requested_by_user_id, prh.approved_by_user_id, prh.refund_status, prh.organization_fee, prh.accommodation_fee, prh.expense_fee, prh.approved_organization_fee, prh.approved_accommodation_fee, prh.approved_expense_fee, prh.participant_transaction_id, prh.updated_at, prh.payment_method_id, prh.cash_details, prh.bank_name, prh.cheque_number, prh.refund_transaction_id, prh.payment_transaction_id, prh.payment_receipt_url, prh.payment_receipt_file_name, prh.approved_amount, prh.requested_amount, prh.event_participants_amount_breakdown, prh.approve_or_reject_refund_remarks, prh.attendance_status, prh.request_refund_remarks, u.full_name AS participant_name, p.name AS course_name, pp.event_name, pp.subtitle AS course_subtitle, pp.program_code, pp.start_date AS course_start_date, pp.organization_product_id AS course_type_id, rbu.full_name AS requested_by_user_name FROM participant_refund_history prh LEFT JOIN program pp ON prh.program_id = pp.id LEFT JOIN org_product op ON pp.organization_product_id = op.id LEFT JOIN product p ON op.product_id = p.id LEFT JOIN program_participant ppt ON prh.participant_id = ppt.id LEFT JOIN "user" u ON ppt.user_id = u.id LEFT JOIN "user" rbu ON prh.requested_by_user_id = rbu.id`,
);

export const programIaolfView = pgView('program_iaolf_view', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }),
  programCode: text('program_code'),
  status: programStatus(),
  feeComponentSummary: jsonb('fee_component_summary'),
  cancelledParticipantFeeComponentSummary: jsonb(
    'cancelled_participant_fee_component_summary',
  ),
  programAccountingStatus: programAccountingStatus('program_accounting_status'),
  endDate: timestamp('end_date', { withTimezone: true, mode: 'string' }),
  startDate: timestamp('start_date', { withTimezone: true, mode: 'string' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  cityId: bigint('city_id', { mode: 'number' }),
  subtitle: jsonb(),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  tenantId: bigint('tenant_id', { mode: 'number' }),
  iaolfRevenueShare: numeric('iaolf_revenue_share'),
  // TODO: failed to parse database type 'citext'
  cityName: text('city_name'),
  organizationProductName: jsonb('organization_product_name'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationProductId: bigint('organization_product_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  fullFeePaidParticipantsCount: bigint('full_fee_paid_participants_count', {
    mode: 'number',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  reducedPriceParticipantCount: bigint('reduced_price_participant_count', {
    mode: 'number',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  repeaterCount: bigint('repeater_count', { mode: 'number' }),
  programTeacherNames: text('program_teacher_names'),
  assistTeacherNames: text('assist_teacher_names'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationId: bigint('organization_id', { mode: 'number' }),
}).as(
  sql`SELECT p.id, p.program_code, p.status, p.fee_component_summary, p.cancelled_participant_fee_component_summary, p.program_accounting_status, p.end_date, p.start_date, p.city_id, p.subtitle, p.tenant_id, opd.iaolf_revenue_share, c.name AS city_name, opd.name AS organization_product_name, opd.id AS organization_product_id, count(*) FILTER (WHERE pf.fee_level = 'REGULAR'::program_fee_level AND pp.discount_code IS NULL AND pp.is_early_bird_used = false AND pp.registration_transaction_status <> 'FAILED'::participant_payment_status) AS full_fee_paid_participants_count, count(*) FILTER (WHERE ((pf.fee_level = ANY (ARRAY['STUDENT'::program_fee_level, 'SENIOR_CITIZEN'::program_fee_level])) OR pf.fee_level = 'REGULAR'::program_fee_level AND (pp.discount_code IS NOT NULL OR pp.is_early_bird_used = true)) AND pp.registration_transaction_status <> 'FAILED'::participant_payment_status) AS reduced_price_participant_count, count(*) FILTER (WHERE pf.fee_level = 'REPEATER'::program_fee_level AND pp.registration_transaction_status <> 'FAILED'::participant_payment_status) AS repeater_count, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY u.full_name) AS string_agg FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type) AS program_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS string_agg FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher opt ON opt.user_id = u.id AND opt.organization_product_id = p.organization_product_id WHERE pa.program_id = p.id AND pa.program_user_action = 'ASSISTANT_TEACHER'::user_type AND opt.ttp_certification_type = 'ASSIST'::ttp_certification_types) AS assist_teacher_names, p.organization_id FROM program p LEFT JOIN program_participant pp ON p.id = pp.program_id LEFT JOIN program_fee pf ON pp.program_fee_level_id = pf.id LEFT JOIN org_product opd ON p.organization_product_id = opd.id LEFT JOIN city c ON p.city_id = c.id WHERE p.category = 'COURSE'::product_category GROUP BY p.id, opd.iaolf_revenue_share, c.name, opd.name, opd.id`,
);

export const programParticipantView = pgView('program_participant_view', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }),
  isPaymentRefundRequest: boolean('is_payment_refund_request'),
  isPaymentRefunded: boolean('is_payment_refunded'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programFeeLevelId: bigint('program_fee_level_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programId: bigint('program_id', { mode: 'number' }),
  discountCode: text('discount_code'),
  discountedAmount: numeric('discounted_amount'),
  legalAgreementVersion: text('legal_agreement_version'),
  customerDeviceDetailsSection: jsonb('customer_device_details_section'),
  utmParametersSection: jsonb('utm_parameters_section'),
  totalAmount: numeric('total_amount'),
  howDidYouFindTheCourse: text('how_did_you_find_the_course'),
  healthDeclarationConsentDate: timestamp('health_declaration_consent_date', {
    withTimezone: true,
    mode: 'string',
  }),
  programAgreementDate: timestamp('program_agreement_date', {
    withTimezone: true,
    mode: 'string',
  }),
  memo: varchar(),
  donationDate: timestamp('donation_date', {
    withTimezone: true,
    mode: 'string',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationId: bigint('organization_id', { mode: 'number' }),
  participantCode: text('participant_code'),
  accommodationSnore: boolean('accommodation_snore'),
  roommatePreferences1: text('roommate_preferences_1'),
  roommatePreferences2: text('roommate_preferences_2'),
  roommatePreferences3: text('roommate_preferences_3'),
  roommateSnore: boolean('roommate_snore'),
  isManualRegistration: boolean('is_manual_registration'),
  balanceDue: numeric('balance_due'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programAccommodationId: bigint('program_accommodation_id', {
    mode: 'number',
  }),
  retryPaymentUrl: text('retry_payment_url'),
  invoiceNumber: text('invoice_number'),
  attendanceStatus: participantAttendanceStatus('attendance_status'),
  paymentType: participantPaymentType('payment_type'),
  paymentStatus: participantPaymentStatus('payment_status'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  userId: bigint('user_id', { mode: 'number' }),
  healthDeclarationStatus: healthDeclarationStatus('health_declaration_status'),
  isGuest: boolean('is_guest'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  numberOfParticipantRegistered: bigint('number_of_participant_registered', {
    mode: 'number',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programSchedulesId: bigint('program_schedules_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  paymentMethodId: bigint('payment_method_id', { mode: 'number' }),
  programAgreementStatus: programAgreementStatus('program_agreement_status'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  tenantId: bigint('tenant_id', { mode: 'number' }),
  isTransferRequested: boolean('is_transfer_requested'),
  isTransferred: boolean('is_transferred'),
  isOnlinePayment: boolean('is_online_payment'),
  isEarlyBirdUsed: boolean('is_early_bird_used'),
  eligibilityCriteriaAnswer: text('eligibility_criteria_answer'),
  isEligibilityCriteriaChecked: boolean('is_eligibility_criteria_checked'),
  selectedLanguageCode: text('selected_language_code'),
  invoiceUrl: text('invoice_url'),
  refundInvoiceNumber: text('refund_invoice_number'),
  refundInvoiceUrl: text('refund_invoice_url'),
  registrationId: uuid('registration_id'),
  accommodationDiscountAmount: numeric('accommodation_discount_amount'),
  organizationDiscountAmount: numeric('organization_discount_amount'),
  discountDescription: text('discount_description'),
  feeLevelResponse: jsonb('fee_level_response'),
  paymentOrAttendanceStatusUpdatedTimestamp: timestamp(
    'payment_or_attendance_status_updated_timestamp',
    { withTimezone: true, mode: 'string' },
  ),
  isDeleted: boolean('is_deleted'),
  sendTransferEmailToDesignatedTeacher: boolean(
    'send_transfer_email_to_designated_teacher',
  ),
  sendTransferEmailToParticipant: boolean('send_transfer_email_to_participant'),
  companyName: text('company_name'),
  companyVat: text('company_vat'),
  companyAddress: text('company_address'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  companyCountryId: bigint('company_country_id', { mode: 'number' }),
  companyEmail: text('company_email'),
  sendAdditionalSaleEmailToParticipant: boolean(
    'send_additional_sale_email_to_participant',
  ),
  sendAdditionalSaleEmailToTeacherOrOrganizer: boolean(
    'send_additional_sale_email_to_teacher_or_organizer',
  ),
  sendRefundEmailToParticipant: boolean('send_refund_email_to_participant'),
  sendRefundEmailToTeacherOrOrganizer: boolean(
    'send_refund_email_to_teacher_or_organizer',
  ),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  parent1UserId: bigint('parent1_user_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  parent2UserId: bigint('parent2_user_id', { mode: 'number' }),
  expenseDiscountAmount: numeric('expense_discount_amount'),
  foodDiscountAmount: numeric('food_discount_amount'),
  visitorTaxDiscountAmount: numeric('visitor_tax_discount_amount'),
  registrationTransactionStatus: participantPaymentStatus(
    'registration_transaction_status',
  ),
  ticketCount: numeric('ticket_count'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  primaryParticipantId: bigint('primary_participant_id', { mode: 'number' }),
  ticketFeeLevelBreakDown: jsonb('ticket_fee_level_break_down'),
  isPrimaryParticipant: boolean('is_primary_participant'),
  depositType: participantDepositType('deposit_type'),
  paymentInfo: jsonb('payment_info'),
  offlineRegistrationFormFileName: text('offline_registration_form_file_name'),
  offlineRegistrationFormUrl: text('offline_registration_form_url'),
  isTransactionPending: boolean('is_transaction_pending'),
  eventTicketUrl: text('event_ticket_url'),
  postRegistrationDiscountDetails: jsonb('post_registration_discount_details'),
  openFeeComponentSummary: jsonb('open_fee_component_summary'),
  registrationType: registartionType('registration_type'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  primaryParticipantSortId: bigint('primary_participant_sort_id', {
    mode: 'number',
  }),
  programParticipantTransaction: json('program_participant_transaction'),
  registrationEmailDeliveryLog: json('registration_email_delivery_log'),
  participantGroupInfo: json('participant_group_info'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  feeLevelIds: bigint('fee_level_ids', { mode: 'number' }),
  participantTicketedInfo: json('participant_ticketed_info'),
  paymentSummary: jsonb('payment_summary'),
}).as(
  sql`SELECT pp.id, pp.created_at, pp.is_payment_refund_request, pp.is_payment_refunded, pp.program_fee_level_id, pp.program_id, pp.discount_code, pp.discounted_amount, pp.legal_agreement_version, pp.customer_device_details_section, pp.utm_parameters_section, pp.total_amount, pp.how_did_you_find_the_course, pp.health_declaration_consent_date, pp.program_agreement_date, pp.memo, pp.donation_date, pp.organization_id, pp.participant_code, pp.accommodation_snore, pp.roommate_preferences_1, pp.roommate_preferences_2, pp.roommate_preferences_3, pp.roommate_snore, pp.is_manual_registration, pp.balance_due, pp.program_accommodation_id, pp.retry_payment_url, pp.invoice_number, pp.attendance_status, pp.payment_type, pp.payment_status, pp.user_id, pp.health_declaration_status, pp.is_guest, pp.number_of_participant_registered, pp.program_schedules_id, pp.payment_method_id, pp.program_agreement_status, pp.tenant_id, pp.is_transfer_requested, pp.is_transferred, pp.is_online_payment, pp.is_early_bird_used, pp.eligibility_criteria_answer, pp.is_eligibility_criteria_checked, pp.selected_language_code, pp.invoice_url, pp.refund_invoice_number, pp.refund_invoice_url, pp.registration_id, pp.accommodation_discount_amount, pp.organization_discount_amount, pp.discount_description, pp.fee_level_response, pp.payment_or_attendance_status_updated_timestamp, pp.is_deleted, pp.send_transfer_email_to_designated_teacher, pp.send_transfer_email_to_participant, pp.company_name, pp.company_vat, pp.company_address, pp.company_country_id, pp.company_email, pp.send_additional_sale_email_to_participant, pp.send_additional_sale_email_to_teacher_or_organizer, pp.send_refund_email_to_participant, pp.send_refund_email_to_teacher_or_organizer, pp.parent1_user_id, pp.parent2_user_id, pp.expense_discount_amount, pp.food_discount_amount, pp.visitor_tax_discount_amount, pp.registration_transaction_status, pp.ticket_count, pp.primary_participant_id, pp.ticket_fee_level_break_down, pp.is_primary_participant, pp.deposit_type, pp.payment_info, pp.offline_registration_form_file_name, pp.offline_registration_form_url, pp.no_of_open_transactions > 0 AS is_transaction_pending, pp.event_ticket_url, pp.post_registration_discount_details, pp.open_fee_component_summary, p.registration_type, COALESCE(pp.primary_participant_id, pp.id) AS primary_participant_sort_id, COALESCE(( SELECT json_agg(pt.*) AS json_agg FROM program_participant_transaction pt WHERE pt.participant_code = pp.participant_code), '[]'::json) AS program_participant_transaction, COALESCE(( SELECT json_agg(red.*) AS json_agg FROM registration_email_delivery_log red WHERE red.participant_code = pp.participant_code), '[]'::json) AS registration_email_delivery_log, COALESCE(( SELECT json_agg(json_build_object('participant_name', u.full_name, 'participant_code', pp_related.participant_code, 'fee_level_id', pp_related.program_fee_level_id, 'fee_level_label', pf_related.custom_fee_label, 'fee_level_amount', CASE WHEN pp_related.is_early_bird_used THEN pf_related.early_bird_total ELSE pf_related.total END, 'accommodation_id', pp_related.program_accommodation_id, 'accommodation_type', pa_related.name, 'accommodation_amount', pa_related.total)) AS json_agg FROM program_participant pp_related LEFT JOIN "user" u ON pp_related.user_id = u.id LEFT JOIN program_fee pf_related ON pp_related.program_fee_level_id = pf_related.id LEFT JOIN program_accommodation pa_related ON pp_related.program_accommodation_id = pa_related.id WHERE (pp_related.primary_participant_id = pp.id OR pp_related.id = pp.id) AND pp.is_primary_participant = true AND p.registration_type = 'GROUP'::registartion_type), '[]'::json) AS participant_group_info, COALESCE( CASE WHEN pp.ticket_fee_level_break_down IS NOT NULL THEN (ARRAY( SELECT (ticket_json.ticket_json ->> 'fee_level_id'::text)::integer AS int4 FROM LATERAL unnest(pp.ticket_fee_level_break_down) ticket_json(ticket_json)))::bigint[] ELSE ARRAY[pp.program_fee_level_id] END, '{}'::integer[]::bigint[]) AS fee_level_ids, COALESCE(( SELECT json_agg(json_build_object('fee_level_label', pf_ticketed.custom_fee_label, 'fee_per_person', CASE WHEN pp.is_early_bird_used THEN pf_ticketed.early_bird_total ELSE pf_ticketed.total END, 'quantity', (ticket_json.ticket_json ->> 'no_of_tickets'::text)::integer, 'amount', ((ticket_json.ticket_json ->> 'no_of_tickets'::text)::integer)::numeric * CASE WHEN pp.is_early_bird_used THEN pf_ticketed.early_bird_total ELSE pf_ticketed.total END)) AS json_agg FROM LATERAL unnest(pp.ticket_fee_level_break_down) ticket_json(ticket_json) LEFT JOIN program_fee pf_ticketed ON ((ticket_json.ticket_json ->> 'fee_level_id'::text)::integer) = pf_ticketed.id WHERE p.registration_type = 'TICKET'::registartion_type), '[]'::json) AS participant_ticketed_info, jsonb_build_object('org_fee', COALESCE(payment_agg.org_fee, 0::numeric), 'accommodation_fee', COALESCE(payment_agg.accommodation_fee, 0::numeric), 'expense_fee', COALESCE(payment_agg.expense_fee, 0::numeric), 'food_fee', COALESCE(payment_agg.food_fee, 0::numeric), 'visitor_tax', COALESCE(payment_agg.visitor_tax, 0::numeric), 'total_paid', COALESCE(payment_agg.total_paid, 0::numeric)) AS payment_summary FROM program_participant pp LEFT JOIN program p ON pp.program_id = p.id LEFT JOIN ( SELECT pt.participant_code, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.organization_fee + pt.organization_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - (pt.organization_fee + pt.organization_tax) ELSE 0::numeric END) AS org_fee, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.accommodation_fee + pt.accommodation_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - (pt.accommodation_fee + pt.accommodation_tax) ELSE 0::numeric END) AS accommodation_fee, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.expense_fee + pt.expense_fee_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - (pt.expense_fee + pt.expense_fee_tax) ELSE 0::numeric END) AS expense_fee, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.food_fee + pt.food_fee_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - (pt.food_fee + pt.food_fee_tax) ELSE 0::numeric END) AS food_fee, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.visitor_tax WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - pt.visitor_tax ELSE 0::numeric END) AS visitor_tax, sum( CASE WHEN pt.payment_transaction_type = 'SALE'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN pt.total_amount WHEN pt.payment_transaction_type = 'REFUND'::participant_payment_type AND pt.payment_transaction_status = 'CONFIRMED'::participant_payment_status THEN - pt.total_amount ELSE 0::numeric END) AS total_paid FROM program_participant_transaction pt GROUP BY pt.participant_code) payment_agg ON pp.participant_code = payment_agg.participant_code`,
);

export const programParticipantsScheduledEmailsView = pgView(
  'program_participants_scheduled_emails_view',
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: 'number' }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    programParticipantsScheduledEmailsId: bigint(
      'program_participants_scheduled_emails_id',
      { mode: 'number' },
    ),
    userName: text('user_name'),
    // TODO: failed to parse database type 'citext'
    fullName: text('full_name'),
    mobile: text(),
    // TODO: failed to parse database type 'citext'
    email: text('email'),
    feeLevelNames: jsonb('fee_level_names'),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    tenantId: bigint('tenant_id', { mode: 'number' }),
  },
)
  .with({ securityInvoker: true })
  .as(
    sql`SELECT participant_id.participant_id AS id, ppse.id AS program_participants_scheduled_emails_id, u.user_name, u.full_name, u.mobile, u.email, CASE WHEN p.category = 'EVENT'::product_category THEN ( SELECT jsonb_agg(jsonb_build_object('label', pf.custom_fee_label, 'quantity', (t.fee_level_jsonb ->> 'no_of_tickets'::text)::integer)) AS jsonb_agg FROM unnest(pp.ticket_fee_level_break_down) t(fee_level_jsonb) JOIN program_fee pf ON ((t.fee_level_jsonb ->> 'fee_level_id'::text)::integer) = pf.id) WHEN p.category = 'COURSE'::product_category THEN ( SELECT jsonb_agg(jsonb_build_object('custom_label', CASE WHEN pf.is_custom_fee THEN pf.custom_fee_label ELSE NULL::jsonb END, 'label', pf.fee_level::text)) AS jsonb_agg FROM program_fee pf WHERE pf.id = pp.program_fee_level_id) ELSE NULL::jsonb END AS fee_level_names, ppse.tenant_id FROM program_participants_scheduled_emails ppse JOIN LATERAL unnest(ppse.participant_ids) participant_id(participant_id) ON true JOIN program_participant pp ON pp.id = participant_id.participant_id JOIN "user" u ON u.id = pp.user_id JOIN program p ON p.id = pp.program_id`,
  );

export const programTotalRevenueView = pgView('program_total_revenue_view', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programId: bigint('program_id', { mode: 'number' }),
  totalRevenue: numeric('total_revenue'),
  offlineRevenue: numeric('offline_revenue'),
}).as(
  sql`SELECT p.id AS program_id, CASE WHEN (( SELECT o.include_canceled_participants_in_caf FROM organization o WHERE o.id = p.organization_id)) = true THEN COALESCE(p.revenue, 0::numeric) + COALESCE(p.cancelled_participant_revenue, 0::numeric) ELSE COALESCE(p.revenue, 0::numeric) END + CASE WHEN (( SELECT (o.include_offline_revenue_with_participant_revenue ->> 'offline_revenue_other'::text)::boolean AS bool FROM organization o WHERE o.id = p.organization_id)) = true AND (( SELECT op.include_revenue_details_other FROM org_paf op WHERE op.organization_id = p.organization_id AND op.category = 'COURSE'::program_category)) = true AND (( SELECT ot.is_tax_enabled FROM org_tax_setting ot WHERE ot.organization_id = p.organization_id)) = false THEN COALESCE(( SELECT (pp.offline_revenue ->> 'offline_revenue_other'::text)::numeric AS "numeric" FROM program_paf pp WHERE pp.program_id = p.id), 0::numeric) ELSE 0::numeric END + CASE WHEN (( SELECT (o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean AS bool FROM organization o WHERE o.id = p.organization_id)) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(( SELECT op.revenue_fields_list FROM org_paf op WHERE op.organization_id = p.organization_id AND op.category = 'COURSE'::program_category)) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE(( SELECT (pp.offline_revenue ->> 'offline_revenue'::text)::numeric AS "numeric" FROM program_paf pp WHERE pp.program_id = p.id), 0::numeric) ELSE 0::numeric END AS total_revenue, CASE WHEN (( SELECT (o.include_offline_revenue_with_participant_revenue ->> 'offline_revenue_other'::text)::boolean AS bool FROM organization o WHERE o.id = p.organization_id)) = true AND (( SELECT op.include_revenue_details_other FROM org_paf op WHERE op.organization_id = p.organization_id AND op.category = 'COURSE'::program_category)) = true AND (( SELECT ot.is_tax_enabled FROM org_tax_setting ot WHERE ot.organization_id = p.organization_id)) = false THEN COALESCE(( SELECT (pp.offline_revenue ->> 'offline_revenue_other'::text)::numeric AS "numeric" FROM program_paf pp WHERE pp.program_id = p.id), 0::numeric) ELSE 0::numeric END + CASE WHEN (( SELECT (o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean AS bool FROM organization o WHERE o.id = p.organization_id)) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(( SELECT op.revenue_fields_list FROM org_paf op WHERE op.organization_id = p.organization_id AND op.category = 'COURSE'::program_category)) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE(( SELECT (pp.offline_revenue ->> 'offline_revenue'::text)::numeric AS "numeric" FROM program_paf pp WHERE pp.program_id = p.id), 0::numeric) ELSE 0::numeric END AS offline_revenue FROM program p WHERE p.category = 'COURSE'::product_category AND p.is_deleted = false`,
);

export const programView = pgView('program_view', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  countryId: bigint('country_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationId: bigint('organization_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  venueId: bigint('venue_id', { mode: 'number' }),
  detailsPageUrl: text('details_page_url'),
  registrationUrl: text('registration_url'),
  programCode: text('program_code'),
  programDescription: jsonb('program_description'),
  emailNotes: jsonb('email_notes'),
  programNotes: jsonb('program_notes'),
  useDefaultFee: boolean('use_default_fee'),
  isEarlyBirdEnabled: boolean('is_early_bird_enabled'),
  status: programStatus(),
  isResidentialProgram: boolean('is_residential_program'),
  accommodationFeePaymentMode: paymentMode('accommodation_fee_payment_mode'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  stateId: bigint('state_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  cityId: bigint('city_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  centerId: bigint('center_id', { mode: 'number' }),
  subtitle: jsonb(),
  createdDate: timestamp('created_date', {
    withTimezone: true,
    mode: 'string',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  approvedByUserId: bigint('approved_by_user_id', { mode: 'number' }),
  approvedDate: timestamp('approved_date', {
    withTimezone: true,
    mode: 'string',
  }),
  modifiedDate: timestamp('modified_date', {
    withTimezone: true,
    mode: 'string',
  }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  lastModifiedByUserId: bigint('last_modified_by_user_id', { mode: 'number' }),
  isGeoRestrictionApplicable: boolean('is_geo_restriction_applicable'),
  registrationAllowedCountries: text('registration_allowed_countries'),
  bccRegistrationConfirmationEmailIds: text(
    'bcc_registration_confirmation_email_ids',
  ),
  disableBankTransferPaylater: boolean('disable_bank_transfer_paylater'),
  earlyBirdCutOffPeriod: numeric('early_bird_cut_off_period'),
  hourFormat: hourFormat('hour_format'),
  endDate: timestamp('end_date', { withTimezone: true, mode: 'string' }),
  startDate: timestamp('start_date', { withTimezone: true, mode: 'string' }),
  isLanguageTranslationForParticipants: boolean(
    'is_language_translation_for_participants',
  ),
  isRegistrationRequired: boolean('is_registration_required'),
  maxCapacity: numeric('max_capacity'),
  onlineUrl: text('online_url'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  timeZoneId: bigint('time_zone_id', { mode: 'number' }),
  visibility: programVisibility(),
  programAccountingStatus: programAccountingStatus('program_accounting_status'),
  programAccountingRejectionFeedback: text(
    'program_accounting_rejection_feedback',
  ),
  programAccountingModifiedAt: timestamp('program_accounting_modified_at', {
    withTimezone: true,
    mode: 'string',
  }),
  courseAccountingUserConsent: boolean('course_accounting_user_consent'),
  attendanceCancelledParticipantCount: numeric(
    'attendance_cancelled_participant_count',
  ),
  attendanceCompletedParticipantCount: numeric(
    'attendance_completed_participant_count',
  ),
  attendanceDropoutParticipantCount: numeric(
    'attendance_dropout_participant_count',
  ),
  attendancePendingParticipantCount: numeric(
    'attendance_pending_participant_count',
  ),
  feeLevelBreakup: jsonb('fee_level_breakup'),
  genderBreakup: jsonb('gender_breakup'),
  revenue: numeric(),
  totalParticipantCount: numeric('total_participant_count'),
  eventType: text('event_type'),
  maxTicketsPerCustomer: numeric('max_tickets_per_customer'),
  isGroupInformationRequried: boolean('is_group_information_requried'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  organizationProductId: bigint('organization_product_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  tenantId: bigint('tenant_id', { mode: 'number' }),
  cancelledParticipantRevenue: numeric('cancelled_participant_revenue'),
  isQuestionsForRoommateSnoringEnabled: boolean(
    'is_questions_for_roommate_snoring_enabled',
  ),
  isQuestionsForSnoreEnabled: boolean('is_questions_for_snore_enabled'),
  expenseFeePaymentMode: paymentMode('expense_fee_payment_mode'),
  expenseAmount: numeric('expense_amount'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  orgProductFeeConfigId: bigint('org_product_fee_config_id', {
    mode: 'number',
  }),
  isExpenseFeeEnabled: boolean('is_expense_fee_enabled'),
  isVisitorTaxCollected: boolean('is_visitor_tax_collected'),
  isFoodFeeCollected: boolean('is_food_fee_collected'),
  visitorTaxTotalAmount: numeric('visitor_tax_total_amount'),
  visitorTaxDayCount: numeric('visitor_tax_day_count'),
  visitorTaxPerDay: numeric('visitor_tax_per_day'),
  foodFeeTotalAmount: numeric('food_fee_total_amount'),
  foodFeeDayCount: numeric('food_fee_day_count'),
  foodFeePerDay: numeric('food_fee_per_day'),
  foodFeeTax: doublePrecision('food_fee_tax'),
  expenseFeeTax: doublePrecision('expense_fee_tax'),
  expenseFeeSubTotal: doublePrecision('expense_fee_sub_total'),
  foodFeeSubTotal: doublePrecision('food_fee_sub_total'),
  participantCount: numeric('participant_count'),
  isRegistrationVia3RdParty: boolean('is_registration_via_3rd_party'),
  feeComponentSummary: jsonb('fee_component_summary'),
  totalRevenue: numeric('total_revenue'),
  offlineRevenue: numeric('offline_revenue'),
  orgProductNameAndSubtitle: jsonb('org_product_name_and_subtitle'),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programOrganizerIds: bigint('program_organizer_ids', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programTeacherIds: bigint('program_teacher_ids', { mode: 'number' }),
  programTeacherNames: text('program_teacher_names'),
  certifiedTeacherNames: text('certified_teacher_names'),
  coTeachTeacherNames: text('co_teach_teacher_names'),
  assistTeacherNames: text('assist_teacher_names'),
  programOrganizerNames: text('program_organizer_names'),
  hxIds: json('hx_ids'),
  discountCode: text('discount_code'),
  discountCodePrivilege: privilegeType('discount_code_privilege'),
  participantReportSummary: jsonb('participant_report_summary'),
  manageType: programManageType('manage_type'),
  registrationEndDate: timestamp('registration_end_date', {
    withTimezone: true,
    mode: 'string',
  }),
}).as(
  sql`SELECT p.id, p.created_at, p.country_id, p.organization_id, p.venue_id, p.details_page_url, p.registration_url, p.program_code, p.program_description, p.email_notes, p.program_notes, p.use_default_fee, p.is_early_bird_enabled, p.status, p.is_residential_program, p.accommodation_fee_payment_mode, p.state_id, p.city_id, p.center_id, p.subtitle, p.created_date, p.created_by_user_id, p.approved_by_user_id, p.approved_date, p.modified_date, p.last_modified_by_user_id, p.is_geo_restriction_applicable, p.registration_allowed_countries, p.bcc_registration_confirmation_email_ids, p.disable_bank_transfer_paylater, p.early_bird_cut_off_period, p.hour_format, p.end_date, p.start_date, p.is_language_translation_for_participants, p.is_registration_required, p.max_capacity, p.online_url, p.time_zone_id, p.visibility, p.program_accounting_status, p.program_accounting_rejection_feedback, p.program_accounting_modified_at, p.course_accounting_user_consent, p.attendance_cancelled_participant_count, p.attendance_completed_participant_count, p.attendance_dropout_participant_count, p.attendance_pending_participant_count, p.fee_level_breakup, p.gender_breakup, p.revenue, p.total_participant_count, p.event_type, p.max_tickets_per_customer, p.is_group_information_requried, p.organization_product_id, p.tenant_id, p.cancelled_participant_revenue, p.is_questions_for_roommate_snoring_enabled, p.is_questions_for_snore_enabled, p.expense_fee_payment_mode, p.expense_amount, p.org_product_fee_config_id, opfc.is_expense_fee_enabled, p.is_visitor_tax_collected, p.is_food_fee_collected, p.visitor_tax_total_amount, p.visitor_tax_day_count, p.visitor_tax_per_day, p.food_fee_total_amount, p.food_fee_day_count, p.food_fee_per_day, p.food_fee_tax, p.expense_fee_tax, p.expense_fee_sub_total, p.food_fee_sub_total, p.participant_count, p.is_registration_via_3rd_party, p.fee_component_summary, CASE WHEN o.include_canceled_participants_in_caf = true THEN COALESCE(p.revenue, 0::numeric) + COALESCE(p.cancelled_participant_revenue, 0::numeric) ELSE COALESCE(p.revenue, 0::numeric) END + CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'offline_revenue_other'::text)::boolean) = true AND op.include_revenue_details_other = true AND ot.is_tax_enabled = false THEN COALESCE((pp.offline_revenue ->> 'offline_revenue_other'::text)::numeric, 0::numeric) ELSE 0::numeric END + CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(op.revenue_fields_list) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE((pp.offline_revenue ->> 'offline_revenue'::text)::numeric, 0::numeric) ELSE 0::numeric END AS total_revenue, CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'offline_revenue_other'::text)::boolean) = true AND op.include_revenue_details_other = true AND ot.is_tax_enabled = false THEN COALESCE((pp.offline_revenue ->> 'offline_revenue_other'::text)::numeric, 0::numeric) ELSE 0::numeric END + CASE WHEN ((o.include_offline_revenue_with_participant_revenue ->> 'deposit_of_offline_revenue'::text)::boolean) = true AND (EXISTS ( SELECT 1 FROM jsonb_array_elements(op.revenue_fields_list) revenue_field(value) WHERE (revenue_field.value ->> 'key'::text) = 'deposit_offline_revenue'::text AND (revenue_field.value ->> 'is_enabled'::text) = 'true'::text)) THEN COALESCE((pp.offline_revenue ->> 'offline_revenue'::text)::numeric, 0::numeric) ELSE 0::numeric END AS offline_revenue, CASE WHEN p.subtitle IS NOT NULL THEN ( SELECT jsonb_object_agg(jsonb_each_text.key, (jsonb_each_text.value || ' '::text) || COALESCE(p.subtitle ->> jsonb_each_text.key, ''::text)) AS jsonb_object_agg FROM jsonb_each_text(opd.name) jsonb_each_text(key, value)) ELSE opd.name END AS org_product_name_and_subtitle, ARRAY( SELECT pa.user_id FROM program_admin pa WHERE pa.program_id = p.id AND pa.program_user_action = 'PROGRAM_ORGANIZER'::user_type) AS program_organizer_ids, ARRAY( SELECT pa.user_id FROM program_admin pa WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type ORDER BY pa.user_id) AS program_teacher_ids, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS teacher_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type) AS program_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS teacher_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher opt ON opt.user_id = u.id AND opt.organization_product_id = p.organization_product_id WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type AND opt.ttp_certification_type = 'CERTIFIED'::ttp_certification_types) AS certified_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS teacher_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher opt ON opt.user_id = u.id AND opt.organization_product_id = p.organization_product_id WHERE pa.program_id = p.id AND pa.program_user_action = 'TEACHER'::user_type AND opt.ttp_certification_type = 'CO_TEACH'::ttp_certification_types) AS co_teach_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS teacher_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher opt ON opt.user_id = u.id AND opt.organization_product_id = p.organization_product_id WHERE pa.program_id = p.id AND pa.program_user_action = 'ASSISTANT_TEACHER'::user_type AND opt.ttp_certification_type = 'ASSIST'::ttp_certification_types) AS assist_teacher_names, ( SELECT string_agg(u.full_name::text, ', '::text ORDER BY (u.full_name::text)) AS organizer_names FROM program_admin pa JOIN "user" u ON pa.user_id = u.id WHERE pa.program_id = p.id AND pa.program_user_action = 'PROGRAM_ORGANIZER'::user_type) AS program_organizer_names, ( SELECT json_agg(json_build_object(pa.program_user_action, hx.har_id)) AS json_agg FROM program_admin pa JOIN "user" u ON pa.user_id = u.id JOIN org_product_teacher ot_1 ON ot_1.user_id = u.id JOIN bx_har_org_product_teacher hx ON hx.bx_id = ot_1.id WHERE pa.program_id = p.id AND (pa.program_user_action = 'TEACHER'::user_type OR pa.program_user_action = 'ASSISTANT_TEACHER'::user_type)) AS hx_ids, ( SELECT d.discount_code FROM org_product_discount_code d WHERE d.organization_id = p.organization_id AND d.organization_product_id = p.organization_product_id AND (p.id = ANY (d.program_ids)) AND d.is_deleted = false LIMIT 1) AS discount_code, ( SELECT org_product_discount_code_config.privilege_type FROM org_product_discount_code_config WHERE org_product_discount_code_config.organization_id = p.organization_id AND org_product_discount_code_config.org_product_id = p.organization_product_id LIMIT 1) AS discount_code_privilege, ( SELECT jsonb_agg(jsonb_set(elem.elem, '{total_revenue}'::text[], CASE WHEN o.include_canceled_participants_in_caf THEN ((elem.elem ->> 'participant_revenue'::text)::numeric) + ((elem.elem ->> 'canceled_participant_revenue'::text)::numeric) ELSE (elem.elem ->> 'participant_revenue'::text)::numeric END::text::jsonb)) AS jsonb_agg FROM LATERAL unnest(p.participant_report_summary) elem(elem)) AS participant_report_summary, p.manage_type, p.registration_end_date FROM program p JOIN organization o ON p.organization_id = o.id JOIN org_product_fee_config opfc ON p.org_product_fee_config_id = opfc.id LEFT JOIN org_paf op ON o.id = op.organization_id AND op.category = 'COURSE'::program_category LEFT JOIN program_paf pp ON p.id = pp.program_id LEFT JOIN org_tax_setting ot ON o.id = ot.organization_id LEFT JOIN org_product opd ON p.organization_product_id = opd.id WHERE p.category = 'COURSE'::product_category AND p.is_deleted = false AND ((( SELECT get_accessible_course_ids() AS accessible_course_ids)) = 'null'::jsonb OR (p.id IN ( SELECT jsonb_array_elements_text(get_accessible_course_ids())::bigint AS jsonb_array_elements_text)))`,
);

export const testView = pgView('test_view', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  programId: bigint('program_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  count: bigint({ mode: 'number' }),
}).as(
  sql`SELECT pp.program_id, count(pp.*) AS count FROM program_participant pp, program p, program_fee pf WHERE p.id = pp.program_id AND p.category = 'COURSE'::product_category AND pp.program_fee_level_id = pf.id AND pf.fee_level = 'REGULAR'::program_fee_level AND pp.discount_code IS NULL AND pp.is_early_bird_used = false GROUP BY pp.program_id`,
);

export const venueViewWithName = pgView('venue_view_with_name', {
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  id: bigint({ mode: 'number' }),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  stateId: bigint('state_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  cityId: bigint('city_id', { mode: 'number' }),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  centerId: bigint('center_id', { mode: 'number' }),
  // TODO: failed to parse database type 'citext'
  postalCode: text('postal_code'),
  // TODO: failed to parse database type 'citext'
  address: text('address'),
  name: text(),
  latitude: numeric(),
  longitude: numeric(),
  // You can use { mode: "bigint" } if numbers are exceeding js number limitations
  createdByUserId: bigint('created_by_user_id', { mode: 'number' }),
  // TODO: failed to parse database type 'citext'
  stateName: text('state_name'),
  // TODO: failed to parse database type 'citext'
  cityName: text('city_name'),
  citySource: sourceType('city_source'),
  // TODO: failed to parse database type 'citext'
  centerName: text('center_name'),
  isDeleted: boolean('is_deleted'),
}).as(
  sql`SELECT v.id, v.created_at, v.state_id, v.city_id, v.center_id, v.postal_code, v.address, v.name, v.latitude, v.longitude, v.created_by_user_id, s.name AS state_name, c.name AS city_name, c.source AS city_source, ce.name AS center_name, v.is_deleted FROM venue v LEFT JOIN state s ON v.state_id = s.id LEFT JOIN city c ON v.city_id = c.id LEFT JOIN center ce ON v.center_id = ce.id`,
);
