<script setup lang="ts">
import type { AddActivityResourceFormData } from '@/features/staff/activities/types/forms.types'
import { AvModal } from '@avenirs-esr/avenirs-dsav'
import { useFormValidators } from '@avenirs-esr/shared'
import { useForm } from '@tanstack/vue-form'
import { useI18n } from 'vue-i18n'
import { useFileValidation } from '@/common/composables/use-file-validation/use-file-validation'
import {
  ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES,
  ACTIVITY_RESOURCE_LINK_MAX_LENGTH,
  ACTIVITY_RESOURCE_MAX_FILE_SIZE
} from '@/features/staff/activities/config'
import { ActivityResourceType } from '@/features/staff/activities/types/resource.types'
import AddActivityResourceFilesUploadFormField from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/components/AddActivityResourceFilesUploadFormField/AddActivityResourceFilesUploadFormField.vue'
import AddActivityResourceLinkInputFormField from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/components/AddActivityResourceLinkInputFormField/AddActivityResourceLinkInputFormField.vue'
import AddActivityResourceTypeSelectFormField from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/components/AddActivityResourceTypeSelectFormField/AddActivityResourceTypeSelectFormField.vue'
import { isActivityResourceFileType, isActivityResourceLinkType } from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/utils/resource-form.types-guard'

interface AddActivityResourceModalProps {
  opened: boolean
}

const { opened } = defineProps<AddActivityResourceModalProps>()

const emit = defineEmits<{
  close: []
  added: [payload: AddActivityResourceFormData]
}>()

const { t } = useI18n()
const { validateMaxLength, validateLink } = useFormValidators()
const { validateFile } = useFileValidation({
  acceptedFileTypes: [...ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES],
  maxSizeConfig: ACTIVITY_RESOURCE_MAX_FILE_SIZE,
  isRequired: true
})

function getDefaultValues (resourceType: ActivityResourceType = ActivityResourceType.FILE): AddActivityResourceFormData {
  return resourceType === ActivityResourceType.FILE
    ? { resourceType: ActivityResourceType.FILE, files: [] }
    : { resourceType: ActivityResourceType.LINK, link: '' }
}

function validateFiles (files: File[]): (string | undefined)[] {
  return files.map(file => validateFile(file))
}

function buildValidators (value: AddActivityResourceFormData) {
  return {
    fields: {
      file: isActivityResourceFileType(value) ? validateFiles(value.files) : undefined,
      link: isActivityResourceLinkType(value)
        ? validateLink(value.link, true) ?? validateMaxLength(value.link, ACTIVITY_RESOURCE_LINK_MAX_LENGTH)
        : undefined,
    }
  }
}

const form = useForm({
  defaultValues: getDefaultValues(),
  validators: {
    onChange: ({ value }: { value: AddActivityResourceFormData }) => buildValidators(value),
    onSubmit: ({ value }: { value: AddActivityResourceFormData }) => buildValidators(value)
  },
  onSubmit: () => {
    emit('added', form.state.values)
    onClose()
  }
})

const isFormValid = computed(() => form.useStore(s => s.isValid && !s.isValidating && s.isDirty).value)

const resourceTypeField = form.useField({ name: 'resourceType' })
const selectedType = computed(() => resourceTypeField.state.value.value)

function onTypeChange (nextType: ActivityResourceType) {
  form.reset(getDefaultValues(nextType))
}

function onClose () {
  form.reset(getDefaultValues())
  emit('close')
}
</script>

<template>
  <AvModal
    :opened="opened"
    :close-button-label="t('global.buttons.cancel')"
    :confirm-button-label="t('global.buttons.add')"
    :confirm-button-disabled="!isFormValid"
    :confirm-button-disabled-tooltip="t('global.information.invalidForm')"
    data-testid="add-activity-resource-modal"
    @close="onClose"
    @confirm="form.handleSubmit()"
  >
    <template #header>
      <span class="b2-bold av-pt-md">
        {{ t('staff.activities.views.EditNationalActivityView.AddActivityResourceModal.title') }}
      </span>
    </template>

    <form
      class="add-activity-resource-modal__form av-col av-gap-lg"
      novalidate
      @submit.prevent="form.handleSubmit()"
    >
      <AddActivityResourceTypeSelectFormField
        :form="form"
        @change="onTypeChange"
      />

      <template v-if="selectedType === ActivityResourceType.FILE">
        <AddActivityResourceFilesUploadFormField
          :form="form"
        />
      </template>

      <AddActivityResourceLinkInputFormField
        v-else
        :form="form"
      />
    </form>
  </AvModal>
</template>
