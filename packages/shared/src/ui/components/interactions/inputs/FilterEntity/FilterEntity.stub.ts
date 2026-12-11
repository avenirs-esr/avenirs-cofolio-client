import type { SortValue } from '#shared/types/sort-criteria.types'
import type { PropType } from 'vue'
import { Entity } from '#shared/ui/components/interactions/inputs/FilterEntity/FilterEntity.types'
import { defineComponent } from 'vue'

export const FilterEntityStub = defineComponent({
  name: 'FilterEntity',
  props: {
    entity: {
      type: String as PropType<Entity>,
      default: Entity.ELEMENT,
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
