import {
  accessHandlers,
  getStaffScopeInstitutionsErrorHandler,
  getStaffScopeInstitutionsOnlyPrimaryHandler,
  getStaffScopeInstitutionsOnlySecondaryHandler,
} from '@avenirs-esr/shared/mocks/msw/access'
import { toolsHandlers } from '@avenirs-esr/shared/mocks/msw/tools'
import { cguHandlers } from '@/__mocks__/msw/handlers/shared/cgu.handlers'
import { externalUserHandlers } from '@/__mocks__/msw/handlers/shared/external-user.handlers'
import { filesHandlers } from '@/__mocks__/msw/handlers/shared/files.handlers'
import { genericHandlers } from '@/__mocks__/msw/handlers/shared/generic.handlers'
import { notificationsHandlers } from '@/__mocks__/msw/handlers/shared/notifications.handlers'
import { staffsActivitiesHandlers } from '@/__mocks__/msw/handlers/staffs/activities.handlers'
import { staffAffiliationsHandlers } from '@/__mocks__/msw/handlers/staffs/affiliations.handlers'
import { assessmentsHandlers } from '@/__mocks__/msw/handlers/staffs/assessments.handlers'
import { feedbacksHandlers } from '@/__mocks__/msw/handlers/staffs/feedbacks.handlers'
import { staffGroupsHandlers } from '@/__mocks__/msw/handlers/staffs/groups.handlers'
import { staffNotificationsHandlers } from '@/__mocks__/msw/handlers/staffs/notifications.handlers'
import { staffsScopeHandlers } from '@/__mocks__/msw/handlers/staffs/staff-scope.handlers'
import { staffUserHandlers } from '@/__mocks__/msw/handlers/staffs/user.handlers'
import { activitiesHandlers } from '@/__mocks__/msw/handlers/student/activities.handlers'
import { activityFeedbacksHandlers as studentFeedbacksHandlers } from '@/__mocks__/msw/handlers/student/activity-feedbacks.handlers'
import { associationsHandlers } from '@/__mocks__/msw/handlers/student/associations.handlers'
import { backOfficeHandlers } from '@/__mocks__/msw/handlers/student/back-office.handlers'
import { declaredExperiencesHandlers } from '@/__mocks__/msw/handlers/student/declaredExperiences.handlers'
import { declaredProgramsHandlers } from '@/__mocks__/msw/handlers/student/declaredPrograms.handlers'
import { studentKitHandlers } from '@/__mocks__/msw/handlers/student/kit.handlers'
import { studentNotificationsHandlers } from '@/__mocks__/msw/handlers/student/notifications.handlers'
import { overviewsHandlers } from '@/__mocks__/msw/handlers/student/overviews.handlers'
import { selfKnowledgeHandlers } from '@/__mocks__/msw/handlers/student/self-knowledge.handlers'
import { skillsHandlers } from '@/__mocks__/msw/handlers/student/skills.handlers'
import { tracesHandlers } from '@/__mocks__/msw/handlers/student/traces.handlers'
import { studentUserHandlers } from '@/__mocks__/msw/handlers/student/user.handlers'

export {
  getStaffScopeInstitutionsErrorHandler,
  getStaffScopeInstitutionsOnlyPrimaryHandler,
  getStaffScopeInstitutionsOnlySecondaryHandler,
}

export const handlers = [
  ...cguHandlers,
  ...filesHandlers,
  ...notificationsHandlers,
  ...staffNotificationsHandlers,
  ...staffGroupsHandlers,
  ...staffUserHandlers,
  ...staffAffiliationsHandlers,
  ...assessmentsHandlers,
  ...studentNotificationsHandlers,
  ...studentUserHandlers,
  ...feedbacksHandlers,
  ...studentFeedbacksHandlers,
  ...backOfficeHandlers,
  ...associationsHandlers,
  ...declaredExperiencesHandlers,
  ...declaredProgramsHandlers,
  ...selfKnowledgeHandlers,
  ...skillsHandlers,
  ...staffsActivitiesHandlers,
  ...staffsScopeHandlers,
  ...feedbacksHandlers,
  ...tracesHandlers,
  ...activitiesHandlers,
  ...overviewsHandlers,
  ...studentKitHandlers,
  ...genericHandlers,
  ...externalUserHandlers,
  ...toolsHandlers,
  ...accessHandlers,
]
