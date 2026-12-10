<script lang="ts" setup>
import type { SortValue } from '#shared/types/sort-criteria.types'
import type { Slot } from 'vue'
import { ESortField, ESortOrder } from '#shared/api/avenir-esr/index'
import { useModal } from '#shared/composables/use-modal/use-modal'
import DatePeriodPicker from '#shared/ui/components/interactions/inputs/DatePeriodPicker/DatePeriodPicker.vue'
import SearchEntityInput from '#shared/ui/components/interactions/inputs/SearchEntityInput/SearchEntityInput.vue'
import SortSelect from '#shared/ui/components/interactions/selects/SortSelect/SortSelect.vue'
import { formatSortValue } from '#shared/utils/http/http-params'
import { AvButton, AvModal, MDI_ICONS, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export interface FilterEntityProps {
  /**
   * Name of the entity being filtered.
   * @param count The number of entities to determine singular or plural form.
   * @returns The localized name of the entity based on the count.
   * Add a singular form for the SearchEntityInput (e.g. 'a trace' will give 'Search a trace').
   * Add a plural form for the filter button (e.g. 'traces' will give 'Filter traces').
   */
  entityName?: (count: number) => string

  /**
   * Placeholder text for the SearchEntityInput
   */
  entityPlaceholder?: string

  /**
   * Whether to include a search input.
   * @default false
   */
  withSearch?: boolean

  /**
   * Whether to include a date period filter.
   * @default false
   */
  withPeriod?: boolean

  /**
   * Whether to include a sort input.
   * @default false
   */
  withSort?: boolean

  /**
   * Placeholder text for the date period picker
   */
  periodPlaceholder?: string
}

const { withSearch = false, withPeriod = false, entityName = undefined, withSort = false } = defineProps<FilterEntityProps>()

const emit = defineEmits<{
  (e: 'resetFilters'): void
}>()

const slots = defineSlots<{
  /**
   * Default slot for additional filter inputs
   * Do not pass containers, only pass individual filter inputs
   */
  default: Slot
}>()

const DEFAULT_SEARCH = ''
const DEFAULT_SORT = { itemId: formatSortValue(ESortField.DATE, ESortOrder.DESC) }

const search = defineModel<string>('search', { default: DEFAULT_SEARCH })
const fromDate = defineModel<string>('fromDate', { default: '' })
const toDate = defineModel<string>('toDate', { default: '' })
const sort = defineModel<{ itemId: SortValue }>('sort', {
  default: () => ({
    itemId: formatSortValue(ESortField.DATE, ESortOrder.DESC),
  }),
})

const { t } = useI18n()
const { isMobile } = useAvBreakpoints()
const { modalOpened, openModal, closeModal } = useModal()

const show = computed(() => withSearch || withPeriod || withSort || slots.default)

const i18nKey = 'global.components.interactions.inputs.FilterEntity'
const SINGULAR = 1
const PLURAL = 2

function finalEntityName (count: number) {
  if (entityName) {
    return entityName(count)
  }

  return t(`${i18nKey}.entityName`, { count })
}

function resetAllFilters () {
  search.value = DEFAULT_SEARCH
  sort.value = DEFAULT_SORT
  fromDate.value = ''
  toDate.value = ''
  emit('resetFilters')
}
</script>

<template>
  <template v-if="show">
    <AvButton
      v-if="isMobile"
      :label="t(`${i18nKey}.filter`, { entityName: finalEntityName(PLURAL) })"
      variant="OUTLINED"
      :icon="MDI_ICONS.FILTER_OUTLINE"
      data-testid="filter-button"
      @click="openModal"
    />
    <component
      :is="isMobile ? AvModal : 'div'"
      v-bind="isMobile ? {
        opened: modalOpened,
        closeButtonLabel: t(`${i18nKey}.close`),
      } : {}"
      @close="closeModal"
    >
      <div class="av-row av-gap-sm av-wrap av-align-end">
        <SearchEntityInput
          v-if="withSearch"
          v-model="search"
          :entity-name="finalEntityName(SINGULAR)"
          :entity-placeholder="entityPlaceholder"
        />
        <DatePeriodPicker
          v-if="withPeriod"
          v-model:start-date="fromDate"
          v-model:end-date="toDate"
          type="date"
          :show-ongoing="false"
          :placeholder="periodPlaceholder"
          :aria-label="periodPlaceholder"
          width="var(--dimension-7xl)"
          label-visible
        />
        <slot />
        <SortSelect
          v-if="withSort"
          v-model="sort"
        />
        <AvButton
          :label="t(`${i18nKey}.reset`)"
          :icon="MDI_ICONS.REFRESH"
          class="reset-button"
          variant="OUTLINED"
          size="LG"
          data-testid="reset-button"
          @click="resetAllFilters"
        />
      </div>
    </component>
  </template>
</template>

<style scoped lang="scss">
:deep(input) {
  height: var(--dimension-xl);
}
</style>
