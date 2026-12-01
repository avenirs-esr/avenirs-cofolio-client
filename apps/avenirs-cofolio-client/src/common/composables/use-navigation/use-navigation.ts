import type { EActivityThematic } from '@avenirs-esr/shared/api/avenir-esr'
import type { NavigationFailure, RouteLocationRaw } from 'vue-router'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/common/constants'

export function useNavigation () {
  const router = useRouter()

  function navigate (to: string | RouteLocationRaw, replace?: boolean) {
    return replace ? router.replace(to) : router.push(to)
  }

  const navigateToAuthLogin = () => {
    return navigate(ROUTES.AUTH.LOGIN)
  }

  const navigateToStudentActivitiesCatalog = (
    { thematic, id, replace }: { thematic?: EActivityThematic, id?: string, replace?: boolean } = {
      thematic: undefined,
      id: undefined,
      replace: false,
    },
  ) => {
    const to = {
      name: ROUTES.STUDENT.ACTIVITIES_CATALOG.name,
      params: { thematic, id },
    }
    return navigate(to, replace)
  }

  const navigateToStudentWidgetActivityCatalog = ({
    thematic,
    id,
    replace,
  }: {
    thematic: EActivityThematic
    id: string
    replace?: boolean
  }) => {
    const to = {
      name: ROUTES.STUDENT.WIDGET_ACTIVITY_CATALOG.name,
      params: { thematic, id },
    }
    return navigate(to, replace)
  }

  const navigateToStudentDeclaredExperience = ({ id, replace }: { id?: string, replace?: boolean }) => {
    const to = {
      name: ROUTES.STUDENT.DECLARED_EXPERIENCE.name,
      params: { id },
    }
    return navigate(to, replace)
  }

  const navigateToStudentUpdateDeclaredExperience = ({ replace }: { replace?: boolean }) => {
    return navigate(ROUTES.STUDENT.UPDATE_DECLARED_EXPERIENCE, replace)
  }

  const navigateToStudentDeliverables = () => {
    return navigate(ROUTES.STUDENT.DELIVERABLES)
  }

  const navigateToStudentEvents = () => {
    return navigate(ROUTES.STUDENT.EVENTS)
  }

  const navigateToStudentHome = () => {
    return navigate(ROUTES.STUDENT.HOME)
  }

  const navigateToStudentBuildProject = (replace?: boolean) => {
    return navigate(ROUTES.STUDENT.BUILD_PROJECT, replace)
  }

  const navigateToStudentToolsKitBuildProject = (replace?: boolean) => {
    return navigate(ROUTES.STUDENT.TOOLS_KIT_BUILD_PROJECT, replace)
  }

  const navigateToStudentSelfKnowledgeCategory = ({ categoryId, elementId }: { categoryId: string, elementId: string }) => {
    return navigate({
      name: ROUTES.STUDENT.SELFKNOWLEDGE_CATEGORY.name,
      params: { id: categoryId },
      query: elementId ? { elementId } : undefined,
    })
  }

  const navigateToStudentToolsKitSelfKnowledgeCategory = ({ categoryId, elementId }: { categoryId: string, elementId: string }) => {
    return navigate({
      name: ROUTES.STUDENT.TOOLS_KIT_SELFKNOWLEDGE_CATEGORY.name,
      params: { id: categoryId },
      query: elementId ? { elementId } : undefined,
    })
  }

  const navigateToStudentSelfKnowledgeElementUpdate = ({
    categoryId,
    elementId,
    replace,
  }: {
    categoryId: string
    elementId: string
    replace?: boolean
  }) => {
    const to = {
      name: ROUTES.STUDENT.SELFKNOWLEDGE_ELEMENT_UPDATE.name,
      params: { categoryId, elementId },
    }
    return navigate(to, replace)
  }

  const navigateToStudentToolsKitSelfKnowledgeElementUpdate = ({
    categoryId,
    elementId,
    replace,
  }: {
    categoryId: string
    elementId: string
    replace?: boolean
  }) => {
    const to = {
      name: ROUTES.STUDENT.TOOLS_KIT_SELFKNOWLEDGE_ELEMENT_UPDATE.name,
      params: { categoryId, elementId },
    }
    return navigate(to, replace)
  }

  const navigateToStudentProjectDeclaredSkill = () => {
    return navigate(ROUTES.STUDENT.DECLARED_SKILL)
  }

  const navigateToStudentToolsKitSkill = () => {
    return navigate(ROUTES.STUDENT.TOOLS_KIT_SKILL)
  }

  const navigateToStudentSkills = ({ replace }: { replace?: boolean }) => {
    return navigate(ROUTES.STUDENT.SKILLS, replace)
  }

  const navigateToStudentToolsKitSkills = ({ replace }: { replace?: boolean }) => {
    return navigate(ROUTES.STUDENT.TOOLS_KIT_SKILLS, replace)
  }

  const navigateToStudentProjectActivities = ({ replace }: { replace?: boolean } = { replace: false }) => {
    const to = {
      name: ROUTES.STUDENT.ACTIVITIES.name,
    }
    return navigate(to, replace)
  }

  const navigateToStudentTrace = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STUDENT.TRACE.name,
      params: { id },
    })
  }

  const navigateToStudentTraces = ({ replace }: { replace?: boolean } = { replace: false }) => {
    return navigate(ROUTES.STUDENT.TOOLS_TRACES, replace)
  }

  const navigateToStudentDeclaredPrograms = ({ replace }: { replace?: boolean }) => {
    return navigate(ROUTES.STUDENT.PERSONAL_CAREER_DECLARED_PROGRAMS, replace)
  }

  const navigateToStudentToolsKitDeclaredPrograms = ({ replace }: { replace?: boolean }) => {
    return navigate(ROUTES.STUDENT.TOOLS_KIT_DECLARED_PROGRAMS, replace)
  }

  const navigateToStudentDeclaredExperiences = ({ replace }: { replace?: boolean }) => {
    return navigate(ROUTES.STUDENT.PERSONAL_CAREER_EXPERIENCES, replace)
  }

  const navigateToStudentUpdateDeclaredSkill = () => {
    return navigate(ROUTES.STUDENT.UPDATE_DECLARED_SKILL)
  }

  const navigateToStudentToolsKitUpdateSkill = () => {
    return navigate(ROUTES.STUDENT.TOOLS_KIT_UPDATE_SKILL)
  }

  const navigateToStudentUpdateDeclaredProgram = () => {
    return navigate(ROUTES.STUDENT.PERSONAL_CAREER_UPDATE_DECLARED_PROGRAM)
  }

  const navigateToStudentToolsKitUpdateDeclaredProgram = () => {
    return navigate(ROUTES.STUDENT.TOOLS_KIT_UPDATE_DECLARED_PROGRAM)
  }

  const navigateToActivity = ({ id, thematic }: { id?: string, thematic?: string }) => {
    const to = {
      name: ROUTES.STUDENT.ACTIVITY.name,
      params: { id, thematic },
    }
    return navigate(to)
  }

  const navigateToStaffAdminLocalTool = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STAFF.ADMIN.TOOL.LOCAL.name,
      params: { id },
    })
  }

  const navigateToStaffAdminRegionalTool = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name,
      params: { id },
    })
  }

  const navigateToStaffAdminTools = (replace?: boolean) => {
    return navigate(ROUTES.STAFF.ADMIN.TOOLS, replace)
  }

  const navigateToStaffAdminUpdateLocalTool = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STAFF.ADMIN.TOOL.UPDATE.LOCAL.name,
      params: { id },
    })
  }

  const navigateToStaffAdminUpdateRegionalTool = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STAFF.ADMIN.TOOL.UPDATE.REGIONAL.name,
      params: { id },
    })
  }

  const navigateToStaffHome = (): Promise<NavigationFailure | void | undefined> => {
    return navigate(ROUTES.STAFF.HOME)
  }

  const navigateToStaffStudentTrackingActivityFeedbackDetails = ({
    feedbackId,
  }: {
    feedbackId: string
  }): Promise<NavigationFailure | void | undefined> => {
    return navigate({
      name: ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.name,
      params: { feedbackId },
    })
  }

  const navigateToStaffActivityFeedbackDetails = ({
    feedbackId,
  }: {
    feedbackId: string
  }): Promise<NavigationFailure | void | undefined> => {
    return navigate({
      name: ROUTES.STAFF.ACTIVITY_FEEDBACK.name,
      params: { feedbackId },
    })
  }

  const navigateToFeedbacks = ({ activityId }: { activityId?: string } = {}): Promise<NavigationFailure | void | undefined> => {
    return navigate({
      name: ROUTES.STAFF.STUDENT_TRACKING.FEEDBACKS.name,
      query: { activityId },
    })
  }

  const navigateToAssessments = (): Promise<NavigationFailure | void | undefined> => {
    return navigate(ROUTES.STAFF.STUDENT_TRACKING.ASSESSMENTS.name)
  }

  const navigateToStaffActivities = (replace?: boolean) => {
    return navigate(ROUTES.STAFF.ACTIVITIES, replace)
  }

  const navigateToStaffActivitiesEditNationalActivity = ({ id, replace }: { id: string, replace?: boolean }) => {
    const to = {
      name: ROUTES.STAFF.ACTIVITIES_EDIT_NATIONAL_ACTIVITY.name,
      params: { id },
    }
    return navigate(to, replace)
  }

  const navigateToStaffActivityCatalog = ({ status, id }: { status: string, id: string }) => {
    return navigate({
      name: ROUTES.STAFF.ACTIVITY_CATALOG.name,
      params: { status, id },
    })
  }

  const navigateToStudentUpdateTrace = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STUDENT.UPDATE_TRACE.name,
      params: { id },
    })
  }

  const navigateToStudentToolsTrace = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STUDENT.TOOLS_TRACE.name,
      params: { id },
    })
  }

  const navigateToStudentToolsKitTrace = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STUDENT.TOOLS_KIT_TRACE.name,
      params: { id },
    })
  }

  const navigateToStudentToolsKitUpdateTrace = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STUDENT.TOOLS_KIT_UPDATE_TRACE.name,
      params: { id },
    })
  }

  const navigateToStudentToolsUpdateTrace = ({ id }: { id: string }) => {
    return navigate({
      name: ROUTES.STUDENT.TOOLS_UPDATE_TRACE.name,
      params: { id },
    })
  }

  return {
    navigateToAuthLogin,
    navigateToStudentActivitiesCatalog,
    navigateToStudentWidgetActivityCatalog,
    navigateToStudentDeclaredExperience,
    navigateToStudentUpdateDeclaredExperience,
    navigateToStudentDeliverables,
    navigateToStudentEvents,
    navigateToStudentHome,
    navigateToStudentBuildProject,
    navigateToStudentToolsKitBuildProject,
    navigateToStudentSelfKnowledgeCategory,
    navigateToStudentToolsKitSelfKnowledgeCategory,
    navigateToStudentSelfKnowledgeElementUpdate,
    navigateToStudentToolsKitSelfKnowledgeElementUpdate,
    navigateToStudentProjectDeclaredSkill,
    navigateToStudentToolsKitSkill,
    navigateToStudentSkills,
    navigateToStudentToolsKitSkills,
    navigateToStudentProjectActivities,
    navigateToStudentTrace,
    navigateToStudentTraces,
    navigateToStudentDeclaredExperiences,
    navigateToStudentDeclaredPrograms,
    navigateToStudentToolsKitDeclaredPrograms,
    navigateToStudentUpdateDeclaredSkill,
    navigateToStudentToolsKitUpdateSkill,
    navigateToStudentUpdateDeclaredProgram,
    navigateToStudentToolsKitUpdateDeclaredProgram,
    navigateToStaffAdminLocalTool,
    navigateToStaffAdminRegionalTool,
    navigateToStaffAdminTools,
    navigateToStaffAdminUpdateLocalTool,
    navigateToStaffAdminUpdateRegionalTool,
    navigateToStaffHome,
    navigateToStaffStudentTrackingActivityFeedbackDetails,
    navigateToActivity,
    navigateToStaffActivityFeedbackDetails,
    navigateToFeedbacks,
    navigateToAssessments,
    navigateToStaffActivities,
    navigateToStaffActivitiesEditNationalActivity,
    navigateToStaffActivityCatalog,
    navigateToStudentUpdateTrace,
    navigateToStudentToolsUpdateTrace,
    navigateToStudentToolsTrace,
    navigateToStudentToolsKitTrace,
    navigateToStudentToolsKitUpdateTrace,
  }
}
