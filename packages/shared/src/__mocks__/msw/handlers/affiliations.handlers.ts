import type { EUniverse, EUserCategory } from '#shared/api/avenir-esr'
import { createMockedGetAffiliationsResponse } from '#shared/__mocks__/fixtures/affiliations.fixtures'
import { getGetAffiliationsUrl } from '#shared/api/avenir-esr'
import { internalServerError, successJsonResponse } from '@avenirs-esr/shared/test-utils/msw'
import { http } from 'msw'

export const getAffiliationsErrorHandler = http.get(`*${getGetAffiliationsUrl()}`, internalServerError)

const getAffiliationsHandler = http.get(`*${getGetAffiliationsUrl()}`, ({ request }) => {
  const params = new URL(request.url).searchParams

  return successJsonResponse(createMockedGetAffiliationsResponse({
    page: params.has('page') ? Number(params.get('page')) : undefined,
    pageSize: params.has('pageSize') ? Number(params.get('pageSize')) : undefined,
    keyword: params.get('keyword') ?? undefined,
    categories: params.getAll('categories') as EUserCategory[],
    institutionIds: params.getAll('institutionIds'),
    groupIds: params.getAll('groupIds'),
    cofolioUniverses: params.getAll('cofolioUniverses') as EUniverse[],
  }))
})

export const affiliationsHandlers = [
  getAffiliationsHandler,
]
