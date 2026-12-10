import type { ActivityContentDTO, ActivityDashboardDTO, ActivityDraftCreationResponse, ActivityDraftUpdateRequest, ActivityDraftUpdateResponse, CreationResponse, EFeedbackStatus, FileDTO, InactiveStudentDTO, PagedResponseActivityFeedbacksPreviewDTO, PagedResponseActivityStaffOverviewDTO, PagedResponseStaffCandidateDTO, StaffInfoDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { ErrorCodes, HttpStatusCode } from '@avenirs-esr/shared'
import {

  EActivityStatus,
  EErrorCode,
  getAddDraftFilesUrl,
  getAddDraftFileUrl,
  getCreateActivityDraftUrl,
  getCreateDraftFromActivityUrl,
  getCreateSubActivityDraftUrl,
  getDefineActivityAuthorizationsUrl,
  getDeleteActivityDefinitivelyUrl,
  getDeleteActivityDraftUrl,
  getDeleteDraftBannerUrl,
  getDeleteDraftFilesUrl,
  getDeleteDraftFileUrl,
  getDeleteSubActivityDraftUrl,
  getDuplicateActivityUrl,
  getGetActivitiesWithFeedbacksUrl,
  getGetActivityAuthorizationsUrl,
  getGetActivityContentUrl,
  getGetActivityDashboardUrl,
  getGetActivityInactiveStudentsUrl,
  getGetActivityPresentationUrl,
  getGetStaffActivityLibraryUrl,
  getGetStaffActivityWorkingSpaceUrl,
  getPublishActivityDraftUrl,
  getSearchActivityAuthorizationCandidatesUrl,
  getUnpublishActivityUrl,
  getUpdateActivityDraftUrl,
  getUpdateSubActivityDraftsOrderUrl,
  getUploadDraftBannerUrl

} from '@avenirs-esr/shared/api/avenir-esr'
import {
  createEmptyPaginatedDatasetResponse,
  internalServerError,
  isEmptyDataSetRequest,
  notBlankServerError,
  successJsonResponse
} from '@avenirs-esr/shared/test-utils/msw'
import { delay, http, HttpResponse } from 'msw'
import { getMockedActivitiesWithFeedbacksPaginated } from '@/__mocks__/fixtures/staffs/activities-with-feedbacks.fixtures'
import {
  ACTIVITY_WITH_AUTHORIZATIONS_ID,
  ACTIVITY_WITHOUT_ENROLLED_STUDENTS_ID,
  allMockedActivityContentDTO,
  createMockedBannerUploadResponse,
  createMockedDraftFileUploadResponse,
  createMockedPagedResponseActivityStaffOverviewDTO,
  createMockedPagedResponseStaffCandidateDTO,
  getMockedActivityDashboard,
  mockedActivityAuthorizations,
  mockedActivityContent,
  mockedActivityContentWithEnrolledStudent1,
  mockedActivityContentWithFileAndLink,
  mockedActivityContentWithoutEnrolledStudent,
  mockedActivityDashboard,
  mockedActivityDraftCreationResponse,
  mockedActivityDraftUpdateResponse,
  mockedInactiveStudents,
  mockedUploadedActivityDocuments
} from '@/__mocks__/fixtures/staffs/activities.fixtures'
import { mockedStaffProfileOverview } from '@/__mocks__/fixtures/staffs/user.fixtures'
import { mockedActivityDetail } from '@/__mocks__/fixtures/student/activities.fixtures'

export const createActivityDraftErrorHandler = http.post(`*${getCreateActivityDraftUrl()}`, () => {
  return HttpResponse.json(
    { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
    { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
  )
})

export const createSubActivityDraftErrorHandler = http.post(`*${getCreateSubActivityDraftUrl(':activityDraftId')}`, () => {
  return HttpResponse.json(
    { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
    { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
  )
})

export function createGetActivityContentErrorHandler (status: EActivityStatus, activityId = ':activityId') {
  return http.get(`*${getGetActivityContentUrl(status, activityId)}`, internalServerError)
}

export const getActivityContentErrorHandler = createGetActivityContentErrorHandler(EActivityStatus.DRAFT)

export const getPublishedActivityContentErrorHandler = createGetActivityContentErrorHandler(EActivityStatus.PUBLISHED)

export function createGetActivityContentDraftHandler (
  getActivityContent: () => ActivityContentDTO,
  onCalled?: () => void,
  activityId: string = ':activityId'
) {
  return http.get(`*${getGetActivityContentUrl(EActivityStatus.DRAFT, activityId)}`, () => {
    onCalled?.()

    return HttpResponse.json<ActivityContentDTO>(getActivityContent(), {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    })
  })
}

export function createUpdateActivityDraftHandler (onPatch: (body: ActivityDraftUpdateRequest) => void) {
  return http.patch(`*${getUpdateActivityDraftUrl(':activityDraftId')}`, async ({ request }) => {
    onPatch(await request.json() as ActivityDraftUpdateRequest)

    return HttpResponse.json<ActivityDraftUpdateResponse>(mockedActivityDraftUpdateResponse, {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    })
  })
}

export const getActivityDashboardHandler = http.get(`*${getGetActivityDashboardUrl(':activityId')}`, ({ params }) => {
  const { activityId } = params

  if (activityId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
      { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
    )
  }

  const mockData = activityId === ACTIVITY_WITHOUT_ENROLLED_STUDENTS_ID
    ? getMockedActivityDashboard(0, 0, 0, 0)
    : mockedActivityDashboard

  return HttpResponse.json<ActivityDashboardDTO>(mockData, {
    status: HttpStatusCode.OK,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const getActivityInactiveStudentsHandler = http.get(`*${getGetActivityInactiveStudentsUrl(':activityId')}`, ({ params }) => {
  const { activityId } = params

  if (activityId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
      { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
    )
  }

  const mockData = activityId === ACTIVITY_WITHOUT_ENROLLED_STUDENTS_ID
    ? []
    : mockedInactiveStudents

  return HttpResponse.json<InactiveStudentDTO[]>(mockData, {
    status: HttpStatusCode.OK,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const getStaffActivityWorkingSpaceOverviewHandler = http.get(`*${getGetStaffActivityWorkingSpaceUrl()}`, ({ request }) => {
  const url = new URL(request.url)
  const status = url.searchParams.get('status') as EActivityStatus | null

  const leaders: StaffInfoDTO[] = [{
    id: mockedStaffProfileOverview.id,
    firstName: mockedStaffProfileOverview.firstname,
    lastName: mockedStaffProfileOverview.lastname,
  }]
  const mockData = createMockedPagedResponseActivityStaffOverviewDTO(3, 3, 0, status, leaders)

  return HttpResponse.json<PagedResponseActivityStaffOverviewDTO>(mockData, {
    status: HttpStatusCode.OK,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const getStaffActivityWorkingSpaceErrorHandler = http.get(`*${getGetStaffActivityWorkingSpaceUrl()}`, () => {
  return HttpResponse.json(
    { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
    { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
  )
})

export const getStaffActivityLibraryErrorHandler = http.get(`*${getGetStaffActivityLibraryUrl()}`, () => {
  return HttpResponse.json(
    { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
    { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
  )
})

const deletedDraftFileIds = new Set<string>()

export const deleteDraftFileHandler = http.delete(`*${getDeleteDraftFileUrl(':activityDraftId', ':fileId')}`, ({ params }) => {
  deletedDraftFileIds.add(params.fileId as string)

  return new HttpResponse(null, { status: HttpStatusCode.NO_CONTENT })
})

export const deleteActivityDraftHandler = http.delete(`*${getDeleteActivityDraftUrl(':activityDraftId')}`, ({ params }) => {
  if (params.activityDraftId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { code: EErrorCode.ACTIVITY_NOT_FOUND, message: 'Activity not found' },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return new HttpResponse(null, { status: HttpStatusCode.NO_CONTENT })
})

export const deleteSubActivityDraftHandler = http.delete(`*${getDeleteSubActivityDraftUrl(':activityDraftId', ':subActivityId')}`, ({ params }) => {
  if (params.subActivityId === 'INTERNAL_ERROR_ID') {
    return internalServerError()
  }

  if (params.activityDraftId === mockedActivityContentWithEnrolledStudent1.id) {
    return HttpResponse.json(
      { code: EErrorCode.SUB_ACTIVITY_DELETION_NOT_ALLOWED, message: 'A sub-activity cannot be deleted from an activity with enrolled students' },
      { status: HttpStatusCode.CONFLICT, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return new HttpResponse(null, { status: HttpStatusCode.NO_CONTENT })
})

export const deleteActivityDefinitivelyHandler = http.delete(`*${getDeleteActivityDefinitivelyUrl(':activityId')}`, ({ params }) => {
  if (params.activityId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { code: EErrorCode.ACTIVITY_NOT_FOUND, message: 'Activity not found' },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return new HttpResponse(null, { status: HttpStatusCode.NO_CONTENT })
})

export const publishActivityDraftErrorHandler = http.post(`*${getPublishActivityDraftUrl(':activityDraftId')}`, () => {
  return HttpResponse.json(
    { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
    { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
  )
})

const addDraftFilesHandler = http.post(`*${getAddDraftFilesUrl(':activityDraftId')}`, async ({ params, request }) => {
  const activityId = params.activityDraftId as string | undefined

  if (!activityId) {
    return notBlankServerError('Activity ID is required')
  }

  const formData = await request.formData()
  const files = formData.getAll('files') as File[]

  if (!files.length) {
    return HttpResponse.json(
      { error: 'File is required', code: ErrorCodes.NOT_BLANK },
      { status: HttpStatusCode.BAD_REQUEST }
    )
  }

  if (files.some(file => file.name === 'INVALID_FILE_NAME')) {
    return HttpResponse.json(
      {
        code: EErrorCode.UNKNOWN_FILE_TYPE,
        message: 'Unknown file type',
      },
      { status: HttpStatusCode.UNSUPPORTED_MEDIA_TYPE }
    )
  }

  return successJsonResponse({ ...mockedUploadedActivityDocuments })
})

const deleteDraftFilesHandler = http.delete(`*${getDeleteDraftFilesUrl(':activityDraftId', { ids: [] })}`, async ({ params, request }) => {
  const activityId = params.activityDraftId as string | undefined
  const url = new URL(request.url)
  const ids = url.searchParams.getAll('fileIds')

  if (!activityId) {
    return notBlankServerError('Activity ID is required')
  }

  if (!ids.length) {
    return notBlankServerError('File IDs are required')
  }

  return new HttpResponse(null, { status: HttpStatusCode.NO_CONTENT })
})

export const publishActivityDraftHandler = http.post(`*${getPublishActivityDraftUrl(':activityDraftId')}`, ({ params }) => {
  if (params.activityDraftId === 'INVALID_ACTIVITY_DRAFT_ID') {
    return HttpResponse.json(
      { message: 'Activité non trouvée', code: ErrorCodes.ACTIVITY_NOT_FOUND },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return HttpResponse.json<CreationResponse>({ createdItemId: mockedActivityDraftUpdateResponse.draftId }, {
    status: HttpStatusCode.CREATED,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const unpublishActivityDraftHandler = http.post(`*${getUnpublishActivityUrl(':activityId')}`, ({ params }) => {
  if (params.activityId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { message: 'Activité non trouvée', code: ErrorCodes.ACTIVITY_NOT_FOUND },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return HttpResponse.json({
    status: HttpStatusCode.NO_CONTENT,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const duplicateActivityHandler = http.post(`*${getDuplicateActivityUrl(':activityId')}`, ({ params }) => {
  if (params.activityId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { code: EErrorCode.ACTIVITY_NOT_FOUND, message: 'Activity not found' },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return HttpResponse.json<ActivityDraftCreationResponse>(mockedActivityDraftCreationResponse, {
    status: HttpStatusCode.CREATED,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const staffCreateDraftFromActivityUrl = http.post(
  `*${getCreateDraftFromActivityUrl(':activityId')}`,
  ({ params }) => {
    const activityId = params.activityId as string

    if (allMockedActivityContentDTO.some(({ id, mainActivityId }) => id === activityId && !!mainActivityId)) {
      return HttpResponse.json(
        { code: EErrorCode.SUB_ACTIVITY_OPERATION_NOT_ALLOWED, message: 'This operation is not allowed on a sub-activity' },
        { status: HttpStatusCode.CONFLICT, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const knownPublishedActivityIds = [
      mockedActivityContentWithEnrolledStudent1.id,
      mockedActivityContentWithoutEnrolledStudent.id,
      mockedActivityContentWithFileAndLink.id
    ]

    const draftId = knownPublishedActivityIds.includes(activityId)
      ? activityId
      : mockedActivityDraftCreationResponse.draftId

    return HttpResponse.json<ActivityDraftCreationResponse>(
      { draftId },
      {
        status: HttpStatusCode.CREATED,
        headers: { 'Content-Type': 'application/json' },
      },
    )
  },
)

export const addDraftFileHandler = http.post(`*${getAddDraftFileUrl(':activityDraftId')}`, async ({ params, request }) => {
  const activityDraftId = params.activityDraftId as string

  if (activityDraftId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { code: EErrorCode.ACTIVITY_NOT_FOUND, message: 'Activity not found' },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  const file = (await request.formData()).get('file')

  if (!(file instanceof File)) {
    return HttpResponse.json(
      { error: 'File is required', code: ErrorCodes.NOT_BLANK },
      { status: HttpStatusCode.BAD_REQUEST, headers: { 'Content-Type': 'application/json' } }
    )
  }

  if (file.name === 'INVALID_FILE_NAME') {
    return HttpResponse.json(
      { code: EErrorCode.UNKNOWN_FILE_TYPE, message: 'Unknown file type' },
      { status: HttpStatusCode.UNSUPPORTED_MEDIA_TYPE, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return HttpResponse.json<FileDTO>(createMockedDraftFileUploadResponse(activityDraftId, file), {
    status: HttpStatusCode.OK,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const addDraftFileErrorHandler = http.post(`*${getAddDraftFileUrl(':activityDraftId')}`, internalServerError)

export const deleteDraftBannerHandler = http.delete(`*${getDeleteDraftBannerUrl(':activityDraftId')}`, ({ params }) => {
  if (params.activityDraftId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { code: EErrorCode.ACTIVITY_NOT_FOUND, message: 'Activity not found' },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return new HttpResponse(null, { status: HttpStatusCode.NO_CONTENT })
})

export const deleteDraftBannerErrorHandler = http.delete(`*${getDeleteDraftBannerUrl(':activityDraftId')}`, internalServerError)

export const searchActivityAuthorizationCandidatesHandler = http.get(
  `*${getSearchActivityAuthorizationCandidatesUrl(':activityStatus' as EActivityStatus, ':activityId')}`,
  ({ params, request }) => {
    if (params.activityId === 'INVALID_ID') {
      return internalServerError()
    }

    const { searchParams } = new URL(request.url)

    return HttpResponse.json<PagedResponseStaffCandidateDTO>(
      createMockedPagedResponseStaffCandidateDTO({
        keyword: searchParams.get('keyword') ?? undefined,
        page: Number(searchParams.get('page') ?? 0),
        pageSize: Number(searchParams.get('pageSize') ?? 10),
      }),
      { status: HttpStatusCode.OK, headers: { 'Content-Type': 'application/json' } }
    )
  }
)

export const searchActivityAuthorizationCandidatesErrorHandler = http.get(
  `*${getSearchActivityAuthorizationCandidatesUrl(':activityStatus' as EActivityStatus, ':activityId')}`,
  internalServerError
)

export const staffsActivitiesHandlers = [
  getActivityDashboardHandler,
  getActivityInactiveStudentsHandler,
  http.get(
    `*${getGetActivityContentUrl(':status' as EActivityStatus, ':activityId')}`,
    ({ request }) => {
      const pathnameParts = new URL(request.url).pathname.split('/')
      const activityId = pathnameParts.at(-2)
      const WITHOUT_RIGHTS_ID = 'WITHOUT_RIGHTS_ID'

      let response = allMockedActivityContentDTO.find(({ id }: ActivityContentDTO) => id === activityId) ?? mockedActivityContent

      if (activityId === WITHOUT_RIGHTS_ID) {
        response = {
          ...response,
          rights: []
        }
      }

      return HttpResponse.json<ActivityContentDTO>({
        ...response,
        files: response.files?.filter(file => !deletedDraftFileIds.has(file.id)),
      }, {
        status: HttpStatusCode.OK,
        headers: { 'Content-Type': 'application/json' },
      })
    },
  ),
  http.get(`*${getGetActivityPresentationUrl(EActivityStatus.DRAFT, ':activityId')}`, ({ params }) => {
    const { activityId } = params

    if (activityId === 'INVALID_ACTIVITY_ID') {
      return HttpResponse.json(
        { code: EErrorCode.ACTIVITY_NOT_FOUND, message: 'Activity not found' },
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      )
    }
    const mainActivityId = allMockedActivityContentDTO.find(({ id }: ActivityContentDTO) => id === activityId)?.mainActivityId

    return successJsonResponse({ ...mockedActivityDetail, id: activityId as string, mainActivityId })
  }),
  http.get(`*${getGetStaffActivityWorkingSpaceUrl()}`, ({ request }) => {
    if (isEmptyDataSetRequest(request)) {
      return createEmptyPaginatedDatasetResponse<PagedResponseActivityStaffOverviewDTO>()
    }

    const url = new URL(request.url)
    const page = Number.parseInt(url.searchParams.get('page') ?? '0')
    const pageSize = Number.parseInt(url.searchParams.get('pageSize') ?? '12')
    const status = url.searchParams.get('status') as EActivityStatus | null
    const totalElements = 7

    const leaders: StaffInfoDTO[] = [{
      id: mockedStaffProfileOverview.id,
      firstName: mockedStaffProfileOverview.firstname,
      lastName: mockedStaffProfileOverview.lastname,
    }]
    const mockData = createMockedPagedResponseActivityStaffOverviewDTO(pageSize, totalElements, page, status, leaders)

    return HttpResponse.json<PagedResponseActivityStaffOverviewDTO>(mockData, {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    })
  }),
  http.get(`*${getGetStaffActivityLibraryUrl()}`, ({ request }) => {
    if (isEmptyDataSetRequest(request)) {
      return createEmptyPaginatedDatasetResponse<PagedResponseActivityStaffOverviewDTO>()
    }

    const url = new URL(request.url)
    const page = Number.parseInt(url.searchParams.get('page') ?? '0')
    const pageSize = Number.parseInt(url.searchParams.get('pageSize') ?? '12')
    const totalElements = 7

    const mockData = createMockedPagedResponseActivityStaffOverviewDTO(pageSize, totalElements, page)

    return HttpResponse.json<PagedResponseActivityStaffOverviewDTO>(mockData, {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    })
  }),
  http.patch(`*${getUpdateActivityDraftUrl(':activityDraftId')}`, ({ params }) => {
    const activityDraftId: string | undefined = params.activityDraftId as string | undefined

    if (!activityDraftId) {
      return HttpResponse.json({ error: 'Activity ID is required', code: ErrorCodes.NOT_BLANK }, { status: 400 })
    }

    if (activityDraftId === 'INVALID_ACTIVITY_ID') {
      return HttpResponse.json(
        { code: EErrorCode.ACTIVITY_NOT_FOUND, message: 'Activity not found' },
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      )
    }

    return HttpResponse.json<ActivityDraftUpdateResponse>(mockedActivityDraftUpdateResponse, {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    })
  }),
  http.post(`*${getCreateActivityDraftUrl()}`, () => {
    return HttpResponse.json<ActivityDraftCreationResponse>(mockedActivityDraftCreationResponse, {
      status: HttpStatusCode.CREATED,
      headers: { 'Content-Type': 'application/json' },
    })
  }),
  http.post(`*${getCreateSubActivityDraftUrl(':activityDraftId')}`, ({ params }) => {
    const activityId: string | undefined = params.activityDraftId as string | undefined

    if (!activityId) {
      return HttpResponse.json(
        { error: 'Activity ID is required', code: ErrorCodes.NOT_BLANK },
        { status: HttpStatusCode.BAD_REQUEST }
      )
    }

    if (activityId === 'INVALID_ACTIVITY_ID') {
      return HttpResponse.json(
        { code: EErrorCode.ACTIVITY_NOT_FOUND, message: 'Activity not found' },
        { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
      )
    }

    return HttpResponse.json<ActivityDraftCreationResponse>(mockedActivityDraftCreationResponse, {
      status: HttpStatusCode.CREATED,
      headers: { 'Content-Type': 'application/json' },
    })
  }),
  http.put(`*${getUpdateSubActivityDraftsOrderUrl(':activityDraftId')}`, async ({ params }) => {
    const activityDraftId: string | undefined = params.activityDraftId as string | undefined

    if (!activityDraftId) {
      return HttpResponse.json(
        { error: 'Activity ID is required', code: ErrorCodes.NOT_BLANK },
        { status: HttpStatusCode.BAD_REQUEST }
      )
    }

    if (activityDraftId === 'INVALID_ACTIVITY_DRAFT_ID') {
      return internalServerError()
    }

    if (activityDraftId === 'LOADING_ACTIVITY_DRAFT_ID') {
      await delay('infinite')
    }

    return new HttpResponse(null, { status: HttpStatusCode.NO_CONTENT })
  }),
  deleteActivityDraftHandler,
  deleteSubActivityDraftHandler,
  deleteActivityDefinitivelyHandler,
  publishActivityDraftHandler,
  unpublishActivityDraftHandler,
  duplicateActivityHandler,
  http.post(`*${getUploadDraftBannerUrl(':activityDraftId')}`, async ({ params, request }) => {
    const activityId: string | undefined = params.activityDraftId as string | undefined

    if (!activityId) {
      return HttpResponse.json({ error: 'Activity ID is required', code: ErrorCodes.NOT_BLANK }, { status: 400 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return HttpResponse.json({ error: 'File is required', code: ErrorCodes.NOT_BLANK }, { status: 400 })
    }

    if (file.name === 'INVALID_FILE_NAME') {
      return HttpResponse.json(
        { code: EErrorCode.UNKNOWN_FILE_TYPE, message: 'Unknown file type' },
        { status: 415, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const response = createMockedBannerUploadResponse(activityId, file)
    return HttpResponse.json<FileDTO>(response, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      }
    })
  }),
  staffCreateDraftFromActivityUrl,
  deleteDraftFileHandler,
  addDraftFileHandler,
  deleteDraftBannerHandler,
  searchActivityAuthorizationCandidatesHandler,
  http.get(`*${getGetActivitiesWithFeedbacksUrl()}`, ({ request }) => {
    const url = new URL(request.url)

    const statusesParam = url.searchParams.getAll('statuses')

    if (statusesParam.includes('INVALID_FEEDBACK_STATUS')) {
      return HttpResponse.json(
        { message: 'Erreur lors de la récupération des activités avec feedbacks' },
        { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
      )
    }

    if (statusesParam.length === 1 && statusesParam[0] === 'UNDEFINED_FEEDBACK_STATUS') {
      const mockEmptyData: PagedResponseActivityFeedbacksPreviewDTO = {
        data: [],
        page: {
          page: 0,
          pageSize: 0,
          totalElements: 0,
          totalPages: 1
        }
      }

      return HttpResponse.json<PagedResponseActivityFeedbacksPreviewDTO>(mockEmptyData, {
        status: HttpStatusCode.OK,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const statuses = statusesParam.length > 0 ? (statusesParam as EFeedbackStatus[]) : undefined

    const pageParam = url.searchParams.get('page')
    const page = pageParam ? Number(pageParam) : undefined

    const pageSizeParam = url.searchParams.get('pageSize')
    const pageSize = pageSizeParam ? Number(pageSizeParam) : undefined

    const mockData = getMockedActivitiesWithFeedbacksPaginated({ statuses, page, pageSize })

    return HttpResponse.json<PagedResponseActivityFeedbacksPreviewDTO>(mockData, {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    })
  }),

  http.get(`*${getGetActivityAuthorizationsUrl(EActivityStatus.PUBLISHED, ':activityId')}`, ({ params }) => {
    if (params.activityId === 'INVALID_ID') {
      return HttpResponse.json(
        { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
        { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const authorizations = params.activityId === ACTIVITY_WITH_AUTHORIZATIONS_ID ? mockedActivityAuthorizations : []

    return HttpResponse.json(authorizations, { status: HttpStatusCode.OK, headers: { 'Content-Type': 'application/json' } })
  }),

  http.put(`*${getDefineActivityAuthorizationsUrl(EActivityStatus.PUBLISHED, ':activityId')}`, async ({ params, request }) => {
    if (params.activityId === 'INVALID_ID') {
      return HttpResponse.json(
        { message: 'Erreur interne du serveur', code: ErrorCodes.SERVER },
        { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const { authorizations } = await request.json() as { authorizations: { staffId: string, rights: string[] }[] }

    return HttpResponse.json(
      authorizations.map(({ staffId, rights }) => ({ staff: { id: staffId, firstName: '', lastName: '' }, rights })),
      { status: HttpStatusCode.OK, headers: { 'Content-Type': 'application/json' } }
    )
  }),
  addDraftFilesHandler,
  deleteDraftFilesHandler
]
