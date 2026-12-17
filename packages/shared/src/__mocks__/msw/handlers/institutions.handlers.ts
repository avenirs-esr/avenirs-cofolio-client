import type { AddInstitutionAdministratorsRequest, EInstitutionType, InstitutionSummaryDTO } from '#shared/api/avenir-esr'
import {
  createMockedAddInstitutionAdministratorsResponse,
  createMockedFindAllInstitutionsResponse,
  createMockedFindInstitutionByIdResponse,
  createMockedGetInstitutionAdministratorsResponse,
  INVALID_INSTITUTION_ID,
  MOCKED_INSTITUTIONS_TOTAL_ELEMENTS,
} from '#shared/__mocks__/fixtures/institutions.fixtures'
import {
  getAddInstitutionAdministratorsUrl,
  getFindAllInstitutionsUrl,
  getFindInstitutionByIdUrl,
  getGetInstitutionAdministratorsUrl
} from '#shared/api/avenir-esr'
import { HttpStatusCode } from '#shared/api/http-status'
import { internalServerError, successJsonResponse } from '@avenirs-esr/shared/test-utils/msw'
import { http, HttpResponse } from 'msw'

export const findAllInstitutionsErrorHandler = http.get(`*${getFindAllInstitutionsUrl()}`, async () => {
  return internalServerError()
})

const findAllInstitutionsHandler = http.get(`*${getFindAllInstitutionsUrl()}`, async ({ request }) => {
  const searchParams = new URL(request.url).searchParams
  const type = searchParams.has('type') ? (searchParams.get('type') as EInstitutionType) : undefined
  const parentId = searchParams.has('parentId') ? searchParams.get('parentId') ?? undefined : undefined

  const response = createMockedFindAllInstitutionsResponse({ type, parentId }, MOCKED_INSTITUTIONS_TOTAL_ELEMENTS)

  return successJsonResponse(response)
})

export const findInstitutionByIdErrorHandler = http.get(`*${getFindInstitutionByIdUrl(':id')}`, async () => {
  return internalServerError()
})

const findInstitutionByIdHandler = http.get(`*${getFindInstitutionByIdUrl(':id')}`, async ({ params }) => {
  const id = String(params.id)

  if (id === INVALID_INSTITUTION_ID || !id) {
    return internalServerError()
  }

  const response: InstitutionSummaryDTO = createMockedFindInstitutionByIdResponse(id)
  return successJsonResponse(response)
})

export const getInstitutionAdministratorsErrorHandler = http.get(`*${getGetInstitutionAdministratorsUrl(':institutionId')}`, internalServerError)

export const getInstitutionAdministratorsEmptyHandler = http.get(`*${getGetInstitutionAdministratorsUrl(':institutionId')}`, () => {
  return successJsonResponse(createMockedGetInstitutionAdministratorsResponse(0))
})

const getInstitutionAdministratorsHandler = http.get(`*${getGetInstitutionAdministratorsUrl(':institutionId')}`, async ({ params }) => {
  if (params.institutionId === INVALID_INSTITUTION_ID) {
    return internalServerError()
  }

  return successJsonResponse(createMockedGetInstitutionAdministratorsResponse())
})

export const addInstitutionAdministratorsErrorHandler = http.post(`*${getAddInstitutionAdministratorsUrl(':institutionId')}`, internalServerError)

const addInstitutionAdministratorsHandler = http.post(`*${getAddInstitutionAdministratorsUrl(':institutionId')}`, async ({ params, request }) => {
  if (params.institutionId === INVALID_INSTITUTION_ID) {
    return internalServerError()
  }

  const body = await request.json() as AddInstitutionAdministratorsRequest
  if (!Array.isArray(body?.externalUserIds) || body.externalUserIds.length === 0) {
    return HttpResponse.json({ message: 'externalUserIds is required' }, { status: HttpStatusCode.BAD_REQUEST })
  }

  return successJsonResponse(createMockedAddInstitutionAdministratorsResponse(body.externalUserIds))
})

export const institutionsHandlers = [
  findAllInstitutionsHandler,
  findInstitutionByIdHandler,
  getInstitutionAdministratorsHandler,
  addInstitutionAdministratorsHandler,
]
