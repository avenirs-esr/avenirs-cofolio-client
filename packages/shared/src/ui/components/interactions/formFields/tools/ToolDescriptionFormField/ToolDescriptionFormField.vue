<script setup lang="ts">
import type { AddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { UpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import ToolDescriptionTextarea from '#shared/ui/components/interactions/inputs/ToolDescriptionTextarea/ToolDescriptionTextarea.vue'
import { markRaw } from 'vue'

interface ToolDescriptionFormFieldProps {
  form: AddToolForm | UpdateToolForm
}

const { form } = defineProps<ToolDescriptionFormFieldProps>()
const FormField = markRaw(form.Field)
</script>

<template>
  <FormField name="description">
    <template #default="{ field }">
      <ToolDescriptionTextarea
        :model-value="field.state.value"
        :error-message="field.state.meta.errors.filter(Boolean).join(', ')"
        required
        data-testid="tool-description-input"
        @blur="field.handleBlur"
        @update:model-value="(value) => field.handleChange(value ?? '')"
      />
    </template>
  </FormField>
</template>
