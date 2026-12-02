<script setup lang="ts">
import type { DeclaredActivityDetailsDTO, SubActivityOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { QuerySuspense } from '@avenirs-esr/shared'
import { useGetSubActivityDetails } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import ActivityDetails
  from '@/features/student/activities/views/ActivityView/components/ActivityDetails/ActivityDetails.vue'
import SubActivityDetailedDropdown from '@/features/student/activities/views/ActivityView/components/overlays/SubActivityDetailedDropdown/SubActivityDetailedDropdown.vue'
import { TanstackStaleTimeConfig } from '@/plugins/tanstack-query/config'

export interface SubActivityDetailsProps {
  declaredActivityDetails: DeclaredActivityDetailsDTO
  subActivity: SubActivityOverviewDTO
}

const { declaredActivityDetails, subActivity } = defineProps<SubActivityDetailsProps>()

const { t } = useI18n()

const { data: subDeclaredActivityDetails, isLoading, isError, error } = useGetSubActivityDetails(
  () => declaredActivityDetails.id,
  () => subActivity.id,
  { query: { staleTime: TanstackStaleTimeConfig.DETAILS } },
)

const subActivityDetails = computed<DeclaredActivityDetailsDTO | undefined>(() => subDeclaredActivityDetails.value
  ? { ...declaredActivityDetails, activity: subDeclaredActivityDetails.value.activity }
  : undefined,
)

const loadingErrorTitle = computed(() => t('student.activities.views.ActivityView.SubActivityDetails.loadingErrorTitle'))
</script>

<template>
  <div
    class="av-col av-gap-md"
    data-testid="sub-activity-details"
  >
    <div class="av-row av-justify-end">
      <SubActivityDetailedDropdown
        :sub-declared-activity-id="subDeclaredActivityDetails?.id ?? ''"
        :status="declaredActivityDetails.status"
        :is-loading="isLoading && !isError"
        :disabled="isError"
        :disabled-tooltip="isError ? loadingErrorTitle : undefined"
      />
    </div>

    <QuerySuspense
      :error="error"
      :error-title="loadingErrorTitle"
      :is-loading="isLoading && !isError"
    >
      <ActivityDetails
        v-if="subActivityDetails"
        :declared-activity-details="subActivityDetails"
      />
    </QuerySuspense>
  </div>
</template>
