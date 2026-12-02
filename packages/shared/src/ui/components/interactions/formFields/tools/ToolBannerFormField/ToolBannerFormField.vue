<script setup lang="ts">
import type { FileDTO } from '#shared/api/avenir-esr/index'
import type { AddToolForm, ToolFormData } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { UpdateToolForm, UpdateToolFormData } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import type { AnyFieldApi } from '#shared/types/forms.types'
import { ToolFormDataBannerAction } from '#shared/types/forms.types'
import ImageUpload from '#shared/ui/components/interactions/files/ImageUpload/ImageUpload.vue'
import { BANNER_RATIO } from '#shared/utils/image.config'
import { markRaw } from 'vue'
import { useI18n } from 'vue-i18n'

interface ToolBannerFormFieldProps {
  form: AddToolForm | UpdateToolForm
  remoteBanner?: FileDTO
}

const { form, remoteBanner } = defineProps<ToolBannerFormFieldProps>()

const bannerFile = defineModel<File | null>()

const FormField = markRaw(form.Field)
const { t } = useI18n()

type BannerField = AnyFieldApi<ToolFormData | UpdateToolFormData, 'bannerAction'>

const i18nKey = 'global.components.interactions.formFields.tools.ToolBannerFormField'

function shouldDisplayRemoteBanner (bannerAction: ToolFormDataBannerAction) {
  return bannerAction === ToolFormDataBannerAction.NONE
}

function onUpdate (field: BannerField) {
  field.setValue(ToolFormDataBannerAction.UPDATE)
}

function onDelete (field: BannerField) {
  bannerFile.value = null
  field.setValue(remoteBanner
    ? ToolFormDataBannerAction.DELETE
    : ToolFormDataBannerAction.NONE)
}
</script>

<template>
  <FormField name="bannerAction">
    <template #default="{ field }">
      <div class="av-col av-gap-xs">
        <span class="b2-regular av-text-text1">{{ t(`${i18nKey}.label`) }}</span>
        <ImageUpload
          v-model="bannerFile"
          :on-update="() => onUpdate(field)"
          :on-delete-image="() => onDelete(field)"
          :default-image-url="shouldDisplayRemoteBanner(field.state.value) ? remoteBanner?.url : undefined"
          :default-image-name="shouldDisplayRemoteBanner(field.state.value) ? remoteBanner?.fileName : undefined"
          :image-alt="t(`${i18nKey}.alt`)"
          :aspect-ratio="BANNER_RATIO"
          data-testid="add-tool-banner-upload"
        />
      </div>
    </template>
  </FormField>
</template>
