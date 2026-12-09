<script setup lang="ts">
import type { AvSelectOption } from '@avenirs-esr/avenirs-dsav'
import type { TraceFilter, TraceFilterFileTypesItem } from '@avenirs-esr/shared/api/avenir-esr'
import type { FileGlobalType } from '@/common/components/interaction/selects/FileTypeMultiselect/FileTypeMultiselect.types'
import type { DateFilter, SearchFilter } from '@/types'
import { FilterEntity } from '@avenirs-esr/shared'
import { debounce } from 'lodash-es'
import { useI18n } from 'vue-i18n'
import FileTypeMultiselect from '@/common/components/interaction/selects/FileTypeMultiselect/FileTypeMultiselect.vue'
import { TraceType } from '@/features/student/traces/types/traces.types'
import { computeTraceFilterFileTypesFromGlobals } from '@/features/student/traces/views/StudentToolsTracesView/components/TraceFilterContainer/utils'

const { isAssociated } = defineProps<{ isAssociated: boolean }>()

const emit = defineEmits<{ (e: 'update:filters',
  payload: TraceFilter & DateFilter & SearchFilter): void }>()

const { t } = useI18n()

const debouncedEmit = debounce((payload: TraceFilter & DateFilter & SearchFilter) => {
  emit('update:filters', payload)
}, 350)

const typesSelected = ref<TraceFilterFileTypesItem[]>([])
const fileGlobalTypesSelected = ref<AvSelectOption[]>([])

const fromDateSelected = ref<string>('')
const toDateSelected = ref<string>('')
const keyword = ref<string>('')

const i18nKey = 'student.traces.views.StudentToolsTracesView.traceFilter'

function resetAllFilters () {
  fileGlobalTypesSelected.value = []
}

function getEntityName (count: number) {
  return t(`${i18nKey}.entityName.${isAssociated ? 'associated' : 'unassociated'}`, { count })
}

watch([
  typesSelected,
  fromDateSelected,
  toDateSelected,
  keyword,
], ([
  newTypes,
  newFromDate,
  newToDate,
  keyword,
]) => {
  debouncedEmit({
    fileTypes: newTypes,
    fromDate: newFromDate,
    toDate: newToDate,
    keyword,
    isLink: fileGlobalTypesSelected.value.some(t => t.value === TraceType.LINK) ? true : undefined
  })
})

watch(fileGlobalTypesSelected, (newFileGlobalTypes) => {
  const filesTypesWithoutLink = newFileGlobalTypes.filter(t => t.value !== TraceType.LINK)
  typesSelected.value = computeTraceFilterFileTypesFromGlobals(filesTypesWithoutLink.map(t => t.value as FileGlobalType))
})
</script>

<template>
  <FilterEntity
    v-model:search="keyword"
    v-model:from-date="fromDateSelected"
    v-model:to-date="toDateSelected"
    :entity-name="getEntityName"
    with-search
    with-period
    with-sort
    :period-placeholder="t('global.dates.periodPlaceholder.default')"
    @reset-filters="resetAllFilters"
  >
    <FileTypeMultiselect
      v-model="fileGlobalTypesSelected"
      max-height="var(--dimension-7xl)"
    />
  </FilterEntity>
</template>

<style scoped lang="scss">
:deep(input) {
  line-height: unset !important;
  height: var(--dimension-xl);
}

.reset-button {
  height: var(--dimension-xl);
}
</style>
