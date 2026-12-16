import type { InstitutionSummaryDTO } from '#shared/api/avenir-esr/index'

export type InstitutionsTableRow = Pick<InstitutionSummaryDTO, 'id' | 'name' | 'uai'>

export type InstitutionsTableVisibleColumns = Omit<InstitutionsTableRow, 'id'>
