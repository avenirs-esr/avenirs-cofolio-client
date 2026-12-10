<script setup lang="ts">
import type { AvSelectOption } from '@avenirs-esr/avenirs-dsav'
import type { SortValue } from '@avenirs-esr/shared'
import type { EExperienceType } from '@avenirs-esr/shared/api/avenir-esr'
import { AvIconText } from '@avenirs-esr/avenirs-dsav'
import {
  FilterEntity,
  formatSortValue,
  ICONS,
  Pagination,
  parseSortValue,
  QuerySuspense,
  useBaseApiExceptionToast,
  useModal,
  usePagination
} from '@avenirs-esr/shared'
import { ESortField, ESortOrder, useGetDeclaredExperienceView } from '@avenirs-esr/shared/api/avenir-esr'
import { keepPreviousData } from '@tanstack/vue-query'
import { useI18n } from 'vue-i18n'
import DeclaredExperienceCard from '@/features/student/personalCareer/components/cards/DeclaredExperienceCard/DeclaredExperienceCard.vue'
import AddDeclaredExperienceDrawer
  from '@/features/student/personalCareer/components/overlays/AddDeclaredExperienceDrawer/AddDeclaredExperienceDrawer.vue'
import { usePersonalCareerStore } from '@/features/student/personalCareer/stores/personalCareer.store'
import DeclaredExperiencesMoreActionsDropdown
  from '@/features/student/personalCareer/views/PersonalCareerView/sections/ExperiencesSection/components/DeclaredExperiencesMoreActionsDropdown/DeclaredExperiencesMoreActionsDropdown.vue'
import DeleteDeclaredExperiencesModal from '@/features/student/personalCareer/views/PersonalCareerView/sections/ExperiencesSection/components/DeleteDeclaredExperiencesModal/DeleteDeclaredExperiencesModal.vue'
import ExperienceTypeMultiselect from '@/features/student/personalCareer/views/PersonalCareerView/sections/ExperiencesSection/components/ExperienceTypeMultiselect/ExperienceTypeMultiselect.vue'

const { t } = useI18n()
const personalCareerStore = usePersonalCareerStore()

const {
  currentPage,
  pageSizeSelected,
  onUpdateCurrentPage,
  onUpdatePageSize
} = usePagination(
  toRef(personalCareerStore, 'declaredExperiencesCurrentPage'),
  toRef(personalCareerStore, 'declaredExperiencesPageSizeSelected')
)

const { modalOpened, openModal, closeModal } = useModal()

const selectedExperienceTypes = ref<AvSelectOption[]>([])
const experienceTypes = computed<EExperienceType[]>(() =>
  selectedExperienceTypes.value.map(option => option.value as EExperienceType)
)

const selectedSort = ref<{ itemId: SortValue }>({ itemId: formatSortValue(ESortField.DATE, ESortOrder.DESC) })

const params = computed(() => {
  const { sortField, sortOrder } = parseSortValue(selectedSort.value.itemId)

  return {
    page: currentPage.value,
    pageSize: pageSizeSelected.value,
    experienceTypes: experienceTypes.value.length ? experienceTypes.value : undefined,
    sortField,
    sortOrder
  }
})

const { data, error, isFetching } = useGetDeclaredExperienceView(params, { query: { placeholderData: keepPreviousData } })
const declaredExperiences = computed(() => data.value?.data || [])
const pageInfo = computed(() => data.value?.page)

const i18nKey = 'student.personalCareer.views.PersonalCareerView.ExperiencesSection.DeclaredExperiencesTab'

const titleWithCount = computed(() => t(`${i18nKey}.title`).concat(` (${pageInfo.value?.totalElements ?? 0})`))

useBaseApiExceptionToast(error)

function resetFilters () {
  selectedExperienceTypes.value = []
}

function getEntityName (count: number) {
  return t(`${i18nKey}.entityName`, { count })
}
</script>

<template>
  <div class="av-col av-gap-md">
    <div class="av-col av-row--lg av-gap-sm av-justify-between--lg av-align-center--lg">
      <AvIconText
        icon-color="var(--text2)"
        typography-class="n4"
        :icon="ICONS.EXPERIENCES"
        :text="titleWithCount"
      />
      <DeclaredExperiencesMoreActionsDropdown
        @delete="openModal"
        @add="personalCareerStore.displayAddDeclaredExperienceDrawer"
      />
    </div>

    <div class="av-row av-wrap av-gap-sm av-align-center">
      <FilterEntity
        v-model:sort="selectedSort"
        :entity-name="getEntityName"
        with-sort
        @reset-filters="resetFilters"
      >
        <ExperienceTypeMultiselect v-model="selectedExperienceTypes" />
      </FilterEntity>
    </div>

    <QuerySuspense
      :error="error"
      :is-loading="isFetching"
      :is-empty="declaredExperiences.length === 0"
      :empty-state-message="t(`${i18nKey}.emptyState`)"
    >
      <Pagination
        v-if="pageInfo"
        :page-info="pageInfo"
        :page-size-selected="pageSizeSelected"
        :on-update-current-page="onUpdateCurrentPage"
        :on-update-page-size="onUpdatePageSize"
      >
        <div
          class="av-col av-gap-lg"
          data-testid="cards-layout"
        >
          <DeclaredExperienceCard
            v-for="experience in declaredExperiences"
            :key="experience.id"
            :declared-experience="experience"
          />
        </div>
      </Pagination>
    </QuerySuspense>
    <DeleteDeclaredExperiencesModal
      v-if="pageInfo"
      :opened="modalOpened"
      :total-count="pageInfo.totalElements"
      @close="closeModal"
      @confirm="closeModal"
    />
    <AddDeclaredExperienceDrawer />
  </div>
</template>
