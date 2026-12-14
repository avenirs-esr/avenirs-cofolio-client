<script lang="ts" setup>
import type { AvTagPickerOption } from '@avenirs-esr/avenirs-dsav'
import type { GetActivitiesViewParams } from '@avenirs-esr/shared/api/avenir-esr'
import { AvIconText, AvTagPicker, MDI_ICONS, PageSizes, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { Loader, Pagination, QuerySuspense, usePagination, useSyncTotalPageCount } from '@avenirs-esr/shared'
import { EActivityThematic, useGetActivitiesView } from '@avenirs-esr/shared/api/avenir-esr'
import { keepPreviousData } from '@tanstack/vue-query'
import { useI18n } from 'vue-i18n'
import ActivityErrorMessage from '@/features/student/activities/components/errors/ActivityErrorMessage/ActivityErrorMessage.vue'
import { useActivitiesStore } from '@/features/student/activities/stores/activities.store'
import ActivityCard from '@/features/student/activities/views/ActivitiesView/components/ActivityCard/ActivityCard.vue'

const { t } = useI18n()
const activitiesStore = useActivitiesStore()
const { isMobile } = useAvBreakpoints()

const totalPageCountRef = ref<number>(0)
const selectedThematic = ref<EActivityThematic | undefined>(EActivityThematic.SELF_KNOWLEDGE)

const filters = computed(() => ({
  thematic: selectedThematic.value
}))

const {
  currentPage,
  onUpdateCurrentPage,
  onUpdatePageSize
} = usePagination(toRef(activitiesStore, 'currentPage'), toRef(PageSizes.TWELVE), totalPageCountRef, filters)

function onSelectThematic (thematic: AvTagPickerOption) {
  if (selectedThematic.value !== thematic.value) {
    currentPage.value = 0
  }
  selectedThematic.value = thematic.value === 'all' ? undefined : thematic.value as EActivityThematic
}

const params = computed<GetActivitiesViewParams>(() => ({
  thematic: selectedThematic.value as GetActivitiesViewParams['thematic'],
  page: currentPage.value,
  pageSize: PageSizes.TWELVE
}))

const { data, error, isLoading, isFetching } = useGetActivitiesView(params, { query: { placeholderData: keepPreviousData } })
const activities = computed(() => data.value?.data ?? [])
const pageInfo = computed(() => data.value?.page)

const filterOptions: AvTagPickerOption[] = [
  ...Object.values(EActivityThematic).map(thematic => ({
    label: t(`global.activities.badges.thematics.${thematic}`),
    value: thematic
  })),
  {
    label: t('student.activities.views.ActivitiesView.AllActivitiesSection.buttons.all'),
    value: 'all'
  }
]

useSyncTotalPageCount(pageInfo, totalPageCountRef)
</script>

<template>
  <div data-testid="all-activities-section">
    <div class="av-col av-gap-xl">
      <AvIconText
        :icon="MDI_ICONS.STOREFRONT_OUTLINE"
        icon-color="var(--icon)"
        :text="t('student.activities.views.ActivitiesView.AllActivitiesSection.title', { count: pageInfo?.totalElements ?? 0 })"
        text-color="var(--text1)"
        typography-class="n5"
        data-testid="all-activities-section-title"
      />
      <div
        class="av-row av-gap-sm av-wrap"
      >
        <AvTagPicker
          class="av-w-full av-wrap"
          :options="filterOptions"
          :flex-fill="!isMobile"
          :handle-select-change="onSelectThematic"
        />
      </div>
      <QuerySuspense
        :error="error"
        :is-loading="isLoading"
        :is-empty="activities.length === 0"
      >
        <template #error>
          <ActivityErrorMessage :error="error" />
        </template>
        <Pagination
          v-if="pageInfo"
          :page-info="pageInfo"
          :page-size-selected="PageSizes.TWELVE"
          :on-update-current-page="onUpdateCurrentPage"
          :on-update-page-size="onUpdatePageSize"
          without-page-size-picker
        >
          <div
            v-if="activities.length > 0"
            class="av-grid-auto-fill av-justify-center av-gap-sm"
            data-testid="cards-layout"
          >
            <ActivityCard
              v-for="activity in activities"
              :key="activity.id"
              :activity="activity"
            />
          </div>
          <div
            v-else
            class="av-pb-5xl"
            data-testid="empty-cards"
          >
            <span class="b2-regular">
              {{ t('student.activities.views.ActivitiesView.AllActivitiesSection.noActivitiesFound') }}
            </span>
          </div>
        </Pagination>
      </QuerySuspense>
    </div>
    <div
      v-if="isFetching"
      class="av-floating-right"
    >
      <Loader
        :is-loading="isFetching"
        size="4xl"
      />
    </div>
  </div>
</template>
