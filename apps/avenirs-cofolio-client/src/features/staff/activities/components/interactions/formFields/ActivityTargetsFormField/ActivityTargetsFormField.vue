<script setup lang="ts">
import type { AvAutocompleteOption } from '@avenirs-esr/avenirs-dsav'
import type { IdTitle } from '@avenirs-esr/shared'
import type { ActivityDraftUpdateRequest } from '@avenirs-esr/shared/api/avenir-esr'
import type { ActivityTarget } from '@/features/staff/activities/types/activity-targets.types'
import type { EditActivityForm } from '@/features/staff/activities/types/forms.types'
import { AvMessage, MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { Card, QuerySuspense } from '@avenirs-esr/shared'
import { useStaffScope } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import Autocomplete from '@/common/components/interaction/selects/Autocomplete/Autocomplete.vue'
import DeleteOverlay from '@/common/components/overlay/DeleteOverlay/DeleteOverlay.vue'
import { scopeToActivityTargets } from '@/features/staff/activities/utils/activity-targets.utils'
import ToggleParameterCard from '@/features/staff/global/components/cards/ToggleParameterCard/ToggleParameterCard.vue'

interface ActivityTargetsFormFieldProps {
  form: EditActivityForm
}

interface SelectedTarget extends IdTitle {
  typeLabel: string
}

const { form } = defineProps<ActivityTargetsFormFieldProps>()

const emit = defineEmits<{
  autosave: [value: ActivityDraftUpdateRequest]
}>()

const { t } = useI18n()

const search = ref('')

const { data: scope, isLoading, error } = useStaffScope()

const institutionIds = form.useStore(state => state.values.targetInstitutionIds)
const groupIds = form.useStore(state => state.values.targetGroupIds)

const availableTargets = computed(() => scopeToActivityTargets(scope.value))
const availableTargetsById = computed(() => new Map(availableTargets.value.map(target => [target.id, target])))

const selectedIds = computed(() => [...institutionIds.value, ...groupIds.value])
const isNationalField = form.useField({ name: 'isNational' })
const hasOldTargets = selectedIds.value.length > 0

function getTypeLabel (target: ActivityTarget): string {
  return t(`staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.types.${target.type}`)
}

function toOption (target: ActivityTarget): AvAutocompleteOption {
  const context = target.path.length > 0 ? ` · ${target.path.join(' › ')}` : ''

  return {
    value: target.id,
    label: target.title,
    description: `${getTypeLabel(target)}${context}`,
  }
}

const options = computed<AvAutocompleteOption[]>(() => availableTargets.value.map(toOption))

function toSelectedTarget (id: string, isInstitution: boolean): SelectedTarget {
  const target = availableTargetsById.value.get(id)

  return {
    id,
    title: target?.title ?? t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.outOfScopeTitle'),
    typeLabel: target
      ? getTypeLabel(target)
      : t(`staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.types.${isInstitution ? 'INSTITUTION' : 'GROUP'}`),
  }
}

const selectedTargets = computed<SelectedTarget[]>(() => [
  ...institutionIds.value.map(id => toSelectedTarget(id, true)),
  ...groupIds.value.map(id => toSelectedTarget(id, false)),
])

const isNational = computed({
  get: () => isNationalField.state.value.value === true,
  set: (newValue: boolean) => {
    form.setFieldValue('isNational', newValue)
    if (newValue) {
      form.setFieldValue('targetInstitutionIds', [])
      form.setFieldValue('targetGroupIds', [])
      emit('autosave', { national: true, targetInstitutionIds: [], targetGroupIds: [] })
    }
    else {
      emit('autosave', { national: false })
    }
  },
})

function updateTargets (nextInstitutionIds: string[], nextGroupIds: string[]) {
  form.setFieldValue('targetInstitutionIds', nextInstitutionIds)
  form.setFieldValue('targetGroupIds', nextGroupIds)
  emit('autosave', { targetInstitutionIds: nextInstitutionIds, targetGroupIds: nextGroupIds })
}

const selectedOptions = computed<AvAutocompleteOption[]>({
  get: () => selectedIds.value
    .map(id => availableTargetsById.value.get(id))
    .filter((target): target is ActivityTarget => !!target)
    .map(toOption),
  set: (newOptions) => {
    const pickedIds = new Set(newOptions.map(option => option.value.toString()))
    const keepsId = (id: string) => pickedIds.has(id) || !availableTargetsById.value.has(id)
    const addedTargets = [...pickedIds]
      .filter(id => !selectedIds.value.includes(id))
      .map(id => availableTargetsById.value.get(id)!)

    updateTargets(
      [...institutionIds.value.filter(keepsId), ...addedTargets.filter(target => target.isInstitution).map(target => target.id)],
      [...groupIds.value.filter(keepsId), ...addedTargets.filter(target => !target.isInstitution).map(target => target.id)],
    )
  },
})

function removeTarget (id: string) {
  updateTargets(
    institutionIds.value.filter(institutionId => institutionId !== id),
    groupIds.value.filter(groupId => groupId !== id),
  )
}
</script>

<template>
  <div
    class="av-col av-gap-sm"
    data-testid="activity-targets-form-field"
  >
    <ToggleParameterCard
      v-model="isNational"
      toggle-id="activity-national-toggle"
      data-testid="activity-national-parameter-toggle"
      :title="t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.nationalToggleTitle')"
      :icon="MDI_ICONS.MAP_MARKER_MULTIPLE_OUTLINE"
      :disabled-tooltip="t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.nationalToggleDisabledTooltip')"
    >
      <span class="b2-regular av-text-text1">{{
        t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.nationalToggleDescription')
      }}</span>
    </ToggleParameterCard>

    <AvMessage
      type="info"
      data-testid="activity-targets-scope-message"
      :message="isNational
        ? t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.national')
        : t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.targeted', { count: selectedIds.length })"
    />

    <span class="b2-regular av-text-text1">{{
      t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.description')
    }}</span>

    <QuerySuspense
      :is-loading="isLoading"
      :error="error"
      :error-title="t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.fetchError')"
    >
      <Autocomplete
        v-model="selectedOptions"
        v-model:search="search"
        :options="options"
        :multi-select="true"
        :show-selected-section="false"
        :display-selection-in-input="false"
        :input-options="{
          label: `${t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.label')}${isNational ? '' : ' *'}`,
          placeholder: t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.placeholder'),
          disabled: isNational,
          disabledTooltip: t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.targetsDisabledTooltip'),
        }"
        :items-title-max-lines="2"
        dropdown-class="activity-targets-form-field__dropdown"
        dropdown-width="100%"
        data-testid="activity-targets-autocomplete"
      />
    </QuerySuspense>

    <AvMessage
      v-if="hasOldTargets"
      type="warning"
      data-testid="activity-older-targets-message"
      :message="t('staff.activities.views.EditNationalActivityView.ActivityTargetsFormField.olderTargets')"
    />

    <div
      v-if="selectedTargets.length > 0"
      class="av-h-full av-col av-gap-md"
      data-testid="activity-targets-selected-list"
    >
      <span class="av-label b2-light">
        {{
          t('student.associations.cards.SelectedAssociateItemsContainer.label', { count: selectedTargets.length })
        }}
      </span>

      <Card
        class="av-flex-fill selected-associate-items-container"
        title-background="var(--card2)"
        background-color="var(--surface-background)"
        border-color="transparent"
      >
        <div class="selected-associate-items-container__list av-h-full av-gap-sm av-row av-wrap av-align-start">
          <DeleteOverlay
            v-for="item in selectedTargets"
            :key="item.id"
            button-theme="PRIMARY"
            @delete="() => removeTarget(item.id)"
          >
            <div
              class="av-col av-gap-xxs av-py-xs av-pl-sm av-pr-xl av-border-width-sm av-border-style-solid av-border-stroke av-radius-md av-background-base"
              data-testid="activity-targets-selected-item"
            >
              <span
                class="caption-light av-text-text1"
                data-testid="activity-targets-selected-type"
              >{{ item.typeLabel }}</span>
              <span
                class="b2-bold av-text-text1 av-wrap-anywhere"
                :title="item.title"
              >{{ item.title }}</span>
            </div>
          </DeleteOverlay>
        </div>
      </Card>
    </div>
  </div>
</template>

<style lang="scss" scoped>
:deep(.activity-targets-form-field__dropdown) {
  position: static !important;
}
</style>
