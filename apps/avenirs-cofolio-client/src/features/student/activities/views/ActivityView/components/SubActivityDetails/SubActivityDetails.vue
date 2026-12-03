<script setup lang="ts">
import type { DeclaredActivityDetailsDTO, SubActivityOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { ICONS, QuerySuspense } from '@avenirs-esr/shared'
import {
  EAssociationContextType,
  useGetAssociations,
  useGetSubActivityDetails
} from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import IconTitleCardContainer from '@/common/components/cards/IconTitleCardContainer/IconTitleCardContainer.vue'
import ActivityDetails from '@/features/student/activities/views/ActivityView/components/ActivityDetails/ActivityDetails.vue'
import SubActivityDetailedDropdown from '@/features/student/activities/views/ActivityView/components/overlays/SubActivityDetailedDropdown/SubActivityDetailedDropdown.vue'
import { countElementAssociations, ElementAssociationsCards } from '@/features/student/associations'
import { TanstackStaleTimeConfig } from '@/plugins/tanstack-query/config'

export interface SubActivityDetailsProps {
  declaredActivityDetails: DeclaredActivityDetailsDTO
  subActivity: SubActivityOverviewDTO
}

const { declaredActivityDetails, subActivity } = defineProps<SubActivityDetailsProps>()

const { t } = useI18n()

const { data: subDeclaredActivityDetails, isLoading: detailIsLoading, isError: detailIsError, error: detailError } = useGetSubActivityDetails(
  () => declaredActivityDetails.id,
  () => subActivity.id,
  { query: { staleTime: TanstackStaleTimeConfig.DETAILS } },
)

const subActivityDetails = computed<DeclaredActivityDetailsDTO | undefined>(() => subDeclaredActivityDetails.value
  ? { ...declaredActivityDetails, activity: subDeclaredActivityDetails.value.activity }
  : undefined,
)

const subDeclaredActivityId = computed(() => subDeclaredActivityDetails.value?.id)

const { data: subDeclaredActivityAssociations, isPending: associationIsPending, error: associationError } = useGetAssociations(
  EAssociationContextType.DECLARED_ACTIVITY,
  () => subDeclaredActivityId.value as string,
  undefined,
  { query: { enabled: computed(() => !!subDeclaredActivityId.value) } },
)

const associationsCount = computed(() => countElementAssociations(EAssociationContextType.DECLARED_ACTIVITY, subDeclaredActivityAssociations.value))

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
        :is-loading="detailIsLoading && !detailIsError"
        :disabled="detailIsError"
        :disabled-tooltip="detailIsError ? loadingErrorTitle : undefined"
      />
    </div>

    <QuerySuspense
      :error="detailError"
      :error-title="loadingErrorTitle"
      :is-loading="detailIsLoading && !detailIsError"
    >
      <ActivityDetails
        v-if="subActivityDetails"
        :declared-activity-details="subActivityDetails"
      />
    </QuerySuspense>

    <IconTitleCardContainer
      v-if="subDeclaredActivityId"
      :title="t('student.activities.views.ActivityView.SubActivityDetails.associationsTitle', { count: associationsCount })"
      :title-icon="ICONS.ASSOCIATIONS"
      data-testid="sub-activity-details-associations"
    >
      <ElementAssociationsCards
        :context-type="EAssociationContextType.DECLARED_ACTIVITY"
        :element-id="subDeclaredActivityId"
        :associations="subDeclaredActivityAssociations"
        :error="associationError"
        :is-loading="associationIsPending"
        is-child
      />
    </IconTitleCardContainer>
  </div>
</template>
