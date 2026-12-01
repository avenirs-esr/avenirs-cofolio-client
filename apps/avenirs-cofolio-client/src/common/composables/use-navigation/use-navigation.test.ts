import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EActivityThematic } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComposable } from 'tests/utils'
import { beforeEach, expect, vi } from 'vitest'
import { useNavigation } from '@/common/composables/use-navigation/use-navigation'
import { ROUTES } from '@/common/constants'

const pushMock = vi.fn()
const replaceMock = vi.fn()

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: pushMock,
    replace: replaceMock,
  }),
}))

BddTest().given('a useNavigation composable', () => {
  let navigation: ReturnType<typeof useNavigation>

  beforeEach(() => {
    vi.clearAllMocks()

    const { result } = mountComposable(useNavigation, {})
    navigation = result
  })

  BddTest().when('trying to navigate to auth login', () => {
    BddTest().then('it should navigate to auth login', () => {
      navigation.navigateToAuthLogin()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.AUTH.LOGIN)
    })
  })

  BddTest().when('trying to navigate to learner activities catalog without parameters', () => {
    BddTest().then('it should navigate to learner activities catalog', () => {
      navigation.navigateToStudentActivitiesCatalog()

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.ACTIVITIES_CATALOG.name,
        params: {
          id: undefined,
          thematic: undefined,
        },
      })
    })
  })

  BddTest().when('trying to navigate to learner activities catalog with thematic and id', () => {
    BddTest().then('it should navigate to learner activities catalog with thematic and id', () => {
      navigation.navigateToStudentActivitiesCatalog({
        thematic: EActivityThematic.RESUMES,
        id: 'some-id',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.ACTIVITIES_CATALOG.name,
        params: {
          id: 'some-id',
          thematic: EActivityThematic.RESUMES,
        },
      })
    })
  })

  BddTest().when('trying to navigate to learner activities catalog with replace', () => {
    BddTest().then('it should navigate to learner activities catalog with replace', () => {
      navigation.navigateToStudentActivitiesCatalog({ replace: true })

      expect(replaceMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.ACTIVITIES_CATALOG.name,
        params: {
          id: undefined,
          thematic: undefined,
        },
      })
    })
  })

  BddTest().when('trying to navigate to learner widget activity catalog with thematic and id', () => {
    BddTest().then('it should navigate to learner widget activity catalog with thematic and id', () => {
      navigation.navigateToStudentWidgetActivityCatalog({
        thematic: EActivityThematic.RESUMES,
        id: 'some-id',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.WIDGET_ACTIVITY_CATALOG.name,
        params: {
          id: 'some-id',
          thematic: EActivityThematic.RESUMES,
        },
      })
    })
  })

  BddTest().when('trying to navigate to learner declared experience', () => {
    BddTest().then('it should navigate to learner declared experience', () => {
      navigation.navigateToStudentDeclaredExperience({ id: 'exp-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.DECLARED_EXPERIENCE.name,
        params: { id: 'exp-123' },
      })
    })
  })

  BddTest().when('trying to navigate to learner declared experience with replace', () => {
    BddTest().then('it should replace the current route with learner declared experience', () => {
      navigation.navigateToStudentDeclaredExperience({ id: 'exp-123', replace: true })

      expect(replaceMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.DECLARED_EXPERIENCE.name,
        params: { id: 'exp-123' },
      })
    })
  })

  BddTest().when('trying to navigate to learner update declared experience', () => {
    BddTest().then('it should navigate to learner update declared experience', () => {
      navigation.navigateToStudentUpdateDeclaredExperience({})

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.UPDATE_DECLARED_EXPERIENCE)
    })
  })

  BddTest().when('trying to navigate to learner update declared experience with replace', () => {
    BddTest().then('it should replace the current route with learner update declared experience', () => {
      navigation.navigateToStudentUpdateDeclaredExperience({ replace: true })

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STUDENT.UPDATE_DECLARED_EXPERIENCE)
    })
  })

  BddTest().when('trying to navigate to learner deliverables', () => {
    BddTest().then('it should navigate to learner deliverables', () => {
      navigation.navigateToStudentDeliverables()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.DELIVERABLES)
    })
  })

  BddTest().when('trying to navigate to learner events', () => {
    BddTest().then('it should navigate to learner events', () => {
      navigation.navigateToStudentEvents()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.EVENTS)
    })
  })

  BddTest().when('trying to navigate to learner home', () => {
    BddTest().then('it should navigate to learner home', () => {
      navigation.navigateToStudentHome()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.HOME)
    })
  })

  BddTest().when('trying to navigate to learner build project', () => {
    BddTest().then('it should navigate to learner build project', () => {
      navigation.navigateToStudentBuildProject()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.BUILD_PROJECT)
    })
  })

  BddTest().when('trying to navigate to learner build project with replace', () => {
    BddTest().then('it should replace the current route with learner build project', () => {
      navigation.navigateToStudentBuildProject(true)

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STUDENT.BUILD_PROJECT)
    })
  })

  BddTest().when('trying to navigate to learner tools kit build project', () => {
    BddTest().then('it should navigate to learner tools kit build project', () => {
      navigation.navigateToStudentToolsKitBuildProject()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_BUILD_PROJECT)
    })
  })

  BddTest().when('trying to navigate to learner tools kit build project with replace', () => {
    BddTest().then('it should replace the current route with learner tools kit build project', () => {
      navigation.navigateToStudentToolsKitBuildProject(true)

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_BUILD_PROJECT)
    })
  })

  BddTest().when('trying to navigate to self-knowledge categories', () => {
    BddTest().then('it should navigate to self-knowledge categories', () => {
      navigation.navigateToStudentSelfKnowledgeCategory({
        categoryId: 'categoryId',
        elementId: 'elementId',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.SELFKNOWLEDGE_CATEGORY.name,
        params: { id: 'categoryId' },
        query: { elementId: 'elementId' },
      })
    })
  })

  BddTest().when('trying to navigate to self-knowledge categories without an element id', () => {
    BddTest().then('it should navigate without a query', () => {
      navigation.navigateToStudentSelfKnowledgeCategory({
        categoryId: 'categoryId',
        elementId: '',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.SELFKNOWLEDGE_CATEGORY.name,
        params: { id: 'categoryId' },
        query: undefined,
      })
    })
  })

  BddTest().when('trying to navigate to self-knowledge categories in the tools kit', () => {
    BddTest().then('it should use the tools kit category route and preserve the element query', () => {
      navigation.navigateToStudentToolsKitSelfKnowledgeCategory({
        categoryId: 'categoryId',
        elementId: 'elementId',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.TOOLS_KIT_SELFKNOWLEDGE_CATEGORY.name,
        params: { id: 'categoryId' },
        query: { elementId: 'elementId' },
      })
    })
  })

  BddTest().when('trying to navigate to self-knowledge categories in the tools kit without an element id', () => {
    BddTest().then('it should navigate without a query', () => {
      navigation.navigateToStudentToolsKitSelfKnowledgeCategory({
        categoryId: 'categoryId',
        elementId: '',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.TOOLS_KIT_SELFKNOWLEDGE_CATEGORY.name,
        params: { id: 'categoryId' },
        query: undefined,
      })
    })
  })

  BddTest().when('trying to navigate to self-knowledge elements update', () => {
    BddTest().then('it should navigate to self-knowledge elements update', () => {
      navigation.navigateToStudentSelfKnowledgeElementUpdate({
        categoryId: 'categoryId',
        elementId: 'elementId',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.SELFKNOWLEDGE_ELEMENT_UPDATE.name,
        params: { categoryId: 'categoryId', elementId: 'elementId' },
      })
    })
  })

  BddTest().when('trying to navigate to self-knowledge elements update with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStudentSelfKnowledgeElementUpdate({
        categoryId: 'categoryId',
        elementId: 'elementId',
        replace: true,
      })

      expect(replaceMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.SELFKNOWLEDGE_ELEMENT_UPDATE.name,
        params: { categoryId: 'categoryId', elementId: 'elementId' },
      })
    })
  })

  BddTest().when('trying to navigate to self-knowledge elements update in the tools kit', () => {
    BddTest().then('it should use the tools kit update route', () => {
      navigation.navigateToStudentToolsKitSelfKnowledgeElementUpdate({
        categoryId: 'categoryId',
        elementId: 'elementId',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.TOOLS_KIT_SELFKNOWLEDGE_ELEMENT_UPDATE.name,
        params: { categoryId: 'categoryId', elementId: 'elementId' },
      })
    })
  })

  BddTest().when('trying to navigate to learner project declared skill', () => {
    BddTest().then('it should navigate to learner project declared skill', () => {
      navigation.navigateToStudentProjectDeclaredSkill()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.DECLARED_SKILL)
    })
  })

  BddTest().when('trying to navigate to learner tools kit skill', () => {
    BddTest().then('it should navigate to learner tools kit skill', () => {
      navigation.navigateToStudentToolsKitSkill()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_SKILL)
    })
  })

  BddTest().when('trying to navigate to learner project skills', () => {
    BddTest().then('it should navigate to learner project skills', () => {
      navigation.navigateToStudentSkills({})

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.SKILLS)
    })
  })

  BddTest().when('trying to navigate to learner project skills with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStudentSkills({ replace: true })

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STUDENT.SKILLS)
    })
  })

  BddTest().when('trying to navigate to student tools kit skills', () => {
    BddTest().then('it should navigate to student tools kit skills', () => {
      navigation.navigateToStudentToolsKitSkills({})

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_SKILLS)
    })
  })

  BddTest().when('trying to navigate to student tools kit skills with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStudentToolsKitSkills({ replace: true })

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_SKILLS)
    })
  })

  BddTest().when('trying to navigate to learner project activities', () => {
    BddTest().then('it should navigate to learner project activities', () => {
      navigation.navigateToStudentProjectActivities({})

      expect(pushMock).toHaveBeenCalledWith({ name: ROUTES.STUDENT.ACTIVITIES.name })
    })
  })

  BddTest().when('trying to navigate to learner project activities with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStudentProjectActivities({ replace: true })

      expect(replaceMock).toHaveBeenCalledWith({ name: ROUTES.STUDENT.ACTIVITIES.name })
    })
  })

  BddTest().when('trying to navigate to learner trace', () => {
    BddTest().then('it should navigate to learner trace with id', () => {
      navigation.navigateToStudentTrace({ id: 'trace-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.TRACE.name,
        params: { id: 'trace-123' },
      })
    })
  })

  BddTest().when('trying to navigate to learner traces', () => {
    BddTest().then('it should navigate to learner traces', () => {
      navigation.navigateToStudentTraces()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_TRACES)
    })
  })

  BddTest().when('trying to navigate to learner traces with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStudentTraces({ replace: true })

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_TRACES)
    })
  })

  BddTest().when('trying to navigate to learner declared programs', () => {
    BddTest().then('it should navigate to learner declared programs', () => {
      navigation.navigateToStudentDeclaredPrograms({})

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.PERSONAL_CAREER_DECLARED_PROGRAMS)
    })
  })

  BddTest().when('trying to navigate to learner declared programs with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStudentDeclaredPrograms({ replace: true })

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STUDENT.PERSONAL_CAREER_DECLARED_PROGRAMS)
    })
  })

  BddTest().when('trying to navigate to learner tools kit declared programs', () => {
    BddTest().then('it should navigate to learner tools kit declared programs', () => {
      navigation.navigateToStudentToolsKitDeclaredPrograms({})

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_DECLARED_PROGRAMS)
    })
  })

  BddTest().when('trying to navigate to learner tools kit declared programs with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStudentToolsKitDeclaredPrograms({ replace: true })

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_DECLARED_PROGRAMS)
    })
  })

  BddTest().when('trying to navigate to learner declared experiences', () => {
    BddTest().then('it should navigate to learner declared experiences', () => {
      navigation.navigateToStudentDeclaredExperiences({})

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.PERSONAL_CAREER_EXPERIENCES)
    })
  })

  BddTest().when('trying to navigate to learner update declared skill', () => {
    BddTest().then('it should navigate to learner update declared skill', () => {
      navigation.navigateToStudentUpdateDeclaredSkill()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.UPDATE_DECLARED_SKILL)
    })
  })

  BddTest().when('trying to navigate to learner tools kit update skill', () => {
    BddTest().then('it should navigate to learner tools kit update skill', () => {
      navigation.navigateToStudentToolsKitUpdateSkill()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_UPDATE_SKILL)
    })
  })

  BddTest().when('trying to navigate to learner update declared program', () => {
    BddTest().then('it should navigate to learner update declared program', () => {
      navigation.navigateToStudentUpdateDeclaredProgram()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.PERSONAL_CAREER_UPDATE_DECLARED_PROGRAM)
    })
  })

  BddTest().when('trying to navigate to learner tools kit update declared program', () => {
    BddTest().then('it should navigate to learner tools kit update declared program', () => {
      navigation.navigateToStudentToolsKitUpdateDeclaredProgram()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STUDENT.TOOLS_KIT_UPDATE_DECLARED_PROGRAM)
    })
  })

  BddTest().when('trying to navigate to activity', () => {
    BddTest().then('it should navigate to activity with id and thematic', () => {
      navigation.navigateToActivity({
        id: 'act-123',
        thematic: 'SELF_KNOWLEDGE',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.ACTIVITY.name,
        params: { id: 'act-123', thematic: 'SELF_KNOWLEDGE' },
      })
    })
  })

  BddTest().when('trying to navigate to activity without parameters', () => {
    BddTest().then('it should navigate to activity with undefined params', () => {
      navigation.navigateToActivity({})

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.ACTIVITY.name,
        params: { id: undefined, thematic: undefined },
      })
    })
  })

  BddTest().when('trying to navigate to staff local tool', () => {
    BddTest().then('it should navigate to staff local tool details', () => {
      navigation.navigateToStaffAdminLocalTool({ id: 'tool-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.ADMIN.TOOL.LOCAL.name,
        params: { id: 'tool-123' },
      })
    })
  })

  BddTest().when('trying to navigate to staff regional tool', () => {
    BddTest().then('it should navigate to staff regional tool details', () => {
      navigation.navigateToStaffAdminRegionalTool({ id: 'tool-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name,
        params: { id: 'tool-123' },
      })
    })
  })

  BddTest().when('trying to navigate to staff admin tools', () => {
    BddTest().then('it should navigate to staff admin tools', () => {
      navigation.navigateToStaffAdminTools()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STAFF.ADMIN.TOOLS)
    })
  })

  BddTest().when('trying to navigate to staff admin tools with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStaffAdminTools(true)

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STAFF.ADMIN.TOOLS)
    })
  })

  BddTest().when('trying to navigate to staff admin local tool update', () => {
    BddTest().then('it should navigate to staff admin local tool update', () => {
      navigation.navigateToStaffAdminUpdateLocalTool({ id: 'tool-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.ADMIN.TOOL.UPDATE.LOCAL.name,
        params: { id: 'tool-123' },
      })
    })
  })

  BddTest().when('trying to navigate to staff admin regional tool update', () => {
    BddTest().then('it should navigate to staff admin regional tool update', () => {
      navigation.navigateToStaffAdminUpdateRegionalTool({ id: 'tool-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.ADMIN.TOOL.UPDATE.REGIONAL.name,
        params: { id: 'tool-123' },
      })
    })
  })

  BddTest().when('trying to navigate to staff home', () => {
    BddTest().then('it should navigate to staff home', () => {
      navigation.navigateToStaffHome()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STAFF.HOME)
    })
  })

  BddTest().when('trying to navigate to staff student tracking activity feedback details', () => {
    BddTest().then('it should navigate with the feedback id', () => {
      navigation.navigateToStaffStudentTrackingActivityFeedbackDetails({
        feedbackId: 'fb-456',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.name,
        params: { feedbackId: 'fb-456' },
      })
    })
  })

  BddTest().when('trying to navigate to staff activity feedback details', () => {
    BddTest().then('it should navigate with the feedback id', () => {
      navigation.navigateToStaffActivityFeedbackDetails({
        feedbackId: 'fb-456',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.ACTIVITY_FEEDBACK.name,
        params: { feedbackId: 'fb-456' },
      })
    })
  })

  BddTest().when('trying to navigate to feedbacks without activity id', () => {
    BddTest().then('it should navigate to feedbacks without activityId', () => {
      navigation.navigateToFeedbacks()

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.STUDENT_TRACKING.FEEDBACKS.name,
        query: { activityId: undefined },
      })
    })
  })

  BddTest().when('trying to navigate to feedbacks with activity id', () => {
    BddTest().then('it should navigate to feedbacks with activityId', () => {
      navigation.navigateToFeedbacks({ activityId: 'a-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.STUDENT_TRACKING.FEEDBACKS.name,
        query: { activityId: 'a-123' },
      })
    })
  })

  BddTest().when('trying to navigate to assessments', () => {
    BddTest().then('it should navigate to assessments', () => {
      navigation.navigateToAssessments()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STAFF.STUDENT_TRACKING.ASSESSMENTS.name)
    })
  })

  BddTest().when('trying to navigate to staff activities', () => {
    BddTest().then('it should navigate to staff activities', () => {
      navigation.navigateToStaffActivities()

      expect(pushMock).toHaveBeenCalledWith(ROUTES.STAFF.ACTIVITIES)
    })
  })

  BddTest().when('trying to navigate to staff activities with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStaffActivities(true)

      expect(replaceMock).toHaveBeenCalledWith(ROUTES.STAFF.ACTIVITIES)
    })
  })

  BddTest().when('trying to navigate to staff activities edit national activity', () => {
    BddTest().then('it should navigate with the activity id', () => {
      navigation.navigateToStaffActivitiesEditNationalActivity({ id: 'id' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.ACTIVITIES_EDIT_NATIONAL_ACTIVITY.name,
        params: { id: 'id' },
      })
    })
  })

  BddTest().when('trying to navigate to staff activities edit national activity with replace', () => {
    BddTest().then('it should replace the current route', () => {
      navigation.navigateToStaffActivitiesEditNationalActivity({
        id: 'id',
        replace: true,
      })

      expect(replaceMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.ACTIVITIES_EDIT_NATIONAL_ACTIVITY.name,
        params: { id: 'id' },
      })
    })
  })

  BddTest().when('trying to navigate to staff activity catalog', () => {
    BddTest().then('it should navigate with status and id', () => {
      navigation.navigateToStaffActivityCatalog({
        status: 'DRAFT',
        id: 'act-123',
      })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STAFF.ACTIVITY_CATALOG.name,
        params: { status: 'DRAFT', id: 'act-123' },
      })
    })
  })

  BddTest().when('trying to navigate to learner update trace', () => {
    BddTest().then('it should navigate with the trace id', () => {
      navigation.navigateToStudentUpdateTrace({ id: 'trace-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.UPDATE_TRACE.name,
        params: { id: 'trace-123' },
      })
    })
  })

  BddTest().when('trying to navigate to learner tools trace', () => {
    BddTest().then('it should navigate with the trace id', () => {
      navigation.navigateToStudentToolsTrace({ id: 'trace-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.TOOLS_TRACE.name,
        params: { id: 'trace-123' },
      })
    })
  })

  BddTest().when('trying to navigate to learner tools kit trace', () => {
    BddTest().then('it should navigate to the tools kit trace route', () => {
      navigation.navigateToStudentToolsKitTrace({ id: 'trace-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.TOOLS_KIT_TRACE.name,
        params: { id: 'trace-123' },
      })
    })
  })

  BddTest().when('trying to navigate to learner tools kit update trace', () => {
    BddTest().then('it should navigate to the tools kit update trace route', () => {
      navigation.navigateToStudentToolsKitUpdateTrace({ id: 'trace-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.TOOLS_KIT_UPDATE_TRACE.name,
        params: { id: 'trace-123' },
      })
    })
  })

  BddTest().when('trying to navigate to learner tools update trace', () => {
    BddTest().then('it should navigate to the tools update trace route', () => {
      navigation.navigateToStudentToolsUpdateTrace({ id: 'trace-123' })

      expect(pushMock).toHaveBeenCalledWith({
        name: ROUTES.STUDENT.TOOLS_UPDATE_TRACE.name,
        params: { id: 'trace-123' },
      })
    })
  })
})
