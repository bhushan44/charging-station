import { relations } from 'drizzle-orm/relations';
import {
  center,
  program,
  city,
  country,
  user,
  orgProductFeeConfig,
  organization,
  orgProduct,
  state,
  tenant,
  venue,
  accommodationType,
  bxHarAccommodationType,
  bxHarCenter,
  bxHarCity,
  bxHarCountry,
  countryConfig,
  bxHarCountryConfig,
  feeLevelQuestion,
  bxHarFeeLevelQuestion,
  healthType,
  bxHarHealthType,
  language,
  bxHarLanguage,
  orgLanguage,
  bxHarOrgLanguage,
  orgPaf,
  bxHarOrgPaf,
  orgPafExpenseCategory,
  bxHarOrgPafExpenseCategory,
  orgPafExpenseRule,
  bxHarOrgPafExpenseRule,
  orgPafSubmissionEmailConfig,
  bxHarOrgPafSubmissionEmailConfig,
  bxHarOrgProduct,
  orgProductDiscountCodeConfig,
  bxHarOrgProductDiscountCodeConfig,
  bxHarOrgProductFeeConfig,
  orgProductFeeLevelConfig,
  bxHarOrgProductFeeLevelConfig,
  orgProductTeacher,
  bxHarOrgProductTeacher,
  orgTaxSetting,
  bxHarOrgTaxSetting,
  bxHarOrganization,
  paymentMethod,
  bxHarPaymentMethod,
  product,
  bxHarProduct,
  role,
  bxHarRole,
  rootProduct,
  bxHarRootProduct,
  rootProductTeacher,
  bxHarRootProductTeacher,
  bxHarState,
  tenantVatConditionOption,
  bxHarTenantVatConditionOption,
  tenantVatRateOption,
  bxHarTenantVatRateOption,
  bxHarUser,
  userRole,
  bxHarUserRole,
  userTeacher,
  bxHarUserTeacher,
  programParticipant,
  programAccommodation,
  programFee,
  programSchedule,
  programParticipantTransaction,
  participantRefundHistory,
  orgProductDiscountCode,
  programAdmin,
  programPaf,
  masterCity,
  masterState,
  orgCalendarConfig,
  participantReassignmentHistory,
  programContactInfo,
  participantTransactionHistoryLog,
  productTag,
  tag,
  programLanguage,
  programPafActivity,
  programPafExpense,
  programPafRevenue,
  programParticipantDetails,
  programParticipantsScheduledEmails,
  registrationEmailDeliveryLog,
  programQueueTasks,
  syncSettingLog,
  tenantCountry,
  userBrowserHistory,
  userDataPreference,
  userEmailHistoryLog,
  userEmailInvitationLog,
  userPreference,
} from './schema';

export const programRelations = relations(program, ({ one, many }) => ({
  center: one(center, {
    fields: [program.centerId],
    references: [center.id],
  }),
  city: one(city, {
    fields: [program.cityId],
    references: [city.id],
  }),
  country: one(country, {
    fields: [program.countryId],
    references: [country.id],
  }),
  user_lastModifiedByUserId: one(user, {
    fields: [program.lastModifiedByUserId],
    references: [user.id],
    relationName: 'program_lastModifiedByUserId_user_id',
  }),
  orgProductFeeConfig: one(orgProductFeeConfig, {
    fields: [program.orgProductFeeConfigId],
    references: [orgProductFeeConfig.id],
  }),
  organization: one(organization, {
    fields: [program.organizationId],
    references: [organization.id],
  }),
  orgProduct: one(orgProduct, {
    fields: [program.organizationProductId],
    references: [orgProduct.id],
  }),
  program: one(program, {
    fields: [program.parentId],
    references: [program.id],
    relationName: 'program_parentId_program_id',
  }),
  programs: many(program, {
    relationName: 'program_parentId_program_id',
  }),
  state: one(state, {
    fields: [program.stateId],
    references: [state.id],
  }),
  tenant: one(tenant, {
    fields: [program.tenantId],
    references: [tenant.id],
  }),
  venue: one(venue, {
    fields: [program.venueId],
    references: [venue.id],
  }),
  user_approvedByUserId: one(user, {
    fields: [program.approvedByUserId],
    references: [user.id],
    relationName: 'program_approvedByUserId_user_id',
  }),
  user_createdByUserId: one(user, {
    fields: [program.createdByUserId],
    references: [user.id],
    relationName: 'program_createdByUserId_user_id',
  }),
  programParticipants: many(programParticipant),
  programParticipantTransactions: many(programParticipantTransaction),
  programAdmins: many(programAdmin),
  programPafs: many(programPaf),
  participantReassignmentHistories_fromProgramId: many(
    participantReassignmentHistory,
    {
      relationName: 'participantReassignmentHistory_fromProgramId_program_id',
    },
  ),
  participantReassignmentHistories_toProgramId: many(
    participantReassignmentHistory,
    {
      relationName: 'participantReassignmentHistory_toProgramId_program_id',
    },
  ),
  programContactInfos: many(programContactInfo),
  participantRefundHistories: many(participantRefundHistory),
  programAccommodations: many(programAccommodation),
  programFees: many(programFee),
  programLanguages: many(programLanguage),
  programParticipantsScheduledEmails: many(programParticipantsScheduledEmails),
  programQueueTasks: many(programQueueTasks),
  programSchedules: many(programSchedule),
}));

export const centerRelations = relations(center, ({ one, many }) => ({
  programs: many(program),
  bxHarCenters: many(bxHarCenter),
  city: one(city, {
    fields: [center.cityId],
    references: [city.id],
  }),
  state: one(state, {
    fields: [center.stateId],
    references: [state.id],
  }),
  country: one(country, {
    fields: [center.countryId],
    references: [country.id],
  }),
  orgPafExpenseRules: many(orgPafExpenseRule),
  orgProductFeeConfigs: many(orgProductFeeConfig),
  venues: many(venue),
}));

export const cityRelations = relations(city, ({ one, many }) => ({
  programs: many(program),
  users: many(user),
  bxHarCities: many(bxHarCity),
  centers: many(center),
  country: one(country, {
    fields: [city.countryId],
    references: [country.id],
  }),
  state: one(state, {
    fields: [city.stateId],
    references: [state.id],
  }),
  orgProductFeeConfigs: many(orgProductFeeConfig),
  venues: many(venue),
}));

export const countryRelations = relations(country, ({ many }) => ({
  programs: many(program),
  users: many(user),
  bxHarCountries: many(bxHarCountry),
  centers: many(center),
  cities: many(city),
  programParticipants: many(programParticipant),
  organizations: many(organization),
  masterCities: many(masterCity),
  masterStates: many(masterState),
  states: many(state),
  tenantCountries: many(tenantCountry),
}));

export const userRelations = relations(user, ({ one, many }) => ({
  programs_lastModifiedByUserId: many(program, {
    relationName: 'program_lastModifiedByUserId_user_id',
  }),
  programs_approvedByUserId: many(program, {
    relationName: 'program_approvedByUserId_user_id',
  }),
  programs_createdByUserId: many(program, {
    relationName: 'program_createdByUserId_user_id',
  }),
  city: one(city, {
    fields: [user.cityId],
    references: [city.id],
  }),
  country: one(country, {
    fields: [user.countryId],
    references: [country.id],
  }),
  state: one(state, {
    fields: [user.stateId],
    references: [state.id],
  }),
  bxHarUsers: many(bxHarUser),
  programParticipants_parent1UserId: many(programParticipant, {
    relationName: 'programParticipant_parent1UserId_user_id',
  }),
  programParticipants_parent2UserId: many(programParticipant, {
    relationName: 'programParticipant_parent2UserId_user_id',
  }),
  programParticipants_userId: many(programParticipant, {
    relationName: 'programParticipant_userId_user_id',
  }),
  programParticipantTransactions_createdByUserId: many(
    programParticipantTransaction,
    {
      relationName: 'programParticipantTransaction_createdByUserId_user_id',
    },
  ),
  programParticipantTransactions_sourceUserId: many(
    programParticipantTransaction,
    {
      relationName: 'programParticipantTransaction_sourceUserId_user_id',
    },
  ),
  programParticipantTransactions_updatedByUserId: many(
    programParticipantTransaction,
    {
      relationName: 'programParticipantTransaction_updatedByUserId_user_id',
    },
  ),
  orgProductDiscountCodes_approvedByUserId: many(orgProductDiscountCode, {
    relationName: 'orgProductDiscountCode_approvedByUserId_user_id',
  }),
  orgProductDiscountCodes_createdByUserId: many(orgProductDiscountCode, {
    relationName: 'orgProductDiscountCode_createdByUserId_user_id',
  }),
  orgProductDiscountCodes_requestedByUserId: many(orgProductDiscountCode, {
    relationName: 'orgProductDiscountCode_requestedByUserId_user_id',
  }),
  programAdmins: many(programAdmin),
  orgPafExpenseRules: many(orgPafExpenseRule),
  orgProductTeachers: many(orgProductTeacher),
  participantReassignmentHistories_approvedByUserId: many(
    participantReassignmentHistory,
    {
      relationName: 'participantReassignmentHistory_approvedByUserId_user_id',
    },
  ),
  participantReassignmentHistories_raisedByUserId: many(
    participantReassignmentHistory,
    {
      relationName: 'participantReassignmentHistory_raisedByUserId_user_id',
    },
  ),
  participantRefundHistories_approvedByUserId: many(participantRefundHistory, {
    relationName: 'participantRefundHistory_approvedByUserId_user_id',
  }),
  participantRefundHistories_requestedByUserId: many(participantRefundHistory, {
    relationName: 'participantRefundHistory_requestedByUserId_user_id',
  }),
  participantTransactionHistoryLogs: many(participantTransactionHistoryLog),
  programPafActivities: many(programPafActivity),
  programPafExpenses: many(programPafExpense),
  programParticipantsScheduledEmails: many(programParticipantsScheduledEmails),
  rootProductTeachers: many(rootProductTeacher),
  userBrowserHistories: many(userBrowserHistory),
  userDataPreferences: many(userDataPreference),
  userEmailHistoryLogs: many(userEmailHistoryLog),
  userEmailInvitationLogs: many(userEmailInvitationLog),
  userPreferences: many(userPreference),
  userRoles: many(userRole),
  userTeachers: many(userTeacher),
}));

export const orgProductFeeConfigRelations = relations(
  orgProductFeeConfig,
  ({ one, many }) => ({
    programs: many(program),
    bxHarOrgProductFeeConfigs: many(bxHarOrgProductFeeConfig),
    center: one(center, {
      fields: [orgProductFeeConfig.centerId],
      references: [center.id],
    }),
    city: one(city, {
      fields: [orgProductFeeConfig.cityId],
      references: [city.id],
    }),
    organization: one(organization, {
      fields: [orgProductFeeConfig.organizationId],
      references: [organization.id],
    }),
    orgProduct: one(orgProduct, {
      fields: [orgProductFeeConfig.organizationProductId],
      references: [orgProduct.id],
    }),
    state: one(state, {
      fields: [orgProductFeeConfig.stateId],
      references: [state.id],
    }),
    tenant: one(tenant, {
      fields: [orgProductFeeConfig.tenantId],
      references: [tenant.id],
    }),
    orgProductFeeLevelConfigs: many(orgProductFeeLevelConfig),
  }),
);

export const organizationRelations = relations(
  organization,
  ({ one, many }) => ({
    programs: many(program),
    bxHarOrgLanguages: many(bxHarOrgLanguage),
    bxHarOrganizations: many(bxHarOrganization),
    bxHarPaymentMethods: many(bxHarPaymentMethod),
    bxHarUserRoles: many(bxHarUserRole),
    orgProducts: many(orgProduct),
    paymentMethods: many(paymentMethod),
    programParticipants: many(programParticipant),
    orgPafs: many(orgPaf),
    orgProductDiscountCodes: many(orgProductDiscountCode),
    orgProductDiscountCodeConfigs: many(orgProductDiscountCodeConfig),
    orgTaxSettings: many(orgTaxSetting),
    country: one(country, {
      fields: [organization.countryId],
      references: [country.id],
    }),
    tenant: one(tenant, {
      fields: [organization.tenantId],
      references: [tenant.id],
    }),
    orgCalendarConfigs: many(orgCalendarConfig),
    orgLanguages: many(orgLanguage),
    orgProductFeeConfigs: many(orgProductFeeConfig),
    orgProductTeachers: many(orgProductTeacher),
    participantReassignmentHistories: many(participantReassignmentHistory),
    participantRefundHistories: many(participantRefundHistory),
    participantTransactionHistoryLogs: many(participantTransactionHistoryLog),
    programPafRevenues: many(programPafRevenue),
    programParticipantsScheduledEmails: many(
      programParticipantsScheduledEmails,
    ),
    userRoles: many(userRole),
  }),
);

export const orgProductRelations = relations(orgProduct, ({ one, many }) => ({
  programs: many(program),
  bxHarOrgProducts: many(bxHarOrgProduct),
  organization: one(organization, {
    fields: [orgProduct.organizationId],
    references: [organization.id],
  }),
  product: one(product, {
    fields: [orgProduct.productId],
    references: [product.id],
  }),
  tenant: one(tenant, {
    fields: [orgProduct.tenantId],
    references: [tenant.id],
  }),
  healthType: one(healthType, {
    fields: [orgProduct.healthTypeId],
    references: [healthType.id],
  }),
  orgProductDiscountCodes: many(orgProductDiscountCode),
  orgProductDiscountCodeConfigs: many(orgProductDiscountCodeConfig),
  orgPafExpenseRules: many(orgPafExpenseRule),
  orgProductFeeConfigs: many(orgProductFeeConfig),
  orgProductTeachers: many(orgProductTeacher),
  programParticipantsScheduledEmails: many(programParticipantsScheduledEmails),
}));

export const stateRelations = relations(state, ({ one, many }) => ({
  programs: many(program),
  users: many(user),
  bxHarStates: many(bxHarState),
  centers: many(center),
  cities: many(city),
  orgPafExpenseRules: many(orgPafExpenseRule),
  country: one(country, {
    fields: [state.countryId],
    references: [country.id],
  }),
  orgProductFeeConfigs: many(orgProductFeeConfig),
  venues: many(venue),
}));

export const tenantRelations = relations(tenant, ({ many }) => ({
  programs: many(program),
  accommodationTypes: many(accommodationType),
  bxHarAccommodationTypes: many(bxHarAccommodationType),
  bxHarCenters: many(bxHarCenter),
  bxHarCities: many(bxHarCity),
  bxHarCountryConfigs: many(bxHarCountryConfig),
  bxHarFeeLevelQuestions: many(bxHarFeeLevelQuestion),
  bxHarHealthTypes: many(bxHarHealthType),
  bxHarOrgLanguages: many(bxHarOrgLanguage),
  bxHarOrgPafs: many(bxHarOrgPaf),
  bxHarOrgPafExpenseCategories: many(bxHarOrgPafExpenseCategory),
  bxHarOrgPafExpenseRules: many(bxHarOrgPafExpenseRule),
  bxHarOrgPafSubmissionEmailConfigs: many(bxHarOrgPafSubmissionEmailConfig),
  bxHarOrgProducts: many(bxHarOrgProduct),
  bxHarOrgProductDiscountCodeConfigs: many(bxHarOrgProductDiscountCodeConfig),
  bxHarOrgProductFeeConfigs: many(bxHarOrgProductFeeConfig),
  bxHarOrgProductFeeLevelConfigs: many(bxHarOrgProductFeeLevelConfig),
  bxHarOrgProductTeachers: many(bxHarOrgProductTeacher),
  bxHarOrgTaxSettings: many(bxHarOrgTaxSetting),
  bxHarOrganizations: many(bxHarOrganization),
  bxHarPaymentMethods: many(bxHarPaymentMethod),
  bxHarProducts: many(bxHarProduct),
  bxHarRoles: many(bxHarRole),
  bxHarRootProducts: many(bxHarRootProduct),
  bxHarRootProductTeachers: many(bxHarRootProductTeacher),
  bxHarTenantVatConditionOptions: many(bxHarTenantVatConditionOption),
  bxHarTenantVatRateOptions: many(bxHarTenantVatRateOption),
  bxHarUsers: many(bxHarUser),
  bxHarUserRoles: many(bxHarUserRole),
  bxHarUserTeachers: many(bxHarUserTeacher),
  countryConfigs: many(countryConfig),
  orgProducts: many(orgProduct),
  paymentMethods: many(paymentMethod),
  programParticipants: many(programParticipant),
  programParticipantTransactions: many(programParticipantTransaction),
  orgPafs: many(orgPaf),
  orgProductDiscountCodes: many(orgProductDiscountCode),
  orgProductDiscountCodeConfigs: many(orgProductDiscountCodeConfig),
  orgTaxSettings: many(orgTaxSetting),
  organizations: many(organization),
  programAdmins: many(programAdmin),
  programPafs: many(programPaf),
  feeLevelQuestions: many(feeLevelQuestion),
  healthTypes: many(healthType),
  orgCalendarConfigs: many(orgCalendarConfig),
  orgLanguages: many(orgLanguage),
  orgPafExpenseCategories: many(orgPafExpenseCategory),
  orgPafExpenseRules: many(orgPafExpenseRule),
  orgPafSubmissionEmailConfigs: many(orgPafSubmissionEmailConfig),
  orgProductFeeConfigs: many(orgProductFeeConfig),
  orgProductFeeLevelConfigs: many(orgProductFeeLevelConfig),
  orgProductTeachers: many(orgProductTeacher),
  participantReassignmentHistories: many(participantReassignmentHistory),
  programContactInfos: many(programContactInfo),
  participantRefundHistories: many(participantRefundHistory),
  participantTransactionHistoryLogs: many(participantTransactionHistoryLog),
  programAccommodations: many(programAccommodation),
  programFees: many(programFee),
  programLanguages: many(programLanguage),
  programPafActivities: many(programPafActivity),
  programPafExpenses: many(programPafExpense),
  programParticipantsScheduledEmails: many(programParticipantsScheduledEmails),
  programSchedules: many(programSchedule),
  rootProductTeachers: many(rootProductTeacher),
  syncSettingLogs: many(syncSettingLog),
  tenantCountries: many(tenantCountry),
  tenantVatConditionOptions: many(tenantVatConditionOption),
  tenantVatRateOptions: many(tenantVatRateOption),
  userBrowserHistories: many(userBrowserHistory),
  userDataPreferences: many(userDataPreference),
  userEmailInvitationLogs: many(userEmailInvitationLog),
  userRoles: many(userRole),
  venues: many(venue),
}));

export const venueRelations = relations(venue, ({ one, many }) => ({
  programs: many(program),
  center: one(center, {
    fields: [venue.centerId],
    references: [center.id],
  }),
  city: one(city, {
    fields: [venue.cityId],
    references: [city.id],
  }),
  state: one(state, {
    fields: [venue.stateId],
    references: [state.id],
  }),
  tenant: one(tenant, {
    fields: [venue.tenantId],
    references: [tenant.id],
  }),
}));

export const accommodationTypeRelations = relations(
  accommodationType,
  ({ one, many }) => ({
    tenant: one(tenant, {
      fields: [accommodationType.tenantId],
      references: [tenant.id],
    }),
    bxHarAccommodationTypes: many(bxHarAccommodationType),
    programAccommodations: many(programAccommodation),
  }),
);

export const bxHarAccommodationTypeRelations = relations(
  bxHarAccommodationType,
  ({ one }) => ({
    accommodationType: one(accommodationType, {
      fields: [bxHarAccommodationType.bxId],
      references: [accommodationType.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarAccommodationType.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarCenterRelations = relations(bxHarCenter, ({ one }) => ({
  center: one(center, {
    fields: [bxHarCenter.bxId],
    references: [center.id],
  }),
  tenant: one(tenant, {
    fields: [bxHarCenter.tenantId],
    references: [tenant.id],
  }),
}));

export const bxHarCityRelations = relations(bxHarCity, ({ one }) => ({
  city: one(city, {
    fields: [bxHarCity.bxId],
    references: [city.id],
  }),
  tenant: one(tenant, {
    fields: [bxHarCity.tenantId],
    references: [tenant.id],
  }),
}));

export const bxHarCountryRelations = relations(bxHarCountry, ({ one }) => ({
  country: one(country, {
    fields: [bxHarCountry.bxId],
    references: [country.id],
  }),
}));

export const bxHarCountryConfigRelations = relations(
  bxHarCountryConfig,
  ({ one }) => ({
    countryConfig: one(countryConfig, {
      fields: [bxHarCountryConfig.bxId],
      references: [countryConfig.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarCountryConfig.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const countryConfigRelations = relations(
  countryConfig,
  ({ one, many }) => ({
    bxHarCountryConfigs: many(bxHarCountryConfig),
    tenant: one(tenant, {
      fields: [countryConfig.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarFeeLevelQuestionRelations = relations(
  bxHarFeeLevelQuestion,
  ({ one }) => ({
    feeLevelQuestion: one(feeLevelQuestion, {
      fields: [bxHarFeeLevelQuestion.bxId],
      references: [feeLevelQuestion.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarFeeLevelQuestion.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const feeLevelQuestionRelations = relations(
  feeLevelQuestion,
  ({ one, many }) => ({
    bxHarFeeLevelQuestions: many(bxHarFeeLevelQuestion),
    tenant: one(tenant, {
      fields: [feeLevelQuestion.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarHealthTypeRelations = relations(
  bxHarHealthType,
  ({ one }) => ({
    healthType: one(healthType, {
      fields: [bxHarHealthType.bxId],
      references: [healthType.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarHealthType.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const healthTypeRelations = relations(healthType, ({ one, many }) => ({
  bxHarHealthTypes: many(bxHarHealthType),
  orgProducts: many(orgProduct),
  tenant: one(tenant, {
    fields: [healthType.tenantId],
    references: [tenant.id],
  }),
}));

export const bxHarLanguageRelations = relations(bxHarLanguage, ({ one }) => ({
  language: one(language, {
    fields: [bxHarLanguage.bxId],
    references: [language.id],
  }),
}));

export const languageRelations = relations(language, ({ many }) => ({
  bxHarLanguages: many(bxHarLanguage),
  orgLanguages: many(orgLanguage),
}));

export const bxHarOrgLanguageRelations = relations(
  bxHarOrgLanguage,
  ({ one }) => ({
    orgLanguage: one(orgLanguage, {
      fields: [bxHarOrgLanguage.bxId],
      references: [orgLanguage.id],
    }),
    organization: one(organization, {
      fields: [bxHarOrgLanguage.organizationId],
      references: [organization.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgLanguage.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgLanguageRelations = relations(orgLanguage, ({ one, many }) => ({
  bxHarOrgLanguages: many(bxHarOrgLanguage),
  language: one(language, {
    fields: [orgLanguage.languageId],
    references: [language.id],
  }),
  organization: one(organization, {
    fields: [orgLanguage.organizationId],
    references: [organization.id],
  }),
  tenant: one(tenant, {
    fields: [orgLanguage.tenantId],
    references: [tenant.id],
  }),
  programLanguages: many(programLanguage),
}));

export const bxHarOrgPafRelations = relations(bxHarOrgPaf, ({ one }) => ({
  orgPaf: one(orgPaf, {
    fields: [bxHarOrgPaf.bxId],
    references: [orgPaf.id],
  }),
  tenant: one(tenant, {
    fields: [bxHarOrgPaf.tenantId],
    references: [tenant.id],
  }),
}));

export const orgPafRelations = relations(orgPaf, ({ one, many }) => ({
  bxHarOrgPafs: many(bxHarOrgPaf),
  bxHarOrgPafSubmissionEmailConfigs: many(bxHarOrgPafSubmissionEmailConfig),
  organization: one(organization, {
    fields: [orgPaf.organizationId],
    references: [organization.id],
  }),
  tenant: one(tenant, {
    fields: [orgPaf.tenantId],
    references: [tenant.id],
  }),
  orgPafExpenseCategories: many(orgPafExpenseCategory),
  orgPafExpenseRules: many(orgPafExpenseRule),
  orgPafSubmissionEmailConfigs: many(orgPafSubmissionEmailConfig),
}));

export const bxHarOrgPafExpenseCategoryRelations = relations(
  bxHarOrgPafExpenseCategory,
  ({ one }) => ({
    orgPafExpenseCategory: one(orgPafExpenseCategory, {
      fields: [bxHarOrgPafExpenseCategory.bxId],
      references: [orgPafExpenseCategory.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgPafExpenseCategory.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgPafExpenseCategoryRelations = relations(
  orgPafExpenseCategory,
  ({ one, many }) => ({
    bxHarOrgPafExpenseCategories: many(bxHarOrgPafExpenseCategory),
    orgPaf: one(orgPaf, {
      fields: [orgPafExpenseCategory.organizationPafId],
      references: [orgPaf.id],
    }),
    tenant: one(tenant, {
      fields: [orgPafExpenseCategory.tenantId],
      references: [tenant.id],
    }),
    programPafExpenses: many(programPafExpense),
  }),
);

export const bxHarOrgPafExpenseRuleRelations = relations(
  bxHarOrgPafExpenseRule,
  ({ one }) => ({
    orgPafExpenseRule: one(orgPafExpenseRule, {
      fields: [bxHarOrgPafExpenseRule.bxId],
      references: [orgPafExpenseRule.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgPafExpenseRule.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgPafExpenseRuleRelations = relations(
  orgPafExpenseRule,
  ({ one, many }) => ({
    bxHarOrgPafExpenseRules: many(bxHarOrgPafExpenseRule),
    center: one(center, {
      fields: [orgPafExpenseRule.centerId],
      references: [center.id],
    }),
    orgProduct: one(orgProduct, {
      fields: [orgPafExpenseRule.organizationProductId],
      references: [orgProduct.id],
    }),
    state: one(state, {
      fields: [orgPafExpenseRule.stateId],
      references: [state.id],
    }),
    tenant: one(tenant, {
      fields: [orgPafExpenseRule.tenantId],
      references: [tenant.id],
    }),
    user: one(user, {
      fields: [orgPafExpenseRule.userId],
      references: [user.id],
    }),
    orgPaf: one(orgPaf, {
      fields: [orgPafExpenseRule.organizationPafId],
      references: [orgPaf.id],
    }),
  }),
);

export const bxHarOrgPafSubmissionEmailConfigRelations = relations(
  bxHarOrgPafSubmissionEmailConfig,
  ({ one }) => ({
    orgPafSubmissionEmailConfig: one(orgPafSubmissionEmailConfig, {
      fields: [bxHarOrgPafSubmissionEmailConfig.bxId],
      references: [orgPafSubmissionEmailConfig.id],
    }),
    orgPaf: one(orgPaf, {
      fields: [bxHarOrgPafSubmissionEmailConfig.organizationPafId],
      references: [orgPaf.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgPafSubmissionEmailConfig.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgPafSubmissionEmailConfigRelations = relations(
  orgPafSubmissionEmailConfig,
  ({ one, many }) => ({
    bxHarOrgPafSubmissionEmailConfigs: many(bxHarOrgPafSubmissionEmailConfig),
    tenant: one(tenant, {
      fields: [orgPafSubmissionEmailConfig.tenant],
      references: [tenant.id],
    }),
    orgPaf: one(orgPaf, {
      fields: [orgPafSubmissionEmailConfig.organizationPafId],
      references: [orgPaf.id],
    }),
  }),
);

export const bxHarOrgProductRelations = relations(
  bxHarOrgProduct,
  ({ one }) => ({
    orgProduct: one(orgProduct, {
      fields: [bxHarOrgProduct.bxId],
      references: [orgProduct.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgProduct.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarOrgProductDiscountCodeConfigRelations = relations(
  bxHarOrgProductDiscountCodeConfig,
  ({ one }) => ({
    orgProductDiscountCodeConfig: one(orgProductDiscountCodeConfig, {
      fields: [bxHarOrgProductDiscountCodeConfig.bxId],
      references: [orgProductDiscountCodeConfig.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgProductDiscountCodeConfig.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgProductDiscountCodeConfigRelations = relations(
  orgProductDiscountCodeConfig,
  ({ one, many }) => ({
    bxHarOrgProductDiscountCodeConfigs: many(bxHarOrgProductDiscountCodeConfig),
    orgProduct: one(orgProduct, {
      fields: [orgProductDiscountCodeConfig.orgProductId],
      references: [orgProduct.id],
    }),
    organization: one(organization, {
      fields: [orgProductDiscountCodeConfig.organizationId],
      references: [organization.id],
    }),
    tenant: one(tenant, {
      fields: [orgProductDiscountCodeConfig.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarOrgProductFeeConfigRelations = relations(
  bxHarOrgProductFeeConfig,
  ({ one }) => ({
    orgProductFeeConfig: one(orgProductFeeConfig, {
      fields: [bxHarOrgProductFeeConfig.bxId],
      references: [orgProductFeeConfig.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgProductFeeConfig.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarOrgProductFeeLevelConfigRelations = relations(
  bxHarOrgProductFeeLevelConfig,
  ({ one }) => ({
    orgProductFeeLevelConfig: one(orgProductFeeLevelConfig, {
      fields: [bxHarOrgProductFeeLevelConfig.bxId],
      references: [orgProductFeeLevelConfig.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgProductFeeLevelConfig.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgProductFeeLevelConfigRelations = relations(
  orgProductFeeLevelConfig,
  ({ one, many }) => ({
    bxHarOrgProductFeeLevelConfigs: many(bxHarOrgProductFeeLevelConfig),
    orgProductFeeConfig: one(orgProductFeeConfig, {
      fields: [orgProductFeeLevelConfig.productFeeSettingId],
      references: [orgProductFeeConfig.id],
    }),
    tenant: one(tenant, {
      fields: [orgProductFeeLevelConfig.tenant],
      references: [tenant.id],
    }),
    programFees: many(programFee),
  }),
);

export const bxHarOrgProductTeacherRelations = relations(
  bxHarOrgProductTeacher,
  ({ one }) => ({
    orgProductTeacher: one(orgProductTeacher, {
      fields: [bxHarOrgProductTeacher.bxId],
      references: [orgProductTeacher.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgProductTeacher.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgProductTeacherRelations = relations(
  orgProductTeacher,
  ({ one, many }) => ({
    bxHarOrgProductTeachers: many(bxHarOrgProductTeacher),
    organization: one(organization, {
      fields: [orgProductTeacher.organizationId],
      references: [organization.id],
    }),
    orgProduct: one(orgProduct, {
      fields: [orgProductTeacher.organizationProductId],
      references: [orgProduct.id],
    }),
    tenant: one(tenant, {
      fields: [orgProductTeacher.tenantId],
      references: [tenant.id],
    }),
    user: one(user, {
      fields: [orgProductTeacher.userId],
      references: [user.id],
    }),
  }),
);

export const bxHarOrgTaxSettingRelations = relations(
  bxHarOrgTaxSetting,
  ({ one }) => ({
    orgTaxSetting: one(orgTaxSetting, {
      fields: [bxHarOrgTaxSetting.bxId],
      references: [orgTaxSetting.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrgTaxSetting.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgTaxSettingRelations = relations(
  orgTaxSetting,
  ({ one, many }) => ({
    bxHarOrgTaxSettings: many(bxHarOrgTaxSetting),
    organization: one(organization, {
      fields: [orgTaxSetting.organizationId],
      references: [organization.id],
    }),
    tenant: one(tenant, {
      fields: [orgTaxSetting.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarOrganizationRelations = relations(
  bxHarOrganization,
  ({ one }) => ({
    organization: one(organization, {
      fields: [bxHarOrganization.bxId],
      references: [organization.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarOrganization.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarPaymentMethodRelations = relations(
  bxHarPaymentMethod,
  ({ one }) => ({
    paymentMethod: one(paymentMethod, {
      fields: [bxHarPaymentMethod.bxId],
      references: [paymentMethod.id],
    }),
    organization: one(organization, {
      fields: [bxHarPaymentMethod.organizationId],
      references: [organization.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarPaymentMethod.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const paymentMethodRelations = relations(
  paymentMethod,
  ({ one, many }) => ({
    bxHarPaymentMethods: many(bxHarPaymentMethod),
    organization: one(organization, {
      fields: [paymentMethod.organizationId],
      references: [organization.id],
    }),
    tenant: one(tenant, {
      fields: [paymentMethod.tenantId],
      references: [tenant.id],
    }),
    programParticipants: many(programParticipant),
    programParticipantTransactions: many(programParticipantTransaction),
    participantRefundHistories: many(participantRefundHistory),
    programPafExpenses: many(programPafExpense),
    programPafRevenues: many(programPafRevenue),
  }),
);

export const bxHarProductRelations = relations(bxHarProduct, ({ one }) => ({
  product: one(product, {
    fields: [bxHarProduct.bxId],
    references: [product.id],
  }),
  tenant: one(tenant, {
    fields: [bxHarProduct.tenantId],
    references: [tenant.id],
  }),
}));

export const productRelations = relations(product, ({ one, many }) => ({
  bxHarProducts: many(bxHarProduct),
  orgProducts: many(orgProduct),
  rootProduct: one(rootProduct, {
    fields: [product.rootProductId],
    references: [rootProduct.id],
  }),
  productTags: many(productTag),
}));

export const bxHarRoleRelations = relations(bxHarRole, ({ one }) => ({
  role: one(role, {
    fields: [bxHarRole.bxId],
    references: [role.id],
  }),
  tenant: one(tenant, {
    fields: [bxHarRole.tenantId],
    references: [tenant.id],
  }),
}));

export const roleRelations = relations(role, ({ many }) => ({
  bxHarRoles: many(bxHarRole),
  userRoles: many(userRole),
}));

export const bxHarRootProductRelations = relations(
  bxHarRootProduct,
  ({ one }) => ({
    rootProduct: one(rootProduct, {
      fields: [bxHarRootProduct.bxId],
      references: [rootProduct.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarRootProduct.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const rootProductRelations = relations(rootProduct, ({ many }) => ({
  bxHarRootProducts: many(bxHarRootProduct),
  products: many(product),
  rootProductTeachers: many(rootProductTeacher),
}));

export const bxHarRootProductTeacherRelations = relations(
  bxHarRootProductTeacher,
  ({ one }) => ({
    rootProductTeacher: one(rootProductTeacher, {
      fields: [bxHarRootProductTeacher.bxId],
      references: [rootProductTeacher.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarRootProductTeacher.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const rootProductTeacherRelations = relations(
  rootProductTeacher,
  ({ one, many }) => ({
    bxHarRootProductTeachers: many(bxHarRootProductTeacher),
    rootProduct: one(rootProduct, {
      fields: [rootProductTeacher.rootProductId],
      references: [rootProduct.id],
    }),
    tenant: one(tenant, {
      fields: [rootProductTeacher.tenantId],
      references: [tenant.id],
    }),
    user: one(user, {
      fields: [rootProductTeacher.userId],
      references: [user.id],
    }),
  }),
);

export const bxHarStateRelations = relations(bxHarState, ({ one }) => ({
  state: one(state, {
    fields: [bxHarState.bxId],
    references: [state.id],
  }),
}));

export const bxHarTenantVatConditionOptionRelations = relations(
  bxHarTenantVatConditionOption,
  ({ one }) => ({
    tenantVatConditionOption: one(tenantVatConditionOption, {
      fields: [bxHarTenantVatConditionOption.bxId],
      references: [tenantVatConditionOption.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarTenantVatConditionOption.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const tenantVatConditionOptionRelations = relations(
  tenantVatConditionOption,
  ({ one, many }) => ({
    bxHarTenantVatConditionOptions: many(bxHarTenantVatConditionOption),
    programPafExpenses: many(programPafExpense),
    tenant: one(tenant, {
      fields: [tenantVatConditionOption.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarTenantVatRateOptionRelations = relations(
  bxHarTenantVatRateOption,
  ({ one }) => ({
    tenantVatRateOption: one(tenantVatRateOption, {
      fields: [bxHarTenantVatRateOption.bxId],
      references: [tenantVatRateOption.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarTenantVatRateOption.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const tenantVatRateOptionRelations = relations(
  tenantVatRateOption,
  ({ one, many }) => ({
    bxHarTenantVatRateOptions: many(bxHarTenantVatRateOption),
    programPafExpenses: many(programPafExpense),
    tenant: one(tenant, {
      fields: [tenantVatRateOption.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const bxHarUserRelations = relations(bxHarUser, ({ one }) => ({
  user: one(user, {
    fields: [bxHarUser.bxId],
    references: [user.id],
  }),
  tenant: one(tenant, {
    fields: [bxHarUser.tenantId],
    references: [tenant.id],
  }),
}));

export const bxHarUserRoleRelations = relations(bxHarUserRole, ({ one }) => ({
  userRole: one(userRole, {
    fields: [bxHarUserRole.bxId],
    references: [userRole.id],
  }),
  tenant: one(tenant, {
    fields: [bxHarUserRole.tenantId],
    references: [tenant.id],
  }),
  organization: one(organization, {
    fields: [bxHarUserRole.organizationId],
    references: [organization.id],
  }),
}));

export const userRoleRelations = relations(userRole, ({ one, many }) => ({
  bxHarUserRoles: many(bxHarUserRole),
  organization: one(organization, {
    fields: [userRole.organizationId],
    references: [organization.id],
  }),
  role: one(role, {
    fields: [userRole.roleId],
    references: [role.id],
  }),
  tenant: one(tenant, {
    fields: [userRole.tenantId],
    references: [tenant.id],
  }),
  user: one(user, {
    fields: [userRole.userId],
    references: [user.id],
  }),
}));

export const bxHarUserTeacherRelations = relations(
  bxHarUserTeacher,
  ({ one }) => ({
    userTeacher: one(userTeacher, {
      fields: [bxHarUserTeacher.bxId],
      references: [userTeacher.id],
    }),
    tenant: one(tenant, {
      fields: [bxHarUserTeacher.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const userTeacherRelations = relations(userTeacher, ({ one, many }) => ({
  bxHarUserTeachers: many(bxHarUserTeacher),
  user: one(user, {
    fields: [userTeacher.userId],
    references: [user.id],
  }),
}));

export const programParticipantRelations = relations(
  programParticipant,
  ({ one, many }) => ({
    country: one(country, {
      fields: [programParticipant.companyCountryId],
      references: [country.id],
    }),
    user_parent1UserId: one(user, {
      fields: [programParticipant.parent1UserId],
      references: [user.id],
      relationName: 'programParticipant_parent1UserId_user_id',
    }),
    user_parent2UserId: one(user, {
      fields: [programParticipant.parent2UserId],
      references: [user.id],
      relationName: 'programParticipant_parent2UserId_user_id',
    }),
    organization: one(organization, {
      fields: [programParticipant.organizationId],
      references: [organization.id],
    }),
    paymentMethod: one(paymentMethod, {
      fields: [programParticipant.paymentMethodId],
      references: [paymentMethod.id],
    }),
    programParticipant: one(programParticipant, {
      fields: [programParticipant.primaryParticipantId],
      references: [programParticipant.id],
      relationName:
        'programParticipant_primaryParticipantId_programParticipant_id',
    }),
    programParticipants: many(programParticipant, {
      relationName:
        'programParticipant_primaryParticipantId_programParticipant_id',
    }),
    programAccommodation: one(programAccommodation, {
      fields: [programParticipant.programAccommodationId],
      references: [programAccommodation.id],
    }),
    programFee: one(programFee, {
      fields: [programParticipant.programFeeLevelId],
      references: [programFee.id],
    }),
    program: one(program, {
      fields: [programParticipant.programId],
      references: [program.id],
    }),
    programSchedule: one(programSchedule, {
      fields: [programParticipant.programSchedulesId],
      references: [programSchedule.id],
    }),
    tenant: one(tenant, {
      fields: [programParticipant.tenantId],
      references: [tenant.id],
    }),
    user_userId: one(user, {
      fields: [programParticipant.userId],
      references: [user.id],
      relationName: 'programParticipant_userId_user_id',
    }),
    programParticipantTransactions: many(programParticipantTransaction),
    participantReassignmentHistories_fromParticipantId: many(
      participantReassignmentHistory,
      {
        relationName:
          'participantReassignmentHistory_fromParticipantId_programParticipant_id',
      },
    ),
    participantReassignmentHistories_toParticipantId: many(
      participantReassignmentHistory,
      {
        relationName:
          'participantReassignmentHistory_toParticipantId_programParticipant_id',
      },
    ),
    participantRefundHistories: many(participantRefundHistory),
    participantTransactionHistoryLogs: many(participantTransactionHistoryLog),
    programParticipantDetails: many(programParticipantDetails),
    registrationEmailDeliveryLogs: many(registrationEmailDeliveryLog),
  }),
);

export const programAccommodationRelations = relations(
  programAccommodation,
  ({ one, many }) => ({
    programParticipants: many(programParticipant),
    programParticipantTransactions: many(programParticipantTransaction),
    participantReassignmentHistories_fromCourseProgramAccommodationId: many(
      participantReassignmentHistory,
      {
        relationName:
          'participantReassignmentHistory_fromCourseProgramAccommodationId_programAccommodation_id',
      },
    ),
    participantReassignmentHistories_toCourseProgramAccommodationId: many(
      participantReassignmentHistory,
      {
        relationName:
          'participantReassignmentHistory_toCourseProgramAccommodationId_programAccommodation_id',
      },
    ),
    accommodationType: one(accommodationType, {
      fields: [programAccommodation.accommodationTypeId],
      references: [accommodationType.id],
    }),
    tenant: one(tenant, {
      fields: [programAccommodation.tenantId],
      references: [tenant.id],
    }),
    program: one(program, {
      fields: [programAccommodation.programId],
      references: [program.id],
    }),
  }),
);

export const programFeeRelations = relations(programFee, ({ one, many }) => ({
  programParticipants: many(programParticipant),
  participantReassignmentHistories_fromCourseProgramFeeLevelId: many(
    participantReassignmentHistory,
    {
      relationName:
        'participantReassignmentHistory_fromCourseProgramFeeLevelId_programFee_id',
    },
  ),
  participantReassignmentHistories_toCourseProgramFeeLevelId: many(
    participantReassignmentHistory,
    {
      relationName:
        'participantReassignmentHistory_toCourseProgramFeeLevelId_programFee_id',
    },
  ),
  orgProductFeeLevelConfig: one(orgProductFeeLevelConfig, {
    fields: [programFee.orgProductFeeLevelConfigId],
    references: [orgProductFeeLevelConfig.id],
  }),
  program: one(program, {
    fields: [programFee.programId],
    references: [program.id],
  }),
  tenant: one(tenant, {
    fields: [programFee.tenantId],
    references: [tenant.id],
  }),
}));

export const programScheduleRelations = relations(
  programSchedule,
  ({ one, many }) => ({
    programParticipants: many(programParticipant),
    program: one(program, {
      fields: [programSchedule.programId],
      references: [program.id],
    }),
    tenant: one(tenant, {
      fields: [programSchedule.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const programParticipantTransactionRelations = relations(
  programParticipantTransaction,
  ({ one, many }) => ({
    user_createdByUserId: one(user, {
      fields: [programParticipantTransaction.createdByUserId],
      references: [user.id],
      relationName: 'programParticipantTransaction_createdByUserId_user_id',
    }),
    programParticipant: one(programParticipant, {
      fields: [programParticipantTransaction.participantId],
      references: [programParticipant.id],
    }),
    paymentMethod: one(paymentMethod, {
      fields: [programParticipantTransaction.paymentMethodId],
      references: [paymentMethod.id],
    }),
    programAccommodation: one(programAccommodation, {
      fields: [programParticipantTransaction.programAccommodationId],
      references: [programAccommodation.id],
    }),
    program: one(program, {
      fields: [programParticipantTransaction.programId],
      references: [program.id],
    }),
    participantRefundHistory: one(participantRefundHistory, {
      fields: [programParticipantTransaction.refundHistoryId],
      references: [participantRefundHistory.id],
      relationName:
        'programParticipantTransaction_refundHistoryId_participantRefundHistory_id',
    }),
    user_sourceUserId: one(user, {
      fields: [programParticipantTransaction.sourceUserId],
      references: [user.id],
      relationName: 'programParticipantTransaction_sourceUserId_user_id',
    }),
    tenant: one(tenant, {
      fields: [programParticipantTransaction.tenantId],
      references: [tenant.id],
    }),
    user_updatedByUserId: one(user, {
      fields: [programParticipantTransaction.updatedByUserId],
      references: [user.id],
      relationName: 'programParticipantTransaction_updatedByUserId_user_id',
    }),
    participantRefundHistories_participantTransactionId: many(
      participantRefundHistory,
      {
        relationName:
          'participantRefundHistory_participantTransactionId_programParticipantTransaction_id',
      },
    ),
    participantRefundHistories_refundTransactionId: many(
      participantRefundHistory,
      {
        relationName:
          'participantRefundHistory_refundTransactionId_programParticipantTransaction_id',
      },
    ),
    participantTransactionHistoryLogs: many(participantTransactionHistoryLog),
  }),
);

export const participantRefundHistoryRelations = relations(
  participantRefundHistory,
  ({ one, many }) => ({
    programParticipantTransactions: many(programParticipantTransaction, {
      relationName:
        'programParticipantTransaction_refundHistoryId_participantRefundHistory_id',
    }),
    user_approvedByUserId: one(user, {
      fields: [participantRefundHistory.approvedByUserId],
      references: [user.id],
      relationName: 'participantRefundHistory_approvedByUserId_user_id',
    }),
    organization: one(organization, {
      fields: [participantRefundHistory.organizationId],
      references: [organization.id],
    }),
    programParticipant: one(programParticipant, {
      fields: [participantRefundHistory.participantId],
      references: [programParticipant.id],
    }),
    programParticipantTransaction_participantTransactionId: one(
      programParticipantTransaction,
      {
        fields: [participantRefundHistory.participantTransactionId],
        references: [programParticipantTransaction.id],
        relationName:
          'participantRefundHistory_participantTransactionId_programParticipantTransaction_id',
      },
    ),
    paymentMethod: one(paymentMethod, {
      fields: [participantRefundHistory.paymentMethodId],
      references: [paymentMethod.id],
    }),
    program: one(program, {
      fields: [participantRefundHistory.programId],
      references: [program.id],
    }),
    programParticipantTransaction_refundTransactionId: one(
      programParticipantTransaction,
      {
        fields: [participantRefundHistory.refundTransactionId],
        references: [programParticipantTransaction.id],
        relationName:
          'participantRefundHistory_refundTransactionId_programParticipantTransaction_id',
      },
    ),
    user_requestedByUserId: one(user, {
      fields: [participantRefundHistory.requestedByUserId],
      references: [user.id],
      relationName: 'participantRefundHistory_requestedByUserId_user_id',
    }),
    tenant: one(tenant, {
      fields: [participantRefundHistory.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const orgProductDiscountCodeRelations = relations(
  orgProductDiscountCode,
  ({ one }) => ({
    user_approvedByUserId: one(user, {
      fields: [orgProductDiscountCode.approvedByUserId],
      references: [user.id],
      relationName: 'orgProductDiscountCode_approvedByUserId_user_id',
    }),
    user_createdByUserId: one(user, {
      fields: [orgProductDiscountCode.createdByUserId],
      references: [user.id],
      relationName: 'orgProductDiscountCode_createdByUserId_user_id',
    }),
    organization: one(organization, {
      fields: [orgProductDiscountCode.organizationId],
      references: [organization.id],
    }),
    orgProduct: one(orgProduct, {
      fields: [orgProductDiscountCode.organizationProductId],
      references: [orgProduct.id],
    }),
    user_requestedByUserId: one(user, {
      fields: [orgProductDiscountCode.requestedByUserId],
      references: [user.id],
      relationName: 'orgProductDiscountCode_requestedByUserId_user_id',
    }),
    tenant: one(tenant, {
      fields: [orgProductDiscountCode.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const programAdminRelations = relations(programAdmin, ({ one }) => ({
  program: one(program, {
    fields: [programAdmin.programId],
    references: [program.id],
  }),
  tenant: one(tenant, {
    fields: [programAdmin.tenantId],
    references: [tenant.id],
  }),
  user: one(user, {
    fields: [programAdmin.userId],
    references: [user.id],
  }),
}));

export const programPafRelations = relations(programPaf, ({ one, many }) => ({
  program: one(program, {
    fields: [programPaf.programId],
    references: [program.id],
  }),
  tenant: one(tenant, {
    fields: [programPaf.tenantId],
    references: [tenant.id],
  }),
  programPafActivities: many(programPafActivity),
  programPafExpenses: many(programPafExpense),
  programPafRevenues: many(programPafRevenue),
}));

export const masterCityRelations = relations(masterCity, ({ one }) => ({
  country: one(country, {
    fields: [masterCity.countryId],
    references: [country.id],
  }),
  masterState: one(masterState, {
    fields: [masterCity.stateId],
    references: [masterState.id],
  }),
}));

export const masterStateRelations = relations(masterState, ({ one, many }) => ({
  masterCities: many(masterCity),
  country: one(country, {
    fields: [masterState.countryId],
    references: [country.id],
  }),
}));

export const orgCalendarConfigRelations = relations(
  orgCalendarConfig,
  ({ one }) => ({
    organization: one(organization, {
      fields: [orgCalendarConfig.organizationId],
      references: [organization.id],
    }),
    tenant: one(tenant, {
      fields: [orgCalendarConfig.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const participantReassignmentHistoryRelations = relations(
  participantReassignmentHistory,
  ({ one }) => ({
    programAccommodation_fromCourseProgramAccommodationId: one(
      programAccommodation,
      {
        fields: [
          participantReassignmentHistory.fromCourseProgramAccommodationId,
        ],
        references: [programAccommodation.id],
        relationName:
          'participantReassignmentHistory_fromCourseProgramAccommodationId_programAccommodation_id',
      },
    ),
    programFee_fromCourseProgramFeeLevelId: one(programFee, {
      fields: [participantReassignmentHistory.fromCourseProgramFeeLevelId],
      references: [programFee.id],
      relationName:
        'participantReassignmentHistory_fromCourseProgramFeeLevelId_programFee_id',
    }),
    programAccommodation_toCourseProgramAccommodationId: one(
      programAccommodation,
      {
        fields: [participantReassignmentHistory.toCourseProgramAccommodationId],
        references: [programAccommodation.id],
        relationName:
          'participantReassignmentHistory_toCourseProgramAccommodationId_programAccommodation_id',
      },
    ),
    programFee_toCourseProgramFeeLevelId: one(programFee, {
      fields: [participantReassignmentHistory.toCourseProgramFeeLevelId],
      references: [programFee.id],
      relationName:
        'participantReassignmentHistory_toCourseProgramFeeLevelId_programFee_id',
    }),
    user_approvedByUserId: one(user, {
      fields: [participantReassignmentHistory.approvedByUserId],
      references: [user.id],
      relationName: 'participantReassignmentHistory_approvedByUserId_user_id',
    }),
    programParticipant_fromParticipantId: one(programParticipant, {
      fields: [participantReassignmentHistory.fromParticipantId],
      references: [programParticipant.id],
      relationName:
        'participantReassignmentHistory_fromParticipantId_programParticipant_id',
    }),
    program_fromProgramId: one(program, {
      fields: [participantReassignmentHistory.fromProgramId],
      references: [program.id],
      relationName: 'participantReassignmentHistory_fromProgramId_program_id',
    }),
    organization: one(organization, {
      fields: [participantReassignmentHistory.organizationId],
      references: [organization.id],
    }),
    user_raisedByUserId: one(user, {
      fields: [participantReassignmentHistory.raisedByUserId],
      references: [user.id],
      relationName: 'participantReassignmentHistory_raisedByUserId_user_id',
    }),
    tenant: one(tenant, {
      fields: [participantReassignmentHistory.tenantId],
      references: [tenant.id],
    }),
    programParticipant_toParticipantId: one(programParticipant, {
      fields: [participantReassignmentHistory.toParticipantId],
      references: [programParticipant.id],
      relationName:
        'participantReassignmentHistory_toParticipantId_programParticipant_id',
    }),
    program_toProgramId: one(program, {
      fields: [participantReassignmentHistory.toProgramId],
      references: [program.id],
      relationName: 'participantReassignmentHistory_toProgramId_program_id',
    }),
  }),
);

export const programContactInfoRelations = relations(
  programContactInfo,
  ({ one }) => ({
    program: one(program, {
      fields: [programContactInfo.programId],
      references: [program.id],
    }),
    tenant: one(tenant, {
      fields: [programContactInfo.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const participantTransactionHistoryLogRelations = relations(
  participantTransactionHistoryLog,
  ({ one }) => ({
    user: one(user, {
      fields: [participantTransactionHistoryLog.modifiedByUserId],
      references: [user.id],
    }),
    organization: one(organization, {
      fields: [participantTransactionHistoryLog.organizationId],
      references: [organization.id],
    }),
    programParticipant: one(programParticipant, {
      fields: [participantTransactionHistoryLog.participantId],
      references: [programParticipant.id],
    }),
    tenant: one(tenant, {
      fields: [participantTransactionHistoryLog.tenantId],
      references: [tenant.id],
    }),
    programParticipantTransaction: one(programParticipantTransaction, {
      fields: [participantTransactionHistoryLog.participantTransactionId],
      references: [programParticipantTransaction.id],
    }),
  }),
);

export const productTagRelations = relations(productTag, ({ one }) => ({
  product: one(product, {
    fields: [productTag.productId],
    references: [product.id],
  }),
  tag: one(tag, {
    fields: [productTag.tagId],
    references: [tag.id],
  }),
}));

export const tagRelations = relations(tag, ({ many }) => ({
  productTags: many(productTag),
}));

export const programLanguageRelations = relations(
  programLanguage,
  ({ one }) => ({
    program: one(program, {
      fields: [programLanguage.programId],
      references: [program.id],
    }),
    tenant: one(tenant, {
      fields: [programLanguage.tenantId],
      references: [tenant.id],
    }),
    orgLanguage: one(orgLanguage, {
      fields: [programLanguage.languageId],
      references: [orgLanguage.id],
    }),
  }),
);

export const programPafActivityRelations = relations(
  programPafActivity,
  ({ one }) => ({
    programPaf: one(programPaf, {
      fields: [programPafActivity.programPafId],
      references: [programPaf.id],
    }),
    tenant: one(tenant, {
      fields: [programPafActivity.tenantId],
      references: [tenant.id],
    }),
    user: one(user, {
      fields: [programPafActivity.userId],
      references: [user.id],
    }),
  }),
);

export const programPafExpenseRelations = relations(
  programPafExpense,
  ({ one }) => ({
    orgPafExpenseCategory: one(orgPafExpenseCategory, {
      fields: [programPafExpense.organizationPafExpenseCategoryId],
      references: [orgPafExpenseCategory.id],
    }),
    paymentMethod: one(paymentMethod, {
      fields: [programPafExpense.paymentMethodId],
      references: [paymentMethod.id],
    }),
    tenant: one(tenant, {
      fields: [programPafExpense.tenantId],
      references: [tenant.id],
    }),
    tenantVatConditionOption: one(tenantVatConditionOption, {
      fields: [programPafExpense.tenantVatConditionOptionId],
      references: [tenantVatConditionOption.id],
    }),
    tenantVatRateOption: one(tenantVatRateOption, {
      fields: [programPafExpense.tenantVatRateOptionId],
      references: [tenantVatRateOption.id],
    }),
    user: one(user, {
      fields: [programPafExpense.userId],
      references: [user.id],
    }),
    programPaf: one(programPaf, {
      fields: [programPafExpense.programPafId],
      references: [programPaf.id],
    }),
  }),
);

export const programPafRevenueRelations = relations(
  programPafRevenue,
  ({ one }) => ({
    organization: one(organization, {
      fields: [programPafRevenue.organizationId],
      references: [organization.id],
    }),
    paymentMethod: one(paymentMethod, {
      fields: [programPafRevenue.paymentMethodId],
      references: [paymentMethod.id],
    }),
    programPaf: one(programPaf, {
      fields: [programPafRevenue.programPafId],
      references: [programPaf.id],
    }),
  }),
);

export const programParticipantDetailsRelations = relations(
  programParticipantDetails,
  ({ one }) => ({
    programParticipant: one(programParticipant, {
      fields: [programParticipantDetails.participantId],
      references: [programParticipant.id],
    }),
  }),
);

export const registrationEmailDeliveryLogRelations = relations(
  registrationEmailDeliveryLog,
  ({ one }) => ({
    programParticipantsScheduledEmail_programParticipantEmailScheduledId: one(
      programParticipantsScheduledEmails,
      {
        fields: [
          registrationEmailDeliveryLog.programParticipantEmailScheduledId,
        ],
        references: [programParticipantsScheduledEmails.id],
        relationName:
          'registrationEmailDeliveryLog_programParticipantEmailScheduledId_programParticipantsScheduledEmails_id',
      },
    ),
    programParticipantsScheduledEmail_programParticipantsScheduledEmailId: one(
      programParticipantsScheduledEmails,
      {
        fields: [
          registrationEmailDeliveryLog.programParticipantsScheduledEmailId,
        ],
        references: [programParticipantsScheduledEmails.id],
        relationName:
          'registrationEmailDeliveryLog_programParticipantsScheduledEmailId_programParticipantsScheduledEmails_id',
      },
    ),
    programParticipant: one(programParticipant, {
      fields: [registrationEmailDeliveryLog.participantRegistrationId],
      references: [programParticipant.id],
    }),
  }),
);

export const programParticipantsScheduledEmailsRelations = relations(
  programParticipantsScheduledEmails,
  ({ one, many }) => ({
    registrationEmailDeliveryLogs_programParticipantEmailScheduledId: many(
      registrationEmailDeliveryLog,
      {
        relationName:
          'registrationEmailDeliveryLog_programParticipantEmailScheduledId_programParticipantsScheduledEmails_id',
      },
    ),
    registrationEmailDeliveryLogs_programParticipantsScheduledEmailId: many(
      registrationEmailDeliveryLog,
      {
        relationName:
          'registrationEmailDeliveryLog_programParticipantsScheduledEmailId_programParticipantsScheduledEmails_id',
      },
    ),
    user: one(user, {
      fields: [programParticipantsScheduledEmails.createdByUserId],
      references: [user.id],
    }),
    orgProduct: one(orgProduct, {
      fields: [programParticipantsScheduledEmails.orgProductId],
      references: [orgProduct.id],
    }),
    organization: one(organization, {
      fields: [programParticipantsScheduledEmails.organizationId],
      references: [organization.id],
    }),
    program: one(program, {
      fields: [programParticipantsScheduledEmails.programId],
      references: [program.id],
    }),
    tenant: one(tenant, {
      fields: [programParticipantsScheduledEmails.tenantId],
      references: [tenant.id],
    }),
  }),
);

export const programQueueTasksRelations = relations(
  programQueueTasks,
  ({ one }) => ({
    program: one(program, {
      fields: [programQueueTasks.programId],
      references: [program.id],
    }),
  }),
);

export const syncSettingLogRelations = relations(syncSettingLog, ({ one }) => ({
  tenant: one(tenant, {
    fields: [syncSettingLog.tenantId],
    references: [tenant.id],
  }),
}));

export const tenantCountryRelations = relations(tenantCountry, ({ one }) => ({
  country: one(country, {
    fields: [tenantCountry.countryId],
    references: [country.id],
  }),
  tenant: one(tenant, {
    fields: [tenantCountry.tenantId],
    references: [tenant.id],
  }),
}));

export const userBrowserHistoryRelations = relations(
  userBrowserHistory,
  ({ one }) => ({
    tenant: one(tenant, {
      fields: [userBrowserHistory.tenantId],
      references: [tenant.id],
    }),
    user: one(user, {
      fields: [userBrowserHistory.userId],
      references: [user.id],
    }),
  }),
);

export const userDataPreferenceRelations = relations(
  userDataPreference,
  ({ one }) => ({
    tenant: one(tenant, {
      fields: [userDataPreference.tenantId],
      references: [tenant.id],
    }),
    user: one(user, {
      fields: [userDataPreference.userId],
      references: [user.id],
    }),
  }),
);

export const userEmailHistoryLogRelations = relations(
  userEmailHistoryLog,
  ({ one }) => ({
    user: one(user, {
      fields: [userEmailHistoryLog.userId],
      references: [user.id],
    }),
  }),
);

export const userEmailInvitationLogRelations = relations(
  userEmailInvitationLog,
  ({ one }) => ({
    tenant: one(tenant, {
      fields: [userEmailInvitationLog.tenantId],
      references: [tenant.id],
    }),
    user: one(user, {
      fields: [userEmailInvitationLog.userId],
      references: [user.id],
    }),
  }),
);

export const userPreferenceRelations = relations(userPreference, ({ one }) => ({
  user: one(user, {
    fields: [userPreference.userId],
    references: [user.id],
  }),
}));
