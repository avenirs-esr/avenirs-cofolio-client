import type {
  ActivityAuthorizationDTO,
  ActivityContentDTO,
  ActivityDashboardDTO,
  ActivityDraftCreationResponse,
  ActivityDraftUpdateResponse,
  ActivityStaffOverviewDTO,
  FileDTO,
  InactiveStudentDTO,
  PagedResponseActivityStaffOverviewDTO,
  PagedResponseStaffCandidateDTO,
  StaffCandidateDTO,
  StaffInfoDTO
} from '@avenirs-esr/shared/api/avenir-esr'
import { EActivityRight, EActivityStatus, EActivityThematic, EFileType } from '@avenirs-esr/shared/api/avenir-esr'
import { ACTIVITY_ASSIGNED_WITH_SUB_ACTIVITIES_ID, ACTIVITY_ASSIGNED_WITH_SUBSCRIBED_SUB_ACTIVITIES_ID, mockedActivityContentEmptyTargets, mockedSubActivitiesOverviewDTO, mockedSubActivitiesOverviewDTOWithPeriod, mockedSubActivitiesOverviewDTOWithUnpublishable } from '@/__mocks__/fixtures/shared/activities.fixtures'
import { mockedProfileOverview } from '@/__mocks__/fixtures/student/overviews.fixtures'
import { getFileTypeFromFileName } from '@/common/utils/file/file'

export const ACTIVITY_WITH_ENROLLED_STUDENTS_ID
  = '8c5d1f77-2a9e-4b33-9f6c-1e4b7a2d9c11'

export const ACTIVITY_WITHOUT_ENROLLED_STUDENTS_ID
  = '2c9e4b77-6a1f-4d55-8b3c-7e2d1a9f4c22'

export const ACTIVITY_WITH_FILE_AND_LINK_ID
  = '3f7c9a2e-5d44-4b7a-9c6f-2a6e8e91b1a1'

export const ACTIVITY_WITH_AUTHORIZATIONS_ID
  = '5b8d2e41-7c3a-4f69-a1d0-9e6c4b2f8a33'

export const ACTIVITY_WITH_SUB_ACTIVITIES_ID
  = '7a1b5f22-4a1e-1f34-b8d0-0a7c3f2d6b03'

export const ACTIVITY_WITH_ONE_SUB_ACTIVITY_ID
  = '3e8a1c57-b2d4-4f96-8c0e-5a7b9d2f1e63'

export const ACTIVITY_WITH_SUB_ACTIVITIES_AND_ENROLLED_STUDENTS_ID
  = '1b26fd3f-0a88-41ac-9ca5-96802ee26744'

export const ACTIVITY_WITH_SUB_ACTIVITIES_AND_DRAFT_ID
  = '9d4f2c61-3b7e-4a85-b1c9-6e0a2f8d4b57'

export const ACTIVITY_WITH_UNPUBLISHABLE_SUB_ACTIVITIES_ID
  = 'c8e3f91a-6b42-4d75-9a1c-f0e7b35d82a6'

export const ACTIVITY_WITH_DATED_SUB_ACTIVITIES_ID
  = 'e4b7c2a9-3d61-4f8e-b5a0-9c2d7e1f6a48'

export const mockedStaff1: StaffInfoDTO = {
  id: 'user-1',
  firstName: 'Jean',
  lastName: 'Dupont',
}

export const mockedActivityAuthorizations: ActivityAuthorizationDTO[] = [
  { staff: mockedStaff1, rights: [EActivityRight.EDIT, EActivityRight.EVALUATION] },
]

export const mockedStaff2: StaffInfoDTO = {
  id: 'user-2',
  firstName: 'Marie',
  lastName: 'Martin',
}
export const mockedConnectedStaff: StaffInfoDTO = {
  id: mockedProfileOverview.id,
  firstName: mockedProfileOverview.firstname,
  lastName: mockedProfileOverview.lastname,
}
export const mockedActivityDraftCreationResponse: ActivityDraftCreationResponse = {
  draftId: '5046ec1c-c8f3-4d06-abf3-71ba4a73643c',
}

export const mockedActivityContentWithoutEnrolledStudent: ActivityContentDTO = {
  id: ACTIVITY_WITHOUT_ENROLLED_STUDENTS_ID,
  activityStatus: EActivityStatus.PUBLISHED,
  title: 'Activité publiée sans apprenant inscrit',
  thematic: EActivityThematic.SELF_KNOWLEDGE,
  summary: 'Résumé de l’activité publiée sans apprenant inscrit',
  description: 'Description de l’activité publiée sans apprenant inscrit',
  recommendedCompletionContexts: 'Semestre 1',
  national: false,
  enableReflection: true,
  traceAllowedAssociations: 3,
  feedbackAllowedIterations: 2,
  hasEnrolledStudent: false,
  rights: Object.values(EActivityRight),
  ...mockedActivityContentEmptyTargets,
  subActivities: [],
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
  files: [
    {
      id: 'file-1',
      fileName: 'document.pdf',
      url: 'https://example.com/document.pdf',
      fileType: EFileType.PDF,
      fileSize: 102400,
      uploadedAt: '2024-01-15T10:30:00'
    },
    {
      id: 'file-2',
      fileName: 'image.png',
      url: 'https://example.com/image.png',
      fileType: EFileType.PNG,
      fileSize: 204800,
      uploadedAt: '2024-01-15T10:45:00'
    }
  ],
  links: ['http://example.com/resource1', 'http://example.com/resource2']
}

export const mockedActivityContent: ActivityContentDTO = {
  id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  activityStatus: EActivityStatus.PUBLISHED,
  title: 'Activité nationale de test',
  thematic: EActivityThematic.TRANSVERSAL,
  summary: 'Résumé de l\'activité de test',
  description: 'Description détaillée de l\'activité de test',
  recommendedCompletionContexts: 'Semestre 1',
  national: false,
  enableReflection: false,
  traceAllowedAssociations: 3,
  feedbackAllowedIterations: 2,
  hasEnrolledStudent: false,
  rights: Object.values(EActivityRight),
  ...mockedActivityContentEmptyTargets,
  subActivities: [],
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
}

export const mockedActivityContentWithEnrolledStudent1: ActivityContentDTO = {
  id: ACTIVITY_WITH_ENROLLED_STUDENTS_ID,
  activityStatus: EActivityStatus.PUBLISHED,
  title: 'Activité "CV" : Construire son parcours',
  thematic: EActivityThematic.RESUMES,
  summary: 'Résumé de l\'activité de test',
  description: 'Description détaillée de l\'activité de test',
  recommendedCompletionContexts: 'Semestre 1',
  national: false,
  enableReflection: false,
  traceAllowedAssociations: 3,
  feedbackAllowedIterations: 2,
  hasEnrolledStudent: true,
  rights: Object.values(EActivityRight),
  ...mockedActivityContentEmptyTargets,
  subActivities: [],
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
}

export const mockedActivityContentWithEnrolledStudent2: ActivityContentDTO = {
  id: '2a9f6c4d-8b1e-4d33-9c7a-5e2b8f1c6d77',
  activityStatus: EActivityStatus.PUBLISHED,
  title: 'Activité de test',
  thematic: EActivityThematic.TRANSVERSAL,
  summary: 'Résumé activité test',
  description: 'Description activité test',
  recommendedCompletionContexts: 'Semestre 1',
  national: false,
  enableReflection: false,
  traceAllowedAssociations: 3,
  feedbackAllowedIterations: 5,
  rights: Object.values(EActivityRight),
  ...mockedActivityContentEmptyTargets,
  subActivities: [],
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-16T10:00:00Z',
}

export const mockedActivityContentWithEnrolledStudent3: ActivityContentDTO = {
  id: '7c1e4a2b-9d3f-4e5c-8a6b-1f2d3e4c5b6a',
  activityStatus: EActivityStatus.PUBLISHED,
  title: 'Bilan de compétences',
  thematic: EActivityThematic.SELF_KNOWLEDGE,
  summary: 'Résumé bilan de compétences',
  description: 'Description bilan de compétences',
  recommendedCompletionContexts: 'Semestre 1',
  national: false,
  enableReflection: true,
  traceAllowedAssociations: 2,
  feedbackAllowedIterations: 1,
  rights: Object.values(EActivityRight),
  ...mockedActivityContentEmptyTargets,
  subActivities: [],
  createdAt: '2024-02-01T09:00:00Z',
  updatedAt: '2024-02-02T09:00:00Z',
}

export const mockedActivityContentWithEnrolledStudent4: ActivityContentDTO = {
  id: '4f5e6d7c-8b9a-4c1d-9e2f-3a4b5c6d7e8f',
  activityStatus: EActivityStatus.PUBLISHED,
  title: 'Projet professionnel',
  thematic: EActivityThematic.FUTURE_PLANS,
  summary: 'Résumé projet professionnel',
  description: 'Description projet professionnel',
  recommendedCompletionContexts: 'Semestre 2',
  national: false,
  enableReflection: true,
  traceAllowedAssociations: 4,
  feedbackAllowedIterations: 3,
  rights: Object.values(EActivityRight),
  ...mockedActivityContentEmptyTargets,
  subActivities: [],
  createdAt: '2024-03-10T14:00:00Z',
  updatedAt: '2024-03-11T14:00:00Z',
}

export const mockedActivityContentWithFileAndLink: ActivityContentDTO = {
  id: ACTIVITY_WITH_FILE_AND_LINK_ID,
  activityStatus: EActivityStatus.PUBLISHED,
  title: 'Activité "Connaissance de soi"\u00A0: Définir ses valeurs',
  thematic: EActivityThematic.SELF_KNOWLEDGE,
  summary: 'Résumé de l\'activité de test',
  description: 'Description détaillée de l\'activité de test',
  recommendedCompletionContexts: 'Semestre 1',
  national: false,
  enableReflection: false,
  traceAllowedAssociations: 3,
  feedbackAllowedIterations: 2,
  hasEnrolledStudent: true,
  rights: Object.values(EActivityRight),
  ...mockedActivityContentEmptyTargets,
  subActivities: [],
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
  files: [
    {
      id: 'file-1',
      fileName: 'document.pdf',
      url: 'https://example.com/document.pdf',
      fileType: EFileType.PDF,
      fileSize: 102400,
      uploadedAt: '2024-01-15T10:30:00'
    },
    {
      id: 'file-2',
      fileName: 'definir-ses-valeurs-exercices.docx',
      url: 'https://example.com/definir-ses-valeurs-exercices.docx',
      fileType: EFileType.DOCX,
      fileSize: 204800,
      uploadedAt: '2024-01-15T10:45:00'
    }
  ],
  links: ['http://example.com/resource1', 'https://example.com/definir-ses-valeurs']
}

export const mockedActivityContentWithSubActivities: ActivityContentDTO = {
  ...mockedActivityContent,
  id: ACTIVITY_WITH_SUB_ACTIVITIES_ID,
  subActivities: mockedSubActivitiesOverviewDTO
}

export const mockedSubActivityContent: ActivityContentDTO = {
  ...mockedActivityContent,
  id: mockedActivityContentWithSubActivities.subActivities[0].id,
  title: mockedActivityContentWithSubActivities.subActivities[0].title,
  mainActivityId: mockedActivityContentWithSubActivities.id,
}

export const mockedActivityContentWithOneSubActivity: ActivityContentDTO = {
  ...mockedActivityContent,
  id: ACTIVITY_WITH_ONE_SUB_ACTIVITY_ID,
  subActivities: mockedActivityContentWithSubActivities.subActivities.slice(0, 1),
}

export const mockedActivityContentWithSubActivitiesAndEnrolledStudents: ActivityContentDTO = {
  ...mockedActivityContentWithEnrolledStudent1,
  id: ACTIVITY_WITH_SUB_ACTIVITIES_AND_ENROLLED_STUDENTS_ID,
  subActivities: mockedSubActivitiesOverviewDTO
}

export const mockedSubActivityContentWithEnrolledStudents: ActivityContentDTO = {
  ...mockedActivityContent,
  id: mockedActivityContentWithSubActivitiesAndEnrolledStudents.subActivities[1].id,
  title: mockedActivityContentWithSubActivitiesAndEnrolledStudents.subActivities[1].title,
  hasEnrolledStudent: mockedActivityContentWithSubActivitiesAndEnrolledStudents.hasEnrolledStudent,
  mainActivityId: mockedActivityContentWithSubActivitiesAndEnrolledStudents.id,
}

export const mockedActivityContentWithSubActivitiesAndDraft: ActivityContentDTO = {
  ...mockedActivityContentWithSubActivities,
  id: ACTIVITY_WITH_SUB_ACTIVITIES_AND_DRAFT_ID,
  haveDraft: true,
}

export const mockedSubActivityContentWithDraft: ActivityContentDTO = {
  ...mockedActivityContent,
  id: mockedActivityContentWithSubActivitiesAndDraft.subActivities[2].id,
  title: mockedActivityContentWithSubActivitiesAndDraft.subActivities[2].title,
  haveDraft: mockedActivityContentWithSubActivitiesAndDraft.haveDraft,
  mainActivityId: mockedActivityContentWithSubActivitiesAndDraft.id,
}

export const mockedActivityContentWithUnpublishableSubActivities: ActivityContentDTO = {
  ...mockedActivityContent,
  id: ACTIVITY_WITH_UNPUBLISHABLE_SUB_ACTIVITIES_ID,
  subActivities: mockedSubActivitiesOverviewDTOWithUnpublishable
}

export const mockedActivityContentWithDatedSubActivities: ActivityContentDTO = {
  ...mockedActivityContent,
  id: ACTIVITY_WITH_DATED_SUB_ACTIVITIES_ID,
  startDate: '2026-03-01',
  endDate: '2026-03-31',
  subActivities: mockedSubActivitiesOverviewDTOWithPeriod
}

const datedSubActivity = mockedActivityContentWithDatedSubActivities.subActivities.find(({ startDate, endDate }) => startDate && endDate)!

export const mockedSubActivityContentWithPeriod: ActivityContentDTO = {
  ...mockedActivityContent,
  id: datedSubActivity.id,
  title: datedSubActivity.title,
  mainActivityId: ACTIVITY_WITH_DATED_SUB_ACTIVITIES_ID,
  startDate: datedSubActivity.startDate,
  endDate: datedSubActivity.endDate
}

export const mockedActivityContentAssignedWithSubActivities: ActivityContentDTO = {
  ...mockedActivityContentWithEnrolledStudent1,
  id: ACTIVITY_ASSIGNED_WITH_SUB_ACTIVITIES_ID,
  title: 'Activité "Projet professionnel" : Construire son portfolio',
  thematic: EActivityThematic.TRANSVERSAL,
  startDate: '2026-03-01',
  endDate: '2026-03-31',
  createdAt: '2026-02-01T10:00:00Z',
  updatedAt: '2026-02-01T10:00:00Z',
  subActivities: mockedSubActivitiesOverviewDTOWithPeriod,
}

export const mockedActivityContentAssignedWithSubscribedSubActivities: ActivityContentDTO = {
  ...mockedActivityContentWithEnrolledStudent1,
  id: ACTIVITY_ASSIGNED_WITH_SUBSCRIBED_SUB_ACTIVITIES_ID,
  title: 'Activité "Trajectoires" : Préparer un entretien',
  thematic: EActivityThematic.FUTURE_PLANS,
  createdAt: '2026-02-05T10:00:00Z',
  updatedAt: '2026-02-05T10:00:00Z',
  subActivities: mockedSubActivitiesOverviewDTO,
}

export const allMockedActivityContentDTO: ActivityContentDTO[] = [
  mockedActivityContentWithoutEnrolledStudent,
  mockedActivityContent,
  mockedActivityContentWithEnrolledStudent1,
  mockedActivityContentWithEnrolledStudent2,
  mockedActivityContentWithEnrolledStudent3,
  mockedActivityContentWithEnrolledStudent4,
  mockedActivityContentWithFileAndLink,
  mockedActivityContentWithSubActivities,
  mockedSubActivityContent,
  mockedActivityContentWithOneSubActivity,
  mockedActivityContentWithSubActivitiesAndEnrolledStudents,
  mockedSubActivityContentWithEnrolledStudents,
  mockedActivityContentWithSubActivitiesAndDraft,
  mockedSubActivityContentWithDraft,
  mockedActivityContentWithUnpublishableSubActivities,
  mockedActivityContentWithDatedSubActivities,
  mockedSubActivityContentWithPeriod,
  mockedActivityContentAssignedWithSubActivities,
  mockedActivityContentAssignedWithSubscribedSubActivities,
]

export const mockedActivityDraftUpdateResponse: ActivityDraftUpdateResponse = {
  draftId: '5046ec1c-c8f3-4d06-abf3-71ba4a73643c',
}

export const allStaffActivities: ActivityStaffOverviewDTO[] = [
  {
    activityId: ACTIVITY_WITH_FILE_AND_LINK_ID,
    title: 'Activité "Connaissance de soi"\u00A0: Définir ses valeurs',
    thematic: EActivityThematic.SELF_KNOWLEDGE,
    activityStatus: EActivityStatus.PUBLISHED,
    updatedAt: '2024-01-15T10:00:00Z',
    leaders: [mockedConnectedStaff],
  },
  {
    activityId: ACTIVITY_WITH_ENROLLED_STUDENTS_ID,
    title: 'Activité "CV" : Construire son parcours',
    thematic: EActivityThematic.RESUMES,
    activityStatus: EActivityStatus.PUBLISHED,
    updatedAt: '2024-02-10T09:00:00Z',
    leaders: [mockedConnectedStaff],
  },
  {
    activityId: ACTIVITY_WITHOUT_ENROLLED_STUDENTS_ID,
    title: 'Activité publiée sans apprenant inscrit',
    thematic: EActivityThematic.SELF_KNOWLEDGE,
    activityStatus: EActivityStatus.PUBLISHED,
    updatedAt: '2024-02-15T09:00:00Z',
    leaders: [mockedConnectedStaff],
  },
  {
    activityId: 'staff-activity-3',
    title: 'Activité "Trajectoires" : Explorer ses voies',
    thematic: EActivityThematic.TRAJECTORIES,
    activityStatus: EActivityStatus.PUBLISHED,
    updatedAt: '2024-03-05T14:00:00Z',
    leaders: [mockedStaff2],
  },
  {
    activityId: 'staff-activity-4',
    title: 'Activité "Expériences" : Valoriser ses expériences',
    thematic: EActivityThematic.EXPERIENCES,
    activityStatus: EActivityStatus.DRAFT,
    updatedAt: new Date().toISOString(),
    leaders: [mockedConnectedStaff],
  },
  {
    activityId: 'staff-activity-5',
    title: 'Activité "Programmes" : Analyser son parcours',
    thematic: EActivityThematic.PROGRAMS,
    activityStatus: EActivityStatus.PUBLISHED,
    updatedAt: '2024-01-20T11:00:00Z',
    leaders: [mockedConnectedStaff],
  },
  {
    activityId: 'staff-activity-6',
    title: 'Activité "Transversal" : Développer ses compétences',
    thematic: EActivityThematic.TRANSVERSAL,
    activityStatus: EActivityStatus.DRAFT,
    updatedAt: '2024-04-01T08:00:00Z',
    leaders: [{ id: 'user-3', firstName: 'Pierre', lastName: 'Durand' }],
  },
]

export function createMockedPagedResponseActivityStaffOverviewDTO (
  pageSize: number,
  totalElements: number,
  page: number,
  status?: EActivityStatus | null,
  leaders?: StaffInfoDTO[]
): PagedResponseActivityStaffOverviewDTO {
  const actualTotalElements = Math.min(totalElements, allStaffActivities.length)
  const start = page * pageSize
  const end = start + pageSize
  const paginatedActivities = allStaffActivities.slice(start, end).map((activity) => {
    return {
      ...activity,
      activityStatus: status ?? activity.activityStatus,
      leaders: leaders ?? activity.leaders
    }
  })
  const totalPages = Math.ceil(actualTotalElements / pageSize)

  return {
    data: paginatedActivities,
    page: { pageSize, totalElements: actualTotalElements, totalPages, page },
  }
}

export function createMockedBannerUploadResponse (activityId: string, file: File): FileDTO {
  return {
    id: `banner-${Date.now()}`,
    fileName: activityId,
    fileType: getFileTypeFromFileName(file.name),
    fileSize: file.size,
    url: 'exemple.com/image',
    uploadedAt: '2024-01-15T10:30:00'
  }
}

export function createMockedDraftFileUploadResponse (activityDraftId: string, file: File): FileDTO {
  return {
    id: `draft-file-${activityDraftId}-${file.name}`,
    fileName: file.name,
    fileType: getFileTypeFromFileName(file.name),
    fileSize: file.size,
    url: `https://example.com/files/${encodeURIComponent(file.name)}`,
    uploadedAt: '2024-01-15T10:30:00'
  }
}

export const mockedStaffCandidates: StaffCandidateDTO[] = [
  { id: mockedStaff1.id, firstName: mockedStaff1.firstName, lastName: mockedStaff1.lastName, email: 'jean.dupont@example.com' },
  { id: mockedStaff2.id, firstName: mockedStaff2.firstName, lastName: mockedStaff2.lastName, email: 'marie.martin@example.com' },
  { id: 'user-3', firstName: 'Paul', lastName: 'Durand', email: 'paul.durand@example.com' },
  { id: 'user-4', firstName: 'Sophie', lastName: 'Bernard', email: 'sophie.bernard@example.com' },
]

export function createMockedPagedResponseStaffCandidateDTO (
  { keyword, page = 0, pageSize = 10 }: { keyword?: string, page?: number, pageSize?: number } = {},
): PagedResponseStaffCandidateDTO {
  const normalizedKeyword = keyword?.trim().toLowerCase()
  const filtered = normalizedKeyword
    ? mockedStaffCandidates.filter(({ firstName, lastName, email }) =>
        [firstName, lastName, email].some(value => value.toLowerCase().includes(normalizedKeyword)))
    : mockedStaffCandidates

  return {
    data: filtered.slice(page * pageSize, (page + 1) * pageSize),
    page: {
      page,
      pageSize,
      totalElements: filtered.length,
      totalPages: Math.max(1, Math.ceil(filtered.length / pageSize)),
    },
  }
}

export const mockedUploadedActivityDocuments: FileDTO[] = [
  {
    id: 'activity-attachment-1',
    fileName: 'rapport-activite.pdf',
    fileType: EFileType.PDF,
    fileSize: 2048,
    url: 'https://example.com/rapport-activite.pdf',
    uploadedAt: '2026-01-02T10:00:00Z',
  },
  {
    id: 'activity-attachment-2',
    fileName: 'resume-activite.pdf',
    fileType: EFileType.PDF,
    fileSize: 1024,
    url: 'https://example.com/resume-activite.pdf',
    uploadedAt: '2026-01-02T10:05:00Z',
  },
  {
    id: 'activity-attachment-3',
    fileName: 'annexe.pdf',
    fileType: EFileType.PDF,
    fileSize: 4096,
    url: 'https://example.com/annexe.pdf',
    uploadedAt: '2026-01-02T10:10:00Z',
  },
]

export function getMockedActivityDashboard (
  uniqueStudentViews: number,
  enrolledStudents: number,
  unsubscriptionsLast30Days: number,
  inactiveStudentsLast30Days: number
): ActivityDashboardDTO {
  return { uniqueStudentViews, enrolledStudents, unsubscriptionsLast30Days, inactiveStudentsLast30Days }
}

export const mockedActivityDashboard = getMockedActivityDashboard(128, 42, 3, 23)

export const mockedInactiveStudents: InactiveStudentDTO[] = [
  {
    student: {
      id: 'f1b9c6d2-8a47-4e31-9c25-7d0a3e5b1f84',
      firstName: 'Camille',
      lastName: 'Fontaine',
      email: 'camille.fontaine@exemple.fr',
    },
    enrolledAt: '2026-01-12T09:15:00Z',
    lastViewedAt: '2026-04-30T14:20:00Z',
  },
  {
    student: {
      id: '0d3a7e91-5c62-4b88-a1f4-9e2c6b7d0a35',
      firstName: 'Hugo',
      lastName: 'Berger',
      email: 'hugo.berger@exemple.fr',
    },
    enrolledAt: '2026-02-03T10:45:00Z',
    lastViewedAt: '2026-05-18T08:05:00Z',
  },
  {
    student: {
      id: '6b2f4c08-9d13-47ae-85c7-3a1e0f9b6d42',
      firstName: 'Sarah',
      lastName: 'Lemoine',
      email: 'sarah.lemoine@exemple.fr',
    },
    enrolledAt: '2026-03-21T16:30:00Z',
  },
]
