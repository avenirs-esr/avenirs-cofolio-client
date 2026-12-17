<script setup lang="ts">
import type { EFeedbackStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { AvButton, AvIconText, MDI_ICONS, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { Card, ICONS, RichTextEditor, UpdateInProgressBadge, useApiErrors, useFormValidators, useTaskLoading } from '@avenirs-esr/shared'
import { EActivityStatus, EDeclaredActivityStatus, invalidateGetActivityPresentation, invalidateGetDeclaredActivityDetails, useUpdateReflection } from '@avenirs-esr/shared/api/avenir-esr'
import { useQueryClient } from '@tanstack/vue-query'
import DOMPurify from 'dompurify'
import { debounce } from 'lodash-es'
import { useI18n } from 'vue-i18n'
import { isPerspectiveEditingDisabled } from '@/common/activities/rules/activities.rules'
import { AUTO_SAVE_DEBOUNCE_DELAY } from '@/common/constants'
import { PERSPECTIVE_MAX_LENGTH } from '@/features/student/activities/views/ActivityView/components/cards/MyPerspectiveCard/config'
import { useToasterStore } from '@/store'

export interface MyPerspectiveCardProps {
  activityId: string
  perspective?: string
  activityStatus?: EDeclaredActivityStatus
  lastFeedbackStatus?: EFeedbackStatus
}

const { activityId, perspective, activityStatus } = defineProps<MyPerspectiveCardProps>()

const { t } = useI18n()
const { getErrorMessage } = useApiErrors()
const { addSuccessMessage, addErrorMessage } = useToasterStore()
const queryClient = useQueryClient()
const { isLoading, withTaskLoading } = useTaskLoading()
const { validateMax } = useFormValidators()
const { isMobile } = useAvBreakpoints()

const readonly = ref(true)
const content = ref(perspective ?? '<p></p>')
const sanitizedContent = computed(() => DOMPurify.sanitize(content.value))
const charCount = ref<number>()

const { mutate: mutateUpdateReflection, isPending: isPendingSave } = useUpdateReflection()

function updateActivityReflection (reflection: string) {
  mutateUpdateReflection({ activityId, data: { reflection } }, {
    onError: (error) => {
      addErrorMessage({
        title: t('student.activities.views.ActivityView.MyPerspectiveCard.save.error'),
        description: getErrorMessage(error)
      })
    },
    onSuccess: async () => {
      await withTaskLoading(() => Promise.all([
        invalidateGetActivityPresentation(queryClient, EActivityStatus.PUBLISHED, activityId),
        invalidateGetDeclaredActivityDetails(queryClient, activityId)
      ]))
      addSuccessMessage(t('student.activities.views.ActivityView.MyPerspectiveCard.save.success'))
      readonly.value = true
    }
  })
}

const { mutate: mutateUpdateReflectionOnAutoSave, isPending: isPendingAutoSave } = useUpdateReflection()

function updateActivityReflectionOnAutoSave (reflection: string) {
  mutateUpdateReflectionOnAutoSave({ activityId, data: { reflection } }, {
    onError: (error) => {
      addErrorMessage({
        title: t('student.activities.views.ActivityView.MyPerspectiveCard.autoSave.error'),
        description: getErrorMessage(error)
      })
    },
    onSuccess: async () => {
      await withTaskLoading(() => invalidateGetActivityPresentation(queryClient, EActivityStatus.PUBLISHED, activityId))
      addSuccessMessage(t('student.activities.views.ActivityView.MyPerspectiveCard.autoSave.success'))
    }
  })
}

const isModified = computed(() => sanitizedContent.value !== perspective)
const errors = computed(() => validateMax(charCount.value, PERSPECTIVE_MAX_LENGTH))
const editDisabledTooltip = computed(() => {
  if (activityStatus === EDeclaredActivityStatus.COMPLETED) {
    return t('student.activities.views.ActivityView.MyPerspectiveCard.editCompletedDisabledTooltip')
  }

  if (activityStatus === EDeclaredActivityStatus.SUBMITTED_FOR_ASSESSMENT) {
    return t('student.activities.views.ActivityView.MyPerspectiveCard.editSubmittedDisabledTooltip')
  }

  if (activityStatus === EDeclaredActivityStatus.UNSUBSCRIBED) {
    return t('student.activities.views.ActivityView.MyPerspectiveCard.editUnsubscribedDisabledTooltip')
  }

  return undefined
})

const onAutoSave = debounce(() => {
  if (!readonly.value
    && isModified.value
    && !isPendingAutoSave.value
    && !isPendingSave.value
    && !errors.value) {
    updateActivityReflectionOnAutoSave(sanitizedContent.value)
  }
}, AUTO_SAVE_DEBOUNCE_DELAY)

function onSave () {
  updateActivityReflection(sanitizedContent.value)
}

watch(content, () => {
  if (!readonly.value) {
    onAutoSave()
  }
})
</script>

<template>
  <Card
    background-color="var(--card2)"
    title-background="var(--card2)"
    border-color="var(--other-border-skill-card)"
    :collapsible="readonly"
    data-testid="my-perspective-card"
  >
    <template #title>
      <div class="av-row av-flex-fill av-align-center av-justify-between av-gap-sm">
        <AvIconText
          wrap-anywhere
          typography-class="n4"
          :icon="ICONS.ACTIVITY_PERSPECTIVE"
          icon-color="var(--dark-background-primary1)"
          :text="t('student.activities.views.ActivityView.MyPerspectiveCard.perspective')"
          text-color="var(--text1)"
          gap="var(--spacing-sm)"
          data-testid="my-perspective-card-title"
        />

        <div v-if="!isMobile">
          <AvButton
            v-if="readonly"
            :label="t('global.buttons.update')"
            :icon="MDI_ICONS.PENCIL_OUTLINE"
            variant="OUTLINED"
            :disabled="isPerspectiveEditingDisabled(activityStatus)"
            :disabled-tooltip="editDisabledTooltip"
            data-testid="my-perspective-card-edit-button"
            @click="readonly = false"
          />
          <UpdateInProgressBadge
            v-else
            :show="!readonly"
          />
        </div>
      </div>
    </template>

    <div class="av-col av-gap-md">
      <RichTextEditor
        v-if="!readonly"
        v-model="content"
        v-model:char-count="charCount"
        :maxlength="PERSPECTIVE_MAX_LENGTH"
        :error-message="errors"
      />
      <div
        v-else
        data-user-content
        data-testid="my-perspective-card-content"
        v-html="sanitizedContent"
      />

      <div class="av-row av-flex-fill av-align-center av-gap-sm av-justify-end">
        <div v-if="!readonly">
          <AvButton
            v-if="isModified"
            :label="t('global.buttons.save')"
            :icon="MDI_ICONS.CONTENT_SAVE_OUTLINE"
            variant="FLAT"
            :disabled="!isModified || !!errors"
            :disabled-tooltip="t('student.activities.views.ActivityView.MyPerspectiveCard.saveDisabledTooltip')"
            :is-loading="isPendingSave || isPendingAutoSave || isLoading"
            data-testid="my-perspective-card-save-button"
            @click="onSave"
          />
          <AvButton
            v-else
            :label="t('global.buttons.cancel')"
            :icon="MDI_ICONS.CLOSE_CIRCLE_OUTLINE"
            variant="DEFAULT"
            :is-loading="isPendingAutoSave || isLoading"
            data-testid="my-perspective-card-cancel-button"
            @click="readonly = true"
          />
        </div>
      </div>
      <div
        v-if="isMobile"
        class="av-row av-justify-end"
      >
        <AvButton
          v-if="readonly"
          :label="t('global.buttons.update')"
          :icon="MDI_ICONS.PENCIL_OUTLINE"
          variant="OUTLINED"
          :disabled="isPerspectiveEditingDisabled(activityStatus)"
          :disabled-tooltip="editDisabledTooltip"
          data-testid="my-perspective-card-edit-button"
          @click="readonly = false"
        />
        <UpdateInProgressBadge
          v-else
          :show="!readonly"
        />
      </div>
    </div>
  </Card>
</template>
