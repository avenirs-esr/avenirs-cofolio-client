<script setup lang="ts">
import { Pagination, QuerySuspense, useBaseApiExceptionToast, usePagination, useSyncTotalPageCount } from '@avenirs-esr/shared'
import { useGetSkillProgresses } from '@avenirs-esr/shared/api/avenir-esr'
import { useDeclaredSkillsStore } from '@/features/student/declaredSkills'
import StudentDetailedDeclaredSkillCard from '@/features/student/skills/views/StudentProjectSkillsView/components/SkillsViewOtherTab/components/StudentDetailedDeclaredSkillCard/StudentDetailedDeclaredSkillCard.vue'

const declaredSkillsStore = useDeclaredSkillsStore()

const totalPageCountRef = ref<number>(0)

const {
  currentPage,
  pageSizeSelected,
  onUpdateCurrentPage,
  onUpdatePageSize
} = usePagination(toRef(declaredSkillsStore, 'currentPage'), toRef(declaredSkillsStore, 'pageSizeSelected'), totalPageCountRef)

const params = computed(() => ({
  page: currentPage.value,
  pageSize: pageSizeSelected.value
}))

const { data, error, isPending } = useGetSkillProgresses(params)
const skills = computed(() => data.value?.data ?? [])
const pageInfo = computed(() => data.value?.page)

useBaseApiExceptionToast(error)
useSyncTotalPageCount(pageInfo, totalPageCountRef)
</script>

<template>
  <div class="skills-view-other-tab av-col av-gap-xl">
    <QuerySuspense
      :error="error"
      :is-loading="isPending"
      :is-empty="skills.length === 0"
    >
      <Pagination
        v-if="pageInfo"
        :page-info="pageInfo"
        :page-size-selected="pageSizeSelected"
        :on-update-current-page="onUpdateCurrentPage"
        :on-update-page-size="onUpdatePageSize"
      >
        <div
          class="av-col av-gap-md av-py-lg"
          data-testid="skills-container"
        >
          <StudentDetailedDeclaredSkillCard
            v-for="skill in skills"
            :key="skill.id"
            :declared-skill="skill"
          />
        </div>
      </Pagination>
    </QuerySuspense>
  </div>
</template>
