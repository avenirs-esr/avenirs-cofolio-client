import type { SortValue } from '#shared/types/sort-criteria.types'
import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const SortSelectStub = defineComponent({
  name: 'SortSelect',
  props: {
    modelValue: {
      type: Object as PropType<{ itemId: SortValue }>,
      required: true
    }
  },
  emits: ['update:modelValue'],
  template: `
    <div data-testid="sort-select-stub">
      <select
        :value="modelValue?.itemId"
        @change="$emit('update:modelValue', { itemId: $event.target.value })"
      >
        <option value="NAME_ASC">Trier de A à Z</option>
        <option value="NAME_DESC">Trier de Z à A</option>
        <option value="DATE_DESC">Trier du plus récent au plus ancien</option>
        <option value="DATE_ASC">Trier du plus ancien au plus récent</option>
      </select>
    </div>
  `
})
