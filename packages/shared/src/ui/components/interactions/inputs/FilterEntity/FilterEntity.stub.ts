import type { SortValue } from '#shared/types/sort-criteria.types'
import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const FilterEntityStub = defineComponent({
  name: 'FilterEntity',
  props: {
    entityName: {
      type: Function as PropType<(count: number) => string>,
      required: false,
    },
    entityPlaceholder: {
      type: String,
      required: false,
    },
    withSearch: {
      type: Boolean,
      required: false,
      default: false,
    },
    withPeriod: {
      type: Boolean,
      required: false,
      default: false,
    },
    withSort: {
      type: Boolean,
      required: false,
      default: false,
    },
    periodPlaceholder: {
      type: String,
      required: false,
    },
    search: {
      type: String,
      required: false,
    },
    fromDate: {
      type: String,
      required: false,
    },
    toDate: {
      type: String,
      required: false,
    },
    sort: {
      type: Object as PropType<{ itemId: SortValue }>,
      required: false,
    },
  },
  emits: [
    'resetFilters',
    'update:search',
    'update:fromDate',
    'update:toDate',
    'update:sort',
  ],
  template: '<div data-testid="filter-entity-stub"><slot /></div>',
})
