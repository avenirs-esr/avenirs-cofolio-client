<script setup lang="ts">
import { AvIconText } from '@avenirs-esr/avenirs-dsav'
import { ICONS, Pagination, QuerySuspense, useBaseApiExceptionToast, useModal, usePagination, useSyncTotalPageCount } from '@avenirs-esr/shared'
import { useGetDeclaredPrograms } from '@avenirs-esr/shared/api/avenir-esr'
import { keepPreviousData } from '@tanstack/vue-query'
import { useI18n } from 'vue-i18n'
import { AddDeclaredProgramDrawer } from '@/features/student/personalCareer'
import DeclaredProgramCard from '@/features/student/personalCareer/components/cards/DeclaredProgramCard/DeclaredProgramCard.vue'
import { usePersonalCareerStore } from '@/features/student/personalCareer/stores/personalCareer.store'
import DeclaredProgramsMoreActionsDropdown
  from '@/features/student/personalCareer/views/PersonalCareerView/sections/ProgramsSection/components/DeclaredProgramsMoreActionsDropdown/DeclaredProgramsMoreActionsDropdown.vue'
import DeleteDeclaredProgramsModal from '@/features/student/personalCareer/views/PersonalCareerView/sections/ProgramsSection/components/DeleteDeclaredProgramsModal/DeleteDeclaredProgramsModal.vue'

const { t } = useI18n()
const personalCareerStore = usePersonalCareerStore()
const { displayAddDeclaredProgramDrawer } = personalCareerStore

const totalPageCountRef = ref<number>(0)

const {
  currentPage,
  pageSizeSelected,
  onUpdateCurrentPage,
  onUpdatePageSize
} = usePagination(
  toRef(personalCareerStore, 'declaredProgramsCurrentPage'),
  toRef(personalCareerStore, 'declaredProgramsPageSizeSelected'),
  totalPageCountRef
)

const params = computed(() => ({
  page: currentPage.value,
  pageSize: pageSizeSelected.value
}))

const { data, error, isFetching } = useGetDeclaredPrograms(params, { query: { placeholderData: keepPreviousData } })
const declaredPrograms = computed(() => data.value?.data ?? [])
const pageInfo = computed(() => data.value?.page)

const { modalOpened, openModal, closeModal } = useModal()

const titleWithCount = computed(() => t('student.personalCareer.views.PersonalCareerView.ProgramsSection.DeclaredProgramsTab.title').concat(` (${pageInfo.value?.totalElements ?? 0})`))

useBaseApiExceptionToast(error)
useSyncTotalPageCount(pageInfo, totalPageCountRef)
</script>

<template>
  <div class="av-col av-gap-md">
    <div class="av-col av-row--lg av-gap-sm av-justify-between--lg av-align-center--lg">
      <AvIconText
        icon-color="var(--text2)"
        typography-class="n4"
        :icon="ICONS.PROGRAMS"
        :text="titleWithCount"
      />
      <DeclaredProgramsMoreActionsDropdown
        @add="displayAddDeclaredProgramDrawer"
        @delete="openModal"
      />
    </div>
    <QuerySuspense
      :error="error"
      :is-empty="declaredPrograms.length === 0"
      :is-loading="isFetching"
      :empty-state-message="t('student.personalCareer.views.PersonalCareerView.ProgramsSection.DeclaredProgramsTab.emptyState')"
    >
      <Pagination
        v-if="pageInfo"
        :page-info="pageInfo"
        :page-size-selected="pageSizeSelected"
        :on-update-current-page="onUpdateCurrentPage"
        :on-update-page-size="onUpdatePageSize"
      >
        <div>
          <div
            class="av-col av-gap-lg"
            data-testid="cards-layout"
          >
            <DeclaredProgramCard
              v-for="program in declaredPrograms"
              :key="program.id"
              :declared-program="program"
            />
          </div>
        </div>
      </Pagination>
    </QuerySuspense>
    <AddDeclaredProgramDrawer />
    <DeleteDeclaredProgramsModal
      v-if="pageInfo"
      :opened="modalOpened"
      :total-count="pageInfo.totalElements"
      @close="closeModal"
      @confirm="closeModal"
    />
  </div>
</template>
