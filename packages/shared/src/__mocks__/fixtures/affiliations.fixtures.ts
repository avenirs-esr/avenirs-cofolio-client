import type { ExternalUserAffiliationOverviewDTO, GetAffiliationsParams, PagedResponseExternalUserAffiliationOverviewDTO } from '#shared/api/avenir-esr'
import { createMockedInstitutionDTO } from '#shared/__mocks__/fixtures/institutions.fixtures'
import { EUniverse, EUserCategory } from '#shared/api/avenir-esr'

export function createMockedAffiliations (): ExternalUserAffiliationOverviewDTO[] {
  return Array.from({ length: 32 }, (_, index) => ({
    id: `user-${index}`,
    firstName: `Prénom ${index}`,
    lastName: `Nom ${index}`,
    email: `user-${index}@example.com`,
    hasConnected: true,
    universes: [EUniverse.STAFF],
    categories: [index === 30 ? EUserCategory.STUDENT : EUserCategory.STAFF],
    institutions: index === 31
      ? [createMockedInstitutionDTO(2)]
      : [createMockedInstitutionDTO(1), createMockedInstitutionDTO(0)],
    groups: [],
  }))
}

export function createMockedGetAffiliationsResponse (params: GetAffiliationsParams = {}): PagedResponseExternalUserAffiliationOverviewDTO {
  const { page = 0, pageSize = 12, keyword, categories, institutionIds, groupIds, cofolioUniverses } = params
  const filtered = createMockedAffiliations().filter(user =>
    (!keyword || `${user.firstName} ${user.lastName} ${user.email}`.toLowerCase().includes(keyword.toLowerCase()))
    && (!categories?.length || user.categories.some(category => categories.includes(category)))
    && (!institutionIds?.length || user.institutions.some(institution => institutionIds.includes(institution.id)))
    && (!groupIds?.length || user.groups.some(group => groupIds.includes(group.id)))
    && (!cofolioUniverses?.length || user.universes.some(universe => cofolioUniverses.includes(universe)))
  )

  return {
    data: filtered.slice(page * pageSize, (page + 1) * pageSize),
    page: { page, pageSize, totalElements: filtered.length, totalPages: Math.ceil(filtered.length / pageSize) },
  }
}
