<script setup lang="ts">
import type { AvSelectOption } from '@avenirs-esr/avenirs-dsav'
import type { TraceFilter, TraceFilterFileTypesItem } from '@avenirs-esr/shared/api/avenir-esr'
import type { FileGlobalType } from '@/common/components/interaction/selects/FileTypeMultiselect/FileTypeMultiselect.types'
import type { DateFilter, SearchFilter } from '@/types'
import { Entity, FilterEntity } from '@avenirs-esr/shared'
import { debounce } from 'lodash-es'
import FileTypeMultiselect from '@/common/components/interaction/selects/FileTypeMultiselect/FileTypeMultiselect.vue'
import { TraceType } from '@/features/student/traces/types/traces.types'
import { computeTraceFilterFileTypesFromGlobals } from '@/features/student/traces/views/StudentToolsTracesView/components/TraceFilterContainer/utils'

const { isAssociated } = defineProps<{ isAssociated: boolean }>()

const emit = defineEmits<{ (e: 'update:filters',
  payload: TraceFilter & DateFilter & SearchFilter): void }>()

const debouncedEmit = debounce((payload: TraceFilter & DateFilter & SearchFilter) => {
  emit('update:filters', payload)
}, 350)

const typesSelected = ref<TraceFilterFileTypesItem[]>([])
const fileGlobalTypesSelected = ref<AvSelectOption[]>([])

const fromDateSelected = ref<string>('')
const toDateSelected = ref<string>('')
const keyword = ref<string>('')

const entity = computed(() => isAssociated ? Entity.TRACE_ASSOCIATED : Entity.TRACE_UNASSOCIATED)

function resetAllFilters () {
  fileGlobalTypesSelected.value = []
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
    :entity="entity"
    with-search
    with-period
    with-sort
    @reset-filters="resetAllFilters"
  >
    <FileTypeMultiselect
      v-model="fileGlobalTypesSelected"
      max-height="var(--dimension-7xl)"
    />
  </FilterEntity>
</template>
