import type { EInstitutionType, InstitutionSummaryDTO } from '#shared/api/avenir-esr'
import {
  createMockedFindAllInstitutionsResponse,
  createMockedFindInstitutionByIdResponse,
  INVALID_INSTITUTION_ID,
  MOCKED_INSTITUTIONS_TOTAL_ELEMENTS,
} from '#shared/__mocks__/fixtures/institutions.fixtures'
import {
  getFindAllInstitutionsUrl,
  getFindInstitutionByIdUrl
} from '#shared/api/avenir-esr'
import { internalServerError, successJsonResponse } from '@avenirs-esr/shared/test-utils/msw'
import { http } from 'msw'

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

export const institutionsHandlers = [findAllInstitutionsHandler, findInstitutionByIdHandler]
