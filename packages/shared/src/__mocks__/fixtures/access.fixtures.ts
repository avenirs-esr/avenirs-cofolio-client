import type { ScopeInstitutionDTO, StaffScopeInstitutionsDTO } from '#shared/api/avenir-esr/index'
import { EInstitutionType } from '#shared/api/avenir-esr/index'

export function getScopeInstitutionDTO (index: number, type: EInstitutionType): ScopeInstitutionDTO {
  return {
    id: `${type.toLowerCase()}-institution-${index}`,
    title: `Établissement ${type.toLowerCase()} ${index}`,
  }
}

export function generateStaffScopeInstitutionsDTO (primaryCount: number, secondaryCount: number): StaffScopeInstitutionsDTO {
  const primaryInstitutions = Array.from(
    { length: primaryCount },
    (_, index) => getScopeInstitutionDTO(index, EInstitutionType.PRIMARY)
  )
  const secondaryInstitutions = Array.from(
    { length: secondaryCount },
    (_, index) => getScopeInstitutionDTO(index, EInstitutionType.SECONDARY)
  )

  return {
    primary: primaryInstitutions,
    secondary: secondaryInstitutions,
  }
}
