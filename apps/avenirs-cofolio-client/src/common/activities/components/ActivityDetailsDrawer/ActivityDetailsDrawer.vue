<script lang="ts" setup>
import type { AvSelectModelValue, AvSelectOption } from '@avenirs-esr/avenirs-dsav'
import type { ActivityContentDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { AvAccordion, AvAccordionsGroup, AvSelect } from '@avenirs-esr/avenirs-dsav'
import { Drawer, ICONS, QuerySuspense } from '@avenirs-esr/shared'
import { EActivityStatus, useGetActivityContent } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import ActivityDescriptionContent from '@/common/activities/components/ActivityDescriptionContent/ActivityDescriptionContent.vue'
import ActivityPeriodDisplay from '@/common/activities/components/ActivityPeriodDisplay/ActivityPeriodDisplay.vue'
import ActivityRecommendedCompletionContextsList from '@/common/activities/components/ActivityRecommendedCompletionContextsList/ActivityRecommendedCompletionContextsList.vue'

export interface ActivityDetailsDrawerProps {
  show: boolean
  activity: ActivityContentDTO
}

const { show, activity } = defineProps<ActivityDetailsDrawerProps>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const selectedSubActivityId = ref<string>()
const activeAccordionActivity = ref(0)
const activeAccordionSubActivity = ref(0)

const { t } = useI18n()

const subActivities = computed(() => activity.subActivities ?? [])
const hasSubActivities = computed(() => subActivities.value.length > 0)

const subActivityOptions = computed<AvSelectOption[]>(() =>
  subActivities.value.map(subActivityOverview => ({
    value: subActivityOverview.id,
    label: subActivityOverview.title,
  }))
)

const selectedSubActivityOption = computed<AvSelectModelValue>({
  get: () => subActivityOptions.value.find(option => option.value === selectedSubActivityId.value) ?? null,
  set: (newValue) => {
    if (newValue && !Array.isArray(newValue)) {
      selectedSubActivityId.value = String(newValue.value)
    }
  },
})

const { data: subActivity, isLoading: isSubActivityLoading, error: subActivityError } = useGetActivityContent(
  EActivityStatus.PUBLISHED,
  () => selectedSubActivityId.value ?? '',
  {
    query: {
      enabled: computed(() => show && !!selectedSubActivityId.value),
    },
  },
)

const hasSubActivityPeriod = computed(() => !!subActivity.value?.startDate || !!subActivity.value?.endDate)

const i18nKey = 'global.activities.components.ActivityDetailsDrawer'

watch(subActivities, (newSubActivities) => {
  const isSelectionValid = newSubActivities.some(subActivityOverview => subActivityOverview.id === selectedSubActivityId.value)
  if (!isSelectionValid) {
    selectedSubActivityId.value = newSubActivities[0]?.id
  }
}, { immediate: true })
</script>

<template>
  <Drawer
    :show="show"
    :confirm-cancel-props="{ cancelLabel: t('global.buttons.close') }"
    close-on-click-outside
    data-testid="activity-details-drawer"
    @close="emit('close')"
  >
    <div class="av-col av-gap-md">
      <span
        class="n6 av-text-text1"
        data-testid="activity-details-drawer-title"
      >{{ activity.title }}</span>

      <AvAccordionsGroup :active-accordion="activeAccordionActivity">
        <AvAccordion
          :title="t(`${i18nKey}.sections.consign`)"
          :icon="ICONS.ACTIVITY_CONSIGN"
          data-testid="activity-details-drawer-consign-accordion"
        >
          <ActivityDescriptionContent :description="activity.description" />
        </AvAccordion>

        <AvAccordion
          :title="t(`${i18nKey}.sections.context`)"
          :icon="ICONS.ACTIVITY_CONTEXT"
          data-testid="activity-details-drawer-context-accordion"
        >
          <ActivityRecommendedCompletionContextsList :recommended-completion-contexts="activity.recommendedCompletionContexts" />
        </AvAccordion>

        <AvAccordion
          v-if="hasSubActivities"
          :title="t(`${i18nKey}.sections.subActivity`)"
          :icon="ICONS.SUB_ACTIVITY"
          data-testid="activity-details-drawer-sub-activity-accordion"
        >
          <div class="av-col av-gap-md">
            <AvSelect
              v-model="selectedSubActivityOption"
              :label="t(`${i18nKey}.subActivitySelect.label`)"
              :placeholder="t(`${i18nKey}.subActivitySelect.label`)"
              :options="subActivityOptions"
              width="100%"
              data-testid="activity-details-drawer-sub-activity-select"
            />

            <QuerySuspense
              :is-loading="isSubActivityLoading"
              :error="subActivityError"
            >
              <div
                v-if="subActivity"
                class="av-col av-gap-md"
                data-testid="activity-details-drawer-sub-activity-details"
              >
                <ActivityPeriodDisplay
                  v-if="hasSubActivityPeriod"
                  :start-date="subActivity.startDate"
                  :end-date="subActivity.endDate"
                />

                <span
                  class="n6 av-text-text1"
                  data-testid="activity-details-drawer-sub-activity-title"
                >{{ subActivity.title }}</span>

                <AvAccordionsGroup :active-accordion="activeAccordionSubActivity">
                  <AvAccordion
                    :title="t(`${i18nKey}.sections.consign`)"
                    :icon="ICONS.ACTIVITY_CONSIGN"
                    data-testid="activity-details-drawer-sub-activity-consign-accordion"
                  >
                    <ActivityDescriptionContent :description="subActivity.description" />
                  </AvAccordion>

                  <AvAccordion
                    :title="t(`${i18nKey}.sections.context`)"
                    :icon="ICONS.ACTIVITY_CONTEXT"
                    data-testid="activity-details-drawer-sub-activity-context-accordion"
                  >
                    <ActivityRecommendedCompletionContextsList :recommended-completion-contexts="subActivity.recommendedCompletionContexts" />
                  </AvAccordion>
                </AvAccordionsGroup>
              </div>
            </QuerySuspense>
          </div>
        </AvAccordion>
      </AvAccordionsGroup>
    </div>
  </Drawer>
</template>
