import type { ESortField, ESortOrder } from '#shared/api/avenir-esr/index'
import type { SortCriteria, SortValue } from '#shared/types/sort-criteria.types'

export function formatSortValue (sortField: ESortField, sortOrder: ESortOrder): SortValue {
  return `${sortField}_${sortOrder}`
}

export function parseSortValue (value: SortValue): SortCriteria {
  const [sortField, sortOrder] = value.split('_') as [ESortField, ESortOrder]
  return { sortField, sortOrder }
}
