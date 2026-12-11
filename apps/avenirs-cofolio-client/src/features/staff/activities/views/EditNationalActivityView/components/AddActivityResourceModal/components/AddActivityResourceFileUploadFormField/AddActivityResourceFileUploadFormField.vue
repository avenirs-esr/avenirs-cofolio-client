<script setup lang="ts">
import type { AddActivityResourceForm } from '@/features/staff/activities/types/forms.types'
import { markRaw } from 'vue'
import { useI18n } from 'vue-i18n'
import FileUpload from '@/common/components/interaction/files/FileUpload/FileUpload.vue'
import { bytesToMegabytes, dtoToFile, isFile } from '@/common/utils/file/file'
import { ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES, ACTIVITY_RESOURCE_MAX_FILE_SIZE } from '@/features/staff/activities/config'

interface AddActivityResourceFileUploadFormFieldProps {
  form: AddActivityResourceForm
}

const { form } = defineProps<AddActivityResourceFileUploadFormFieldProps>()

const emit = defineEmits<{
  fileSelected: [file: File[]]
  fileDeleted: [fileName: string]
}>()

const { t } = useI18n()
const FormField = markRaw(form.Field)
const filesField = form.useField({ name: 'files' })

const accept = [...ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES]
const maxFileSizeMb = bytesToMegabytes(ACTIVITY_RESOURCE_MAX_FILE_SIZE)

function handleChange (files: FileList | File[]) {
  const list = Array.isArray(files) ? files : Array.from(files)
  if (list.length > 0) {
    emit('fileSelected', list)
    filesField.api.handleChange(list)
  }
}

const files = computed<File[] | null>(() => {
  const attachments = filesField.state.value.value ?? []
  return attachments.length
    ? attachments.map(attachment => isFile(attachment) ? attachment : dtoToFile(attachment))
    : null
})

const formFiles = computed<File[]>(() => files.value ?? [])

function handleModelValueUpdate (updatedFiles: File[] | null | undefined) {
  const displayedFiles = files.value ?? []
  const previous = filesField.state.value.value ?? []

  const next = (updatedFiles ?? []).map(
    file => previous[displayedFiles.indexOf(file)] ?? file,
  )

  filesField.api.handleChange(next)
  const removed = displayedFiles.filter(file => !(updatedFiles ?? []).includes(file))

  removed.forEach(file => emit('fileDeleted', file.name))
}

function getErrorMessage (fieldErrors: (string | undefined)[]): string {
  return fieldErrors.filter(Boolean).map(String).join(' ')
}
</script>

<template>
  <FormField name="files">
    <template #default="{ field }">
      <div
        class="av-col av-gap-xxs"
        data-testid="add-activity-resource-file-upload-container"
      >
        <FileUpload
          :model-value="formFiles"
          :accept="accept"
          :max-file-size-mb="maxFileSizeMb"
          :title="t('global.information.FileUpload.title')"
          :aria-label="t('global.information.FileUpload.title')"
          :description="t('global.information.FileUpload.dragAndDrop')"
          :error="getErrorMessage(field.state.meta.errors)"
          enable-multiple
          data-testid="add-activity-resource-file-upload"
          @blur="field.handleBlur"
          @change="handleChange"
          @update:model-value="handleModelValueUpdate"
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
