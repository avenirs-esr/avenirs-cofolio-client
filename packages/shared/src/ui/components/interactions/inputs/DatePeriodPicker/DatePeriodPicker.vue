<script setup lang="ts">
import type { DatePeriodPickerType, PickerModel } from '#shared/ui/components/interactions/inputs/DatePeriodPicker/DatePeriodPicker.types'
import type { AvDatePickerModel, AvDatePickerProps } from '@avenirs-esr/avenirs-dsav'
import { getDatePlaceholderKey, toOutputValue, toPickerValue } from '#shared/ui/components/interactions/inputs/DatePeriodPicker/DatePeriodPicker.utils'
import {
  AvCheckbox,
  AvDatePicker
} from '@avenirs-esr/avenirs-dsav'
import { computed, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'

type AvDatePickerPassThroughProps = Omit<AvDatePickerProps, 'key' | 'errorMessage' | 'modelValue' | 'range' | 'type'>

export type DatePeriodPickerProps = AvDatePickerPassThroughProps & {
  disabled?: boolean
  endDateErrors?: (string | undefined)[]
  inputFormat?: string
  outputFormat?: string
  ongoingLabel?: string
  required?: boolean
  showOngoing?: boolean
  startDateErrors?: (string | undefined)[]
  type?: DatePeriodPickerType
}

defineOptions({
  inheritAttrs: false
})

const {
  autoApply = true,
  disabled = false,
  endDateErrors,
  inputFormat = 'yyyy-MM-dd',
  label,
  clearLabel,
  ongoingLabel,
  outputFormat = 'yyyy-MM-dd',
  required = false,
  showOngoing = true,
  startDateErrors,
  type = 'month',
  ...restProps
} = defineProps<DatePeriodPickerProps>()
const IS_ONGOING = 'isOngoing'
const { t, locale } = useI18n()

const pickerLabel = computed(() => {
  const defaultLabel = label ?? t('global.components.interactions.inputs.DatePeriodPicker.period')
  return required ? `${defaultLabel} *` : defaultLabel
})

const pickerClearLabel = computed(() => clearLabel ?? t('global.components.interactions.inputs.DatePeriodPicker.clear'))
const pickerOngoingLabel = computed(() => ongoingLabel ?? t('global.components.interactions.inputs.DatePeriodPicker.ongoing'))

const startDate = defineModel<string>('startDate', { required: true })
const endDate = defineModel<string | undefined>('endDate', { default: undefined })
const isOngoing = defineModel<boolean>('isOngoing', { required: false, default: false })

const componentId = useId()
const isOngoingId = `${componentId}-ongoing`
const resetKey = ref(0)

const modelValue = computed<PickerModel>(() => {
  const startValue = toPickerValue(startDate.value, type, inputFormat)
  if (!startValue) {
    return null
  }

  if (isOngoing.value) {
    return startValue
  }

  const endValue = toPickerValue(endDate.value, type, inputFormat)
  return endValue ? [startValue, endValue] : [startValue]
})

function onUpdateModelValue (value: AvDatePickerModel) {
  if (value === null) {
    resetKey.value++
    startDate.value = ''
    endDate.value = ''
    return
  }

  if (Array.isArray(value)) {
    const [startValue, endValue] = value
    startDate.value = toOutputValue(startValue, type, outputFormat)
    endDate.value = endValue ? toOutputValue(endValue, type, outputFormat) : ''
    return
  }

  startDate.value = toOutputValue(value, type, outputFormat)
  if (isOngoing.value) {
    endDate.value = ''
  }
}

function onUpdateIsOngoing (values: (string | number | boolean | undefined)[]) {
  const checked = values[0] === IS_ONGOING
  isOngoing.value = checked

  if (checked) {
    endDate.value = ''
  }
}
const placeholder = computed(() => restProps.placeholder ?? t(getDatePlaceholderKey(type)))

const errorMessage = computed(() => [
  startDateErrors?.filter(Boolean)?.join(', '),
  endDateErrors?.filter(Boolean)?.join(', ')
].filter(Boolean).join(', ') || undefined)
</script>

<template>
  <AvDatePicker
    :key="`${type}-${isOngoing ? 'ongoing' : 'period'}-${resetKey}`"
    :error-message="errorMessage"
    :label="pickerLabel"
    :clear-label="pickerClearLabel"
    :model-value="(modelValue as AvDatePickerModel)"
    :range="!isOngoing"
    :type="type"
    :auto-apply="autoApply"
    :disabled="disabled"
    v-bind="restProps"
    :placeholder="placeholder"
    :locale="locale"
    @update:model-value="onUpdateModelValue"
  >
    <template
      v-if="showOngoing"
      #labelSuffix
    >
      <AvCheckbox
        :id="isOngoingId"
        :disabled="disabled"
        :name="IS_ONGOING"
        :model-value="isOngoing ? [IS_ONGOING] : []"
        :value="IS_ONGOING"
        :label="pickerOngoingLabel"
        @update:model-value="onUpdateIsOngoing"
      />
    </template>
  </AvDatePicker>
</template>
