<script lang="ts" setup>
import type { ToolDTO } from '#shared/api/avenir-esr/index'
import type { BaseApiException } from '#shared/exceptions/index'
import { EToolType } from '#shared/api/avenir-esr/index'
import { useModal } from '#shared/composables/use-modal/use-modal'
import { useUnsavedChangesGuard } from '#shared/composables/use-unsaved-changes-guard/use-unsaved-changes-guard'
import { useUpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import QuerySuspense from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.vue'
import FormCancelConfirmButtons from '#shared/ui/components/interactions/buttons/FormCancelConfirmButtons/FormCancelConfirmButtons.vue'
import ToolBannerFormField from '#shared/ui/components/interactions/formFields/tools/ToolBannerFormField/ToolBannerFormField.vue'
import ToolDescriptionFormField from '#shared/ui/components/interactions/formFields/tools/ToolDescriptionFormField/ToolDescriptionFormField.vue'
import ToolNameFormField from '#shared/ui/components/interactions/formFields/tools/ToolNameFormField/ToolNameFormField.vue'
import ToolUrlFormField from '#shared/ui/components/interactions/formFields/tools/ToolUrlFormField/ToolUrlFormField.vue'
import ConfirmationModal from '#shared/ui/components/overlay/modals/ConfirmationModal/ConfirmationModal.vue'
import { MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { computed, toRefs } from 'vue'
import { useI18n } from 'vue-i18n'

export interface ToolUpdateContainerProps {
  tool: ToolDTO | undefined
  error: BaseApiException | null
  isFetching: boolean
}

const props = defineProps<ToolUpdateContainerProps>()

const emit = defineEmits(['cancel', 'updated'])

const { tool } = toRefs(props)

const { t } = useI18n()

const toolId = computed(() => tool.value?.id)
const national = computed(() => tool.value?.type === EToolType.NATIONAL)

const { form, bannerFile, isFormValid, isSubmitting } = useUpdateToolForm({
  id: toolId,
  isNational: national,
  tool,
  onToolUpdated: () => emit('updated')
})
const { modalOpened, openModal, closeModal } = useModal()
const isDirty = form.useStore(state => state.isDirty)
const { confirm, cancel } = useUnsavedChangesGuard({ isDirty, openModal, closeModal })

const i18nKey = 'global.components.containers.ToolUpdateContainer'

async function handleCancel () {
  emit('cancel')
}
</script>

<template>
  <div class="av-col av-gap-lg">
    <QuerySuspense
      :error="error"
      :is-loading="isFetching"
    >
      <form
        class="av-col av-row--md av-gap-md av-gap-lg--md"
        novalidate
        data-testid="update-tool-form"
        @submit.prevent.stop="form.handleSubmit"
      >
        <div class="av-col av-gap-md av-flex-fill">
          <ToolNameFormField :form="form" />

          <ToolBannerFormField
            v-model="bannerFile"
            :form="form"
            :remote-banner="tool?.banner"
          />

          <ToolUrlFormField :form="form" />
        </div>

        <div class="av-col av-gap-md av-flex-fill">
          <ToolDescriptionFormField :form="form" />
        </div>
      </form>
    </QuerySuspense>

    <div class="av-row av-justify-end">
      <FormCancelConfirmButtons
        :is-submitting
        :is-form-valid
        :confirm-label="t(`global.components.navigation.UpdatePageTitle.update`)"
        :confirm-icon="MDI_ICONS.PENCIL_OUTLINE"
        @cancel="handleCancel"
        @submit="form.handleSubmit"
      />
    </div>
  </div>

  <ConfirmationModal
    :opened="modalOpened"
    :description="t(`${i18nKey}.confirmationModal.description`)"
    @close="cancel"
    @confirm="confirm"
  />
</template>

<style lang="scss" scoped>
@use '@avenirs-esr/avenirs-dsav/mixins' as dsav;

.banner-container {
  width: 75%;

  @include dsav.max-width(md) {
    width: 100%;
  }
}

:deep(textarea) {
  resize: none !important;
}
</style>
