<script setup lang="ts">
import { useAddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import { useModal } from '#shared/composables/use-modal/use-modal'
import { useUnsavedChangesGuard } from '#shared/composables/use-unsaved-changes-guard/use-unsaved-changes-guard'
import FormCancelConfirmButtons from '#shared/ui/components/interactions/buttons/FormCancelConfirmButtons/FormCancelConfirmButtons.vue'
import ToolBannerFormField from '#shared/ui/components/interactions/formFields/tools/ToolBannerFormField/ToolBannerFormField.vue'
import ToolDescriptionFormField from '#shared/ui/components/interactions/formFields/tools/ToolDescriptionFormField/ToolDescriptionFormField.vue'
import ToolInstitutionFormField from '#shared/ui/components/interactions/formFields/tools/ToolInstitutionFormField/ToolInstitutionFormField.vue'
import ToolNameFormField from '#shared/ui/components/interactions/formFields/tools/ToolNameFormField/ToolNameFormField.vue'
import ToolUrlFormField from '#shared/ui/components/interactions/formFields/tools/ToolUrlFormField/ToolUrlFormField.vue'
import Drawer from '#shared/ui/components/overlay/drawers/Drawer/Drawer.vue'
import ConfirmationModal from '#shared/ui/components/overlay/modals/ConfirmationModal/ConfirmationModal.vue'
import { MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

export interface AddToolDrawerProps {
  show: boolean
  isNational?: boolean
}

const { show, isNational = false } = defineProps<AddToolDrawerProps>()

const emit = defineEmits<{
  close: []
}>()

const { t } = useI18n()
const { form, isFormValid, bannerFile, isSubmitting } = useAddToolForm({ isNational, onToolAdded: close })
const { modalOpened, openModal, closeModal } = useModal()
const isDirty = form.useStore(state => state.isDirty)
const { canLeave, confirm, cancel } = useUnsavedChangesGuard({ isDirty, openModal, closeModal })

const i18nKey = 'global.components.overlay.drawers.AddToolDrawer'

const formKey = ref(0)

const title = computed(() => isNational ? t(`${i18nKey}.title.national`) : t(`${i18nKey}.title.local`))

function close () {
  form.reset()
  formKey.value++
  emit('close')
}

async function handleCancel () {
  if (await canLeave()) {
    close()
  }
}
</script>

<template>
  <Drawer
    :show
    :aria-label="title"
    @close="handleCancel"
  >
    <div class="av-col av-gap-lg">
      <span class="n6 av-text-text1">{{ title }}</span>

      <form
        :key="formKey"
        class="av-col av-gap-md"
        novalidate
        data-testid="add-tool-form"
        @submit.prevent.stop="form.handleSubmit"
      >
        <ToolInstitutionFormField
          v-if="!isNational"
          :form="form"
        />

        <ToolNameFormField :form="form" />

        <ToolBannerFormField
          v-model="bannerFile"
          :form="form"
        />

        <ToolDescriptionFormField :form="form" />

        <ToolUrlFormField :form="form" />
      </form>
    </div>

    <template #footer>
      <div class="av-row av-justify-end">
        <FormCancelConfirmButtons
          :is-submitting
          :is-form-valid
          :confirm-label="t(`${i18nKey}.add`)"
          :confirm-icon="MDI_ICONS.PLUS_CIRCLE_OUTLINE"
          @cancel="handleCancel"
          @submit="form.handleSubmit"
        />
      </div>
    </template>
  </Drawer>

  <ConfirmationModal
    :opened="modalOpened"
    :description="t(`${i18nKey}.confirmationModal.description`)"
    @close="cancel"
    @confirm="confirm"
  />
</template>
