import type { FindAllInstitutionsParams, InstitutionSummaryDTO } from '#shared/api/avenir-esr'
import { EInstitutionType } from '#shared/api/avenir-esr'

export const MOCKED_INSTITUTIONS_TOTAL_ELEMENTS = 10
export const INVALID_INSTITUTION_ID = 'INVALID_ID'

export function createMockedInstitutionSummaryDTO (
  index: number,
  type: EInstitutionType = EInstitutionType.PRIMARY
): InstitutionSummaryDTO {
  const createdAt = new Date(Date.UTC(2024, 0, 1 + index, 10, 30))
  const updatedAt = new Date(createdAt.getTime() + 24 * 60 * 60 * 1000)

  return {
    id: `institution-${index}`,
    name: `Établissement ${index}`,
    uai: `${index.toString().padStart(8, '0')}A`,
    sigle: `ETAB${index}`,
    type,
    createdAt: createdAt.toISOString(),
    updatedAt: updatedAt.toISOString(),
  }
}

export function createMockedInstitutionSummaryDTOs (count: number, type?: EInstitutionType): InstitutionSummaryDTO[] {
  return Array.from({ length: count }, (_, index) => createMockedInstitutionSummaryDTO(index, type))
}

export function createMockedFindAllInstitutionsResponse (
  findAllInstitutionsParams?: FindAllInstitutionsParams,
  totalElements: number = MOCKED_INSTITUTIONS_TOTAL_ELEMENTS
): InstitutionSummaryDTO[] {
  const mockedInstitutions = createMockedInstitutionSummaryDTOs(totalElements)

  let filteredInstitutions = mockedInstitutions

  if (findAllInstitutionsParams?.type) {
    filteredInstitutions = filteredInstitutions.filter(
      institution => institution.type === findAllInstitutionsParams.type
    )
  }

  return filteredInstitutions
}

export function createMockedFindInstitutionByIdResponse (
  id: string,
  overrides: Partial<InstitutionSummaryDTO> = {}
): InstitutionSummaryDTO {
  const index = Number.parseInt(id.replace('institution-', ''), 10) || 0
  return {
    ...createMockedInstitutionSummaryDTO(index),
    id,
    ...overrides,
  }
}
