<script setup lang="ts">
import type { AddActivityResourceForm } from '@/features/staff/activities/types/forms.types'
import { areArraysEqual, getFormErrorMessage, useFormValidators } from '@avenirs-esr/shared'
import { markRaw } from 'vue'
import { useI18n } from 'vue-i18n'
import FileUpload from '@/common/components/interaction/files/FileUpload/FileUpload.vue'
import { useFileValidation } from '@/common/composables/use-file-validation/use-file-validation'
import { bytesToMegabytes, renameFile } from '@/common/utils/file/file'
import { ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES, ACTIVITY_RESOURCE_MAX_FILE_SIZE } from '@/features/staff/activities/config'

interface AddActivityResourceFilesUploadFormFieldProps {
  form: AddActivityResourceForm
}

const { form } = defineProps<AddActivityResourceFilesUploadFormFieldProps>()

const { t } = useI18n()
const FormField = markRaw(form.Field)
const filesField = form.useField({ name: 'files' })

const { validateRequired } = useFormValidators()

const { validateFile } = useFileValidation({
  acceptedFileTypes: [...ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES],
  maxSizeConfig: ACTIVITY_RESOURCE_MAX_FILE_SIZE,
})

const pendingFileNames = ref<string[]>([])

const formFiles = computed<File[]>(() => filesField.state.value.value ?? [])

const fileErrors = computed(() => formFiles.value.map(file => validateFile(file)))
const filePillRenameInputsProps = computed(() =>
  formFiles.value.map((_, index) => ({
    errorMessage: fileErrors.value[index] ?? validateRequired(pendingFileNames.value[index]?.trim())
  }))
)

const accept = [...ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES]
const maxFileSizeMb = bytesToMegabytes(ACTIVITY_RESOURCE_MAX_FILE_SIZE)

function handleChange (files: FileList | File[]) {
  const list = Array.isArray(files) ? files : Array.from(files)
  if (list.length > 0) {
    filesField.api.handleChange(list)
  }
}

function handleModelValueUpdate (updatedFiles: File[] | null | undefined) {
  filesField.api.handleChange(updatedFiles ?? [])
}

function onPendingNamesUpdate (names: string[] | undefined) {
  const next = names ?? []

  if (areArraysEqual(next, pendingFileNames.value)) {
    return
  }

  pendingFileNames.value = next
  const current = formFiles.value

  const renamed = current.map((file, i) => {
    const name = next[i]?.trim()
    return name && name !== file.name ? renameFile(file, name) : file
  })

  if (renamed.some((file, i) => file !== current[i])) {
    filesField.api.handleChange(renamed)
  }
}

watch(formFiles, (files) => {
  const current = pendingFileNames.value
  const next = files.map((file, index) => current[index] ?? file.name)

  if (!areArraysEqual(next, current)) {
    pendingFileNames.value = next
  }
}, { immediate: true })
</script>

<template>
  <FormField name="files">
    <template #default="{ field }">
      <div
        class="av-col av-gap-xxs"
        data-testid="add-activity-resource-files-upload-container"
      >
        <FileUpload
          :model-value="formFiles"
          :pending-file-names="pendingFileNames"
          :file-pill-rename-inputs-props="filePillRenameInputsProps"
          :accept="accept"
          :max-file-size-mb="maxFileSizeMb"
          :title="t('global.information.FileUpload.title')"
          :aria-label="t('global.information.FileUpload.title')"
          :description="t('global.information.FileUpload.dragAndDrop')"
          :error="getFormErrorMessage(field.state.meta.errors)"
          renamable
          enable-multiple
          data-testid="add-activity-resource-file-upload"
          @blur="field.handleBlur"
          @change="handleChange"
          @update:model-value="handleModelValueUpdate"
          @update:pending-file-names="onPendingNamesUpdate"
        />
        <div
          class="caption-light"
          data-testid="add-activity-resource-file-upload-formats"
        >
          {{ t('global.information.FileUpload.formatsLabel') }}
          <span class="caption-bold">{{ t('staff.activities.views.EditNationalActivityView.AddActivityResourceModal.file.formatsValue') }}</span>
          •
          {{ t('global.information.FileUpload.sizeLabel') }}
          <span class="caption-bold">{{ t('global.information.FileUpload.maxMbSize', { size: bytesToMegabytes(ACTIVITY_RESOURCE_MAX_FILE_SIZE) }) }}</span>
        </div>
      </div>
    </template>
  </FormField>
</template>
