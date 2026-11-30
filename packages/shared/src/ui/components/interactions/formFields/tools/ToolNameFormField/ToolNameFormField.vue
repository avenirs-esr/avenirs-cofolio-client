<script setup lang="ts">
import type { AddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { UpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import ToolNameInput from '#shared/ui/components/interactions/inputs/ToolNameInput/ToolNameInput.vue'
import { markRaw } from 'vue'

interface ToolNameFormFieldProps {
  form: AddToolForm | UpdateToolForm
}

const { form } = defineProps<ToolNameFormFieldProps>()
const FormField = markRaw(form.Field)
</script>

<template>
  <FormField name="name">
    <template #default="{ field }">
      <ToolNameInput
        :model-value="field.state.value"
        :error-message="field.state.meta.errors.filter(Boolean).join(', ')"
        required
        data-testid="add-tool-name-input"
        @blur="field.handleBlur"
        @update:model-value="(value) => field.handleChange(value ?? '')"
      />
    </template>
  </FormField>
</template>
