<script setup lang="ts">
import type { AddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { UpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import ImageUpload from '#shared/ui/components/interactions/files/ImageUpload/ImageUpload.vue'
import { BANNER_RATIO } from '#shared/utils/image.config'
import { markRaw } from 'vue'
import { useI18n } from 'vue-i18n'

interface ToolDescriptionFormFieldProps {
  form: AddToolForm | UpdateToolForm
}

const { form } = defineProps<ToolDescriptionFormFieldProps>()
const FormField = markRaw(form.Field)

const { t } = useI18n()

const i18nKey = 'global.components.interactions.formFields.tools.ToolBannerFormField'
</script>

<template>
  <FormField name="banner">
    <template #default="{ field }">
      <div class="av-col av-gap-xs">
        <span class="b2-regular av-text-text1">{{ t(`${i18nKey}.label`) }}</span>
        <ImageUpload
          :model-value="field.state.value"
          :image-alt="t(`${i18nKey}.alt`)"
          :aspect-ratio="BANNER_RATIO"
          :on-update="(file) => field.handleChange(file)"
          :on-delete-image="() => field.handleChange(null)"
          data-testid="add-tool-banner-upload"
        />
      </div>
    </template>
  </FormField>
</template>
