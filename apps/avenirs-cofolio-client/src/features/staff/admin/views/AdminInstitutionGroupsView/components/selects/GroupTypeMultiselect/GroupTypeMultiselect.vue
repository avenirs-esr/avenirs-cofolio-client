<script lang="ts" setup>
import type { AvSelectItem, AvSelectSelectedOption } from '@avenirs-esr/avenirs-dsav'
import { AvSelect } from '@avenirs-esr/avenirs-dsav'
import { EGroupType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { useGroupTypeConfig } from '@/features/staff/admin/composables/use-group-type-config/use-group-type-config'

const { t } = useI18n()

const typesSelected = defineModel<EGroupType[]>({ default: () => [] })
const typesSelectedRef = ref<AvSelectSelectedOption[]>([])

const { getGroupTypeConfig } = useGroupTypeConfig()

const typesOptions = computed<AvSelectItem[]>(() => [
  EGroupType.PROGRAM,
  EGroupType.PROGRAM_OPTION,
  EGroupType.STUDENT_GROUP
].map((type) => {
  const { label, icon } = getGroupTypeConfig(type)
  return {
    value: type,
    label: label.value,
    icon: icon.value
  }
}))

watch(typesSelectedRef, (newVal) => {
  typesSelected.value = newVal.map(option => option.value as EGroupType)
}, { immediate: true })

watch(typesSelected, (newVal) => {
  typesSelectedRef.value = newVal.map(value => ({
    value,
    label: getGroupTypeConfig(value).label.value
  }))
})
</script>

<template>
  <AvSelect
    v-model="typesSelectedRef"
    class="group-type-multiselect"
    :options="typesOptions"
    :label="t('staff.admin.views.AdminInstitutionGroupsView.components.selects.GroupTypeMultiselect.label')"
    :placeholder="t('staff.admin.views.AdminInstitutionGroupsView.components.selects.GroupTypeMultiselect.placeholder')"
    dense
    width="var(--dimension-7xl)"
    height="var(--dimension-xl)"
    multiple
    data-testid="group-type-multiselect"
  />
</template>
