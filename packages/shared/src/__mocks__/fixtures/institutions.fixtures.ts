import type { FindAllInstitutionsParams, InstitutionAdministratorUserDTO, InstitutionDTO, InstitutionSummaryDTO } from '#shared/api/avenir-esr'
import { EInstitutionType } from '#shared/api/avenir-esr'

export const MOCKED_INSTITUTIONS_TOTAL_ELEMENTS = 10
export const MOCKED_INSTITUTION_ADMINISTRATORS_TOTAL_ELEMENTS = 3
export const INVALID_INSTITUTION_ID = 'INVALID_ID'

export function createMockedInstitutionAdministratorUserDTO (
  index: number,
  overrides: Partial<InstitutionAdministratorUserDTO> = {}
): InstitutionAdministratorUserDTO {
  return {
    externalUserId: `administrator-${index}`,
    firstName: `Prénom ${index}`,
    lastName: `Nom ${index}`,
    email: `administrator-${index}@example.com`,
    ...overrides,
  }
}

export function createMockedGetInstitutionAdministratorsResponse (
  count: number = MOCKED_INSTITUTION_ADMINISTRATORS_TOTAL_ELEMENTS
): InstitutionAdministratorUserDTO[] {
  return Array.from({ length: count }, (_, index) => createMockedInstitutionAdministratorUserDTO(index))
}

export function createMockedAddInstitutionAdministratorsResponse (externalUserIds: string[]): InstitutionAdministratorUserDTO[] {
  return [...new Set(externalUserIds)].map((externalUserId, index) =>
    createMockedInstitutionAdministratorUserDTO(index, { externalUserId })
  )
}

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

export function createMockedInstitutionDTO (
  index: number,
  type: EInstitutionType = EInstitutionType.PRIMARY
): InstitutionDTO {
  const { id, name } = createMockedInstitutionSummaryDTO(index, type)

  return { id, name, type }
}

export function createMockedInstitutionDTOs (count: number, type?: EInstitutionType): InstitutionDTO[] {
  return Array.from({ length: count }, (_, index) => createMockedInstitutionDTO(index, type))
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
