<script setup lang="ts">
import type { ScopeInstitutionDTO } from '#shared/api/avenir-esr/index'
import type { AddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { AvSelectOptionGroup, AvSelectSelectedOption } from '@avenirs-esr/avenirs-dsav'
import { EToolType, useStaffScopeInstitutions } from '#shared/api/avenir-esr/index'
import { ICONS } from '#shared/constants/icons'
import QuerySuspense from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.vue'
import { AvMessage, AvSelect } from '@avenirs-esr/avenirs-dsav'
import { computed, markRaw, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

interface ToolInstitutionFormFieldProps {
  form: AddToolForm
}

const { form } = defineProps<ToolInstitutionFormFieldProps>()
const FormField = markRaw(form.Field)

const institutionId = defineModel<string>()

const { t } = useI18n()

const { data, isFetching } = useStaffScopeInstitutions()

const selectedOption = ref<AvSelectSelectedOption>()

const primaryOptions = computed<ScopeInstitutionDTO[]>(() => data.value?.primary ?? [])
const secondaryOptions = computed<ScopeInstitutionDTO[]>(() => data.value?.secondary ?? [])

const i18nKey = 'global.components.interactions.formFields.tools.ToolInstitutionFormField'

const options = computed<AvSelectOptionGroup[]>(() => ([
  {
    id: EToolType.REGIONAL,
    label: t(`${i18nKey}.optionsGroups.${EToolType.REGIONAL}`),
    children: primaryOptions.value.map(institution => ({
      value: institution.id,
      label: institution.title,
      icon: ICONS.REGIONAL
    }))
  },
  {
    id: EToolType.LOCAL,
    label: t(`${i18nKey}.optionsGroups.${EToolType.LOCAL}`),
    children: secondaryOptions.value.map(institution => ({
      value: institution.id,
      label: institution.title,
      icon: ICONS.LOCAL
    }))
  }
]))

watch(selectedOption, (newValue) => {
  institutionId.value = String(newValue?.value ?? '')
  form.setFieldValue('institutionId', institutionId.value)
})
</script>

<template>
  <FormField name="institutionId">
    <template #default="{ field }">
      <QuerySuspense :is-fetching="isFetching">
        <AvSelect
          v-model="selectedOption"
          :options="options"
          :placeholder="t(`${i18nKey}.placeholder`)"
          :label="`${t(`${i18nKey}.label`)}\u00A0*`"
          :disabled="primaryOptions.length === 0 && secondaryOptions.length === 0"
          :disabled-tooltip="t(`${i18nKey}.disabledTooltip`)"
          width="100%"
          data-testid="add-tool-institution-select"
        />
        <AvMessage
          v-if="field.state.meta.errors"
          type="error"
          :message="field.state.meta.errors.filter(Boolean).join(', ')"
        />
      </QuerySuspense>
    </template>
  </FormField>
</template>
