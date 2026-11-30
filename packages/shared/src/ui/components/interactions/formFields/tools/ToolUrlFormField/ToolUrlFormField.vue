<script setup lang="ts">
import type { AddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { UpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import Input from '#shared/ui/components/interactions/inputs/Input/Input.vue'
import { MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { markRaw } from 'vue'
import { useI18n } from 'vue-i18n'

interface ToolUrlFormFieldProps {
  form: AddToolForm | UpdateToolForm
}

const { form } = defineProps<ToolUrlFormFieldProps>()
const FormField = markRaw(form.Field)

const { t } = useI18n()

const i18nKey = 'global.components.interactions.formFields.tools.ToolUrlFormField'
</script>

<template>
  <FormField name="url">
    <template #default="{ field }">
      <Input
        :model-value="field.state.value"
        type="url"
        :label="t(`${i18nKey}.label`)"
        :placeholder="t(`${i18nKey}.placeholder`)"
        :prefix-icon="MDI_ICONS.LINK"
        :error-message="field.state.meta.errors.filter(Boolean).join(', ')"
        required
        label-visible
        data-testid="add-tool-url-input"
        @blur="field.handleBlur"
        @update:model-value="(value) => field.handleChange(String(value ?? ''))"
      />
    </template>
  </FormField>
</template>
