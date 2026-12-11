<script setup lang="ts">
import type { FileDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { AddActivityResourceFormData } from '@/features/staff/activities/types/forms.types'
import { AvModal } from '@avenirs-esr/avenirs-dsav'
import { useFormValidators } from '@avenirs-esr/shared'
import { useForm } from '@tanstack/vue-form'
import { useI18n } from 'vue-i18n'
import { useFileValidation } from '@/common/composables/use-file-validation/use-file-validation'
import { getFileExtension, isFile, renameFile, stripExtension } from '@/common/utils/file/file'
import {
  ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES,
  ACTIVITY_RESOURCE_LINK_MAX_LENGTH,
  ACTIVITY_RESOURCE_MAX_FILE_SIZE,
  ACTIVITY_RESOURCE_NAME_MAX_LENGTH
} from '@/features/staff/activities/config'
import { ActivityResourceType } from '@/features/staff/activities/types/resource.types'
import AddActivityResourceFileUploadFormField from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/components/AddActivityResourceFileUploadFormField/AddActivityResourceFileUploadFormField.vue'
import AddActivityResourceLinkInputFormField from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/components/AddActivityResourceLinkInputFormField/AddActivityResourceLinkInputFormField.vue'
import AddActivityResourceNameInputFormField from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/components/AddActivityResourceNameInputFormField/AddActivityResourceNameInputFormField.vue'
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
const { validateRequired, validateMaxLength, validateLink } = useFormValidators()
const { validateFile } = useFileValidation({
  acceptedFileTypes: [...ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES],
  maxSizeConfig: ACTIVITY_RESOURCE_MAX_FILE_SIZE,
  isRequired: true
})

function getDefaultValues (resourceType: ActivityResourceType = ActivityResourceType.FILE): AddActivityResourceFormData {
  return resourceType === ActivityResourceType.FILE
    ? { resourceType: ActivityResourceType.FILE, files: [], resourceName: '' }
    : { resourceType: ActivityResourceType.LINK, link: '' }
}

function validateFiles (files: (File | FileDTO)[]): string | undefined {
  return files.filter(isFile).map(file => validateFile(file)).find(Boolean) ?? undefined
}

function buildValidators (value: AddActivityResourceFormData) {
  return {
    fields: {
      file: isActivityResourceFileType(value) ? validateFiles(value.files) : undefined,
      link: isActivityResourceLinkType(value)
        ? validateLink(value.link, true) ?? validateMaxLength(value.link, ACTIVITY_RESOURCE_LINK_MAX_LENGTH)
        : undefined,
      resourceName: isActivityResourceFileType(value) && value.files.length === 1
        ? validateRequired(value.resourceName) ?? validateMaxLength(value.resourceName, ACTIVITY_RESOURCE_NAME_MAX_LENGTH)
        : undefined
    }
  }
}

function applyResourceName (value: AddActivityResourceFormData): AddActivityResourceFormData {
  if (!isActivityResourceFileType(value) || value.files.length !== 1) {
    return value
  }

  const [file] = value.files

  if (!isFile(file)) {
    return value
  }

  const customName = `${value.resourceName}${getFileExtension(file.name)}`
  if (customName === file.name) {
    return value
  }

  return { ...value, files: [renameFile(file, customName)] }
}

const form = useForm({
  defaultValues: getDefaultValues(),
  validators: {
    onChange: ({ value }: { value: AddActivityResourceFormData }) => buildValidators(value),
    onSubmit: ({ value }: { value: AddActivityResourceFormData }) => buildValidators(value)
  },
  onSubmit: ({ value }: { value: AddActivityResourceFormData }) => {
    emit('added', applyResourceName(value))
    onClose()
  }
})

const isFormValid = computed(() => form.useStore(s => s.isValid && !s.isValidating && s.isDirty).value)

const resourceTypeField = form.useField({ name: 'resourceType' })
const selectedType = computed(() => resourceTypeField.state.value.value)
const selectedFileCount = form.useStore(state =>
  state.values.resourceType === ActivityResourceType.FILE ? state.values.files.length : 0,
)
function onTypeChange (nextType: ActivityResourceType) {
  form.reset(getDefaultValues(nextType))
}

function onFileSelected (files: File[]) {
  if (files.length === 1 && !form.getFieldValue('resourceName')) {
    form.setFieldValue('resourceName', stripExtension(files[0].name))
  }
}

function onFileDeleted (fileName: string) {
  if (form.getFieldValue('resourceName') === stripExtension(fileName)) {
    form.setFieldValue('resourceName', '')
  }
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
        <AddActivityResourceFileUploadFormField
          :form="form"
          @file-selected="onFileSelected"
          @file-deleted="onFileDeleted"
        />
        <AddActivityResourceNameInputFormField
          v-if="selectedFileCount === 1"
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
