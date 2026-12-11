<script setup lang="ts">
import type { EGroupType } from '@avenirs-esr/shared/api/avenir-esr'
import { Entity, FilterEntity, PageTitle } from '@avenirs-esr/shared'
import { useI18n } from 'vue-i18n'
import GroupsList from '@/features/staff/admin/components/dataDisplay/GroupsList/GroupsList.vue'
import GroupTypeMultiselect from '@/features/staff/admin/views/AdminInstitutionGroupsView/components/selects/GroupTypeMultiselect/GroupTypeMultiselect.vue'

const { t } = useI18n()

const keyword = ref<string | undefined>(undefined)
const typesSelected = ref<EGroupType[]>([])

function resetFilters () {
  typesSelected.value = []
}
</script>

<template>
  <PageTitle :title="t('staff.admin.views.AdminInstitutionGroupsView.title')" />

  <div class="av-col av-gap-sm">
    <FilterEntity
      v-model:search="keyword"
      :entity="Entity.INSTITUTION_GROUP"
      with-search
      @reset-filters="resetFilters"
    >
      <GroupTypeMultiselect v-model="typesSelected" />
    </FilterEntity>
    <GroupsList
      :keyword="keyword"
      :types="typesSelected"
    />
  </div>
</template>
