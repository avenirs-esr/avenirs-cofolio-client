import type { FeedbackDashboardDTO, FeedbackDetailsDTO, FeedbackOverviewDTO, FileDTO, PagedResponseFeedbackStaffListItemDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { ErrorCodes, HttpStatusCode } from '@avenirs-esr/shared'
import {
  EFeedbackStatus,
  getDeleteFeedbackAttachmentUrl,
  getGetFeedbackDashboardUrl,
  getGetFeedbackDetailsUrl,
  getGetFeedbackHistoryUrl,
  getGetStaffFeedbacksUrl,
  getSubmitFeedbackUrl,
  getUpdateFeedbackUrl,
  getUploadFeedbackAttachmentUrl

} from '@avenirs-esr/shared/api/avenir-esr'
import { successJsonResponse } from '@avenirs-esr/shared/test-utils/msw'
import { http, HttpResponse } from 'msw'
import {
  allFeedbacks,
  createMockedPagedResponseFeedbackStaffListItemDTO,
  getMockedFeedbackDashboard,
  getMockedStaffFeedbacksPaginated,
  mockedFeedbackDetailsOnAssignedActivities,
  mockedFeedbackDetailsSeen,
  mockedFeedbackDetailsSubmitted,
  mockedFeedbackDetailsWithAssociations,
  mockedFeedbackDetailsWithoutAssociations,
  mockedFeedbackDetailsWithSubAssociations,
  mockedFeedbackHistory,
  mockedUploadedFeedbackAttachment
} from '@/__mocks__/fixtures/staffs/feedbacks.fixtures'

export const getFeedbackDashboardHandler = http.get(`*${getGetFeedbackDashboardUrl()}`, ({ request }) => {
  const url = new URL(request.url)

  const activityId = url.searchParams.get('activityId')?.trim()

  const mockData = getMockedFeedbackDashboard({ activityId })

  return HttpResponse.json<FeedbackDashboardDTO>(mockData, {
    status: HttpStatusCode.OK,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const getFeedbackDashboardErrorHandler = http.get(
  `*${getGetFeedbackDashboardUrl()}`,
  () => HttpResponse.json(
    { message: 'Erreur lors de la récupération du tableau de bord' },
    { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
  )
)

export const getFeedbackDetailsWithAssociationsHandler = http.get(
  `*${getGetFeedbackDetailsUrl(':userCategory' as 'STAFF', ':feedbackId')}`,
  ({ params }) => {
    if (params.feedbackId === 'INVALID_FEEDBACK_ID') {
      return HttpResponse.json(
        { message: 'Feedback non trouvé', code: ErrorCodes.FEEDBACK_NOT_FOUND },
        { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
      )
    }

    if (params.feedbackId === mockedFeedbackDetailsWithoutAssociations.id) {
      return HttpResponse.json<FeedbackDetailsDTO>(mockedFeedbackDetailsWithoutAssociations, {
        status: HttpStatusCode.OK,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    if (params.feedbackId === mockedFeedbackDetailsWithSubAssociations.id) {
      return HttpResponse.json<FeedbackDetailsDTO>(mockedFeedbackDetailsWithSubAssociations, {
        status: HttpStatusCode.OK,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    if (params.feedbackId === mockedFeedbackDetailsSubmitted.id) {
      return HttpResponse.json<FeedbackDetailsDTO>(mockedFeedbackDetailsSubmitted, {
        status: HttpStatusCode.OK,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    if (params.feedbackId === mockedFeedbackDetailsSeen.id) {
      return HttpResponse.json<FeedbackDetailsDTO>(mockedFeedbackDetailsSeen, {
        status: HttpStatusCode.OK,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const assignedActivityFeedbackDetails = mockedFeedbackDetailsOnAssignedActivities.find(({ id }) => id === params.feedbackId)

    return HttpResponse.json<FeedbackDetailsDTO>(assignedActivityFeedbackDetails ?? mockedFeedbackDetailsWithAssociations, {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    })
  }
)

export function createGetFeedbackHistoryHandler (feedbacks: FeedbackOverviewDTO[] = mockedFeedbackHistory) {
  return http.get(
    `*${getGetFeedbackHistoryUrl(':declaredActivityId')}`,
    () => HttpResponse.json<FeedbackOverviewDTO[]>(feedbacks, {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    })
  )
}

export const getFeedbackHistoryHandler = createGetFeedbackHistoryHandler()

export const getFeedbackHistoryErrorHandler = http.get(
  `*${getGetFeedbackHistoryUrl(':declaredActivityId')}`,
  () => HttpResponse.json(
    { message: 'Erreur lors de la récupération de l\'historique des feedbacks' },
    { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
  )
)

export const getStaffFeedbacksHandler = http.get(`*${getGetStaffFeedbacksUrl()}`, ({ request }) => {
  const url = new URL(request.url)

  const activityId = url.searchParams.get('activityId')?.trim()

  if (activityId === 'INVALID_ACTIVITY_ID') {
    return HttpResponse.json(
      { message: 'Activité non trouvée', code: ErrorCodes.ACTIVITY_NOT_FOUND },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  const statusesParam = url.searchParams.getAll('statuses')
  const statuses = statusesParam.length > 0 ? (statusesParam as EFeedbackStatus[]) : undefined

  const pageParam = url.searchParams.get('page')
  const page = pageParam ? Number(pageParam) : undefined

  const pageSizeParam = url.searchParams.get('pageSize')
  const pageSize = pageSizeParam ? Number(pageSizeParam) : undefined

  const mockData = getMockedStaffFeedbacksPaginated({ statuses, activityId, page, pageSize })

  return HttpResponse.json<PagedResponseFeedbackStaffListItemDTO>(mockData, {
    status: HttpStatusCode.OK,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const getStaffFeedbacksErrorHandler = http.get(`*${getGetStaffFeedbacksUrl()}`, () =>
  HttpResponse.json(
    { message: 'Erreur lors de la récupération des feedbacks' },
    { status: HttpStatusCode.INTERNAL_SERVER_ERROR, headers: { 'Content-Type': 'application/json' } }
  ))

export const getStaffFeedbacksOverviewHandler = http.get(`*${getGetStaffFeedbacksUrl()}`, () => {
  const mockData = createMockedPagedResponseFeedbackStaffListItemDTO(3, 3, 0)
  return HttpResponse.json(mockData)
})

export const getStaffFeedbacksEmptyHandler = http.get(`*${getGetStaffFeedbacksUrl()}`, () =>
  successJsonResponse<PagedResponseFeedbackStaffListItemDTO>(
    { data: [], page: { pageSize: 3, totalElements: 0, totalPages: 0, page: 0 } }
  ))

export const getStaffFeedbacksAllSubmittedHandler = http.get(`*${getGetStaffFeedbacksUrl()}`, () => {
  const submittedFeedbacks = allFeedbacks.filter(feedback => feedback.status === EFeedbackStatus.SUBMITTED)
  return successJsonResponse<PagedResponseFeedbackStaffListItemDTO>({
    data: submittedFeedbacks,
    page: { pageSize: 3, totalElements: submittedFeedbacks.length, totalPages: 1, page: 0 }
  })
})

export const updateFeedbackHandler = http.put(`*${getUpdateFeedbackUrl(':feedbackId')}`, ({ params }) => {
  if (params.feedbackId === 'INVALID_FEEDBACK_ID') {
    return HttpResponse.json(
      { message: 'Feedback non trouvé', code: ErrorCodes.FEEDBACK_NOT_FOUND },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  if (params.feedbackId === mockedFeedbackDetailsSeen.id) {
    return HttpResponse.json(
      { message: 'Feedback déjà consulté', code: ErrorCodes.FEEDBACK_SEEN },
      { status: HttpStatusCode.CONFLICT, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return HttpResponse.json(undefined, {
    status: HttpStatusCode.NO_CONTENT,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const submitFeedbackHandler = http.post(`*${getSubmitFeedbackUrl(':feedbackId')}`, ({ params }) => {
  if (params.feedbackId === 'INVALID_FEEDBACK_ID') {
    return HttpResponse.json(
      { message: 'Feedback non trouvé', code: ErrorCodes.FEEDBACK_NOT_FOUND },
      { status: HttpStatusCode.NOT_FOUND, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return HttpResponse.json<FeedbackDetailsDTO>(
    {
      ...mockedFeedbackDetailsWithAssociations,
      id: params.feedbackId as string,
      status: 'SUBMITTED' as any
    },
    {
      status: HttpStatusCode.OK,
      headers: { 'Content-Type': 'application/json' },
    }
  )
})

export const uploadFeedbackAttachmentHandler = http.post(`*${getUploadFeedbackAttachmentUrl(':feedbackId')}`, ({ params }) => {
  if (params.feedbackId === mockedFeedbackDetailsSeen.id) {
    return HttpResponse.json(
      { message: 'Feedback déjà consulté', code: ErrorCodes.FEEDBACK_SEEN },
      { status: HttpStatusCode.CONFLICT, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return HttpResponse.json<FileDTO>(mockedUploadedFeedbackAttachment, {
    status: HttpStatusCode.OK,
    headers: { 'Content-Type': 'application/json' },
  })
})

export const deleteFeedbackAttachmentHandler = http.delete(`*${getDeleteFeedbackAttachmentUrl(':feedbackId', ':attachmentId')}`, ({ params }) => {
  if (params.feedbackId === mockedFeedbackDetailsSeen.id) {
    return HttpResponse.json(
      { message: 'Feedback déjà consulté', code: ErrorCodes.FEEDBACK_SEEN },
      { status: HttpStatusCode.CONFLICT, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return new HttpResponse(null, { status: HttpStatusCode.NO_CONTENT })
})

export const feedbacksHandlers = [
  getFeedbackDashboardHandler,
  getFeedbackHistoryHandler,
  getFeedbackDetailsWithAssociationsHandler,
  getStaffFeedbacksHandler,
  updateFeedbackHandler,
  submitFeedbackHandler,
  uploadFeedbackAttachmentHandler,
  deleteFeedbackAttachmentHandler,
]
