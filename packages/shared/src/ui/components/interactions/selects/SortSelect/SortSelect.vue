<script lang="ts" setup>
import type { SortValue } from '#shared/types/sort-criteria.types'
import type { AvSelectOption, AvSelectProps, AvSelectSelectedOption } from '@avenirs-esr/avenirs-dsav'
import { ESortField, ESortOrder } from '#shared/api/avenir-esr/index'
import { formatSortValue } from '#shared/utils/http/http-params'
import { AvSelect } from '@avenirs-esr/avenirs-dsav'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export type SortSelectProps = Omit<AvSelectProps, 'options' | 'placeholder' | 'label' | 'selectedText'>

const { labelVisible = true, ...restProps } = defineProps<SortSelectProps>()

const selectedItem = defineModel<{ itemId: SortValue }>()

const { t } = useI18n()

const sortOptions = computed<AvSelectOption[]>(() => [
  formatSortValue(ESortField.NAME, ESortOrder.ASC),
  formatSortValue(ESortField.NAME, ESortOrder.DESC),
  formatSortValue(ESortField.DATE, ESortOrder.DESC),
  formatSortValue(ESortField.DATE, ESortOrder.ASC)
].map(value => ({
  value,
  label: t(`global.components.interactions.selects.SortSelect.${value}`)
})))

const selectedSortOption = computed<AvSelectSelectedOption>({
  get () {
    return sortOptions.value.find(
      option => option.value === selectedItem.value?.itemId,
    ) ?? sortOptions.value[0]
  },
  set (option) {
    selectedItem.value = { itemId: option.value as SortValue }
  },
})

const avSelectProps = computed<AvSelectProps>(() => ({
  ...restProps,
  label: t('global.components.interactions.selects.SortSelect.label'),
  placeholder: '',
  options: sortOptions.value,
  labelVisible,
  selectedText: selectedSortOption.value.label,
  width: 'var(--dimension-8xl)',
  height: 'var(--dimension-xl)'
}))
</script>

<template>
  <AvSelect
    v-bind="avSelectProps"
    v-model="selectedSortOption"
    required
  />
</template>
