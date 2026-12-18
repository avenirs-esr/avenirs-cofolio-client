import type { AddInstitutionAdministratorsRequest, EInstitutionType, InstitutionAdministratorUserDTO, InstitutionSummaryDTO } from '#shared/api/avenir-esr'
import { createMockedAffiliations } from '#shared/__mocks__/fixtures/affiliations.fixtures'
import {
  createMockedFindAllInstitutionsResponse,
  createMockedFindInstitutionByIdResponse,
  createMockedGetInstitutionAdministratorsResponse,
  INVALID_INSTITUTION_ID,
  MOCKED_INSTITUTIONS_TOTAL_ELEMENTS,
} from '#shared/__mocks__/fixtures/institutions.fixtures'
import {
  EUserCategory,
  getAddInstitutionAdministratorsUrl,
  getFindAllInstitutionsUrl,
  getFindInstitutionByIdUrl,
  getGetInstitutionAdministratorsUrl
} from '#shared/api/avenir-esr'
import { HttpStatusCode } from '#shared/api/http-status'
import { internalServerError, successJsonResponse } from '@avenirs-esr/shared/test-utils/msw'
import { http, HttpResponse } from 'msw'

const addedAdministrators = new Map<string, InstitutionAdministratorUserDTO[]>()

export function resetMockedInstitutionAdministrators () {
  addedAdministrators.clear()
}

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

  return successJsonResponse([
    ...createMockedGetInstitutionAdministratorsResponse(),
    ...(addedAdministrators.get(String(params.institutionId)) ?? []),
  ])
})

export const addInstitutionAdministratorsErrorHandler = http.post(`*${getAddInstitutionAdministratorsUrl(':institutionId')}`, internalServerError)

export const addInstitutionAdministratorsEmptyHandler = http.post(`*${getAddInstitutionAdministratorsUrl(':institutionId')}`, () => successJsonResponse([]))

const addInstitutionAdministratorsHandler = http.post(`*${getAddInstitutionAdministratorsUrl(':institutionId')}`, async ({ params, request }) => {
  if (params.institutionId === INVALID_INSTITUTION_ID) {
    return internalServerError()
  }

  const body = await request.json() as AddInstitutionAdministratorsRequest
  if (!Array.isArray(body?.externalUserIds) || body.externalUserIds.length === 0) {
    return HttpResponse.json({ message: 'externalUserIds is required' }, { status: HttpStatusCode.BAD_REQUEST })
  }

  const usersById = new Map(createMockedAffiliations().map(user => [user.id, user]))
  const administrators: InstitutionAdministratorUserDTO[] = []
  for (const id of new Set(body.externalUserIds)) {
    const user = usersById.get(id)
    if (!user) {
      return HttpResponse.json({ message: 'User not found' }, { status: HttpStatusCode.NOT_FOUND })
    }
    if (!user.categories.includes(EUserCategory.STAFF)) {
      return HttpResponse.json({ message: 'User must be staff' }, { status: HttpStatusCode.BAD_REQUEST })
    }
    administrators.push({ externalUserId: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email })
  }

  const institutionId = String(params.institutionId)
  const existing = addedAdministrators.get(institutionId) ?? []
  const existingIds = new Set([
    ...createMockedGetInstitutionAdministratorsResponse().map(admin => admin.externalUserId),
    ...existing.map(admin => admin.externalUserId),
  ])
  addedAdministrators.set(institutionId, [
    ...existing,
    ...administrators.filter(admin => !existingIds.has(admin.externalUserId)),
  ])

  return successJsonResponse(administrators)
})

export const institutionsHandlers = [
  findAllInstitutionsHandler,
  findInstitutionByIdHandler,
  getInstitutionAdministratorsHandler,
  addInstitutionAdministratorsHandler,
]
