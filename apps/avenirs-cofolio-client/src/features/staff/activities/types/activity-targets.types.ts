import type { GroupDTO, InstitutionDTO, ScopeNodeResponseType } from '@avenirs-esr/shared/api/avenir-esr'

export interface ActivityTarget {
  id: string
  title: string
  type: ScopeNodeResponseType
  isInstitution: boolean
  path: string[]
}

export type GenericActivityTargetType = 'INSTITUTION' | 'GROUP'

export type ActivityTargetType
  = | ActivityTarget['type']
    | InstitutionDTO['type']
    | GroupDTO['type']
    | GenericActivityTargetType
