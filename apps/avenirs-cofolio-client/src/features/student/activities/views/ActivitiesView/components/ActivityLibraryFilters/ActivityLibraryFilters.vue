<script setup lang="ts">
import type { SortValue } from '@avenirs-esr/shared'
import type { EActivityThematic } from '@avenirs-esr/shared/api/avenir-esr'
import type { DeclaredActivityFilters } from '@/features/student/activities/types/declared-activities.types'
import { FilterEntity, formatSortValue, parseSortValue } from '@avenirs-esr/shared'
import { EDeclaredActivityStatus, ESortField, ESortOrder } from '@avenirs-esr/shared/api/avenir-esr'
import { debounce } from 'lodash-es'
import { useI18n } from 'vue-i18n'
import ActivityThematicSelect from '@/common/activities/inputs/ActivityThematicSelect/ActivityThematicSelect.vue'
import DeclaredActivityStatusSelect from '@/common/activities/inputs/DeclaredActivityStatusSelect/DeclaredActivityStatusSelect.vue'

const emit = defineEmits<{
  (e: 'update:filters', filters: DeclaredActivityFilters): void
}>()

const { t } = useI18n()

const FILTERABLE_STATUSES = Object.values(EDeclaredActivityStatus)
  .filter(status => status !== EDeclaredActivityStatus.CONSULTED)

const keyword = ref('')
const selectedThematics = ref<EActivityThematic[]>([])
const selectedStatuses = ref<EDeclaredActivityStatus[]>([])
const selectedSort = ref<{ itemId: SortValue }>({ itemId: formatSortValue(ESortField.DATE, ESortOrder.DESC) })

const thematics = computed(() =>
  selectedThematics.value.length
    ? selectedThematics.value
    : undefined
)
const statuses = computed(() => {
  if (!selectedStatuses.value.length) {
    return undefined
  }

  return selectedStatuses.value.flatMap(status =>
    status === EDeclaredActivityStatus.SUBMITTED_FOR_ASSESSMENT
      ? [status, EDeclaredActivityStatus.CONSULTED]
      : status
  )
})

const i18nKey = 'student.activities.views.ActivitiesView.ActivityLibraryTab.ActivityLibraryFilters'

const filters = computed<DeclaredActivityFilters>(() => ({
  keyword: keyword.value || undefined,
  thematics: thematics.value,
  statuses: statuses.value,
  ...parseSortValue(selectedSort.value.itemId),
}))

const debouncedEmit = debounce((payload: DeclaredActivityFilters) => {
  emit('update:filters', payload)
}, 350)

function resetAllFilters () {
  selectedThematics.value = []
  selectedStatuses.value = []
}

function getEntityName (count: number) {
  return t(`${i18nKey}.entityName`, { count })
}

watch(filters, debouncedEmit)
</script>

<template>
  <FilterEntity
    v-model:search="keyword"
    v-model:sort="selectedSort"
    :entity-name="getEntityName"
    :entity-placeholder="t(`${i18nKey}.entityPlaceholder`)"
    with-search
    with-sort
    @reset-filters="resetAllFilters"
  >
    <ActivityThematicSelect
      v-model="selectedThematics"
      label-visible
      multiple
    />

    <DeclaredActivityStatusSelect
      v-model="selectedStatuses"
      :statuses="FILTERABLE_STATUSES"
      label-visible
    />
  </FilterEntity>
</template>
