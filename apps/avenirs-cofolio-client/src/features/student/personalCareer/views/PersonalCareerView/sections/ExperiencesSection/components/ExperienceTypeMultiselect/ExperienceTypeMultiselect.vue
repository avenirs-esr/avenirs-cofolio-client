<script lang="ts" setup>
import type { AvSelectOption } from '@avenirs-esr/avenirs-dsav'
import { AvSelect } from '@avenirs-esr/avenirs-dsav'
import { EExperienceType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { useWatchQueryParam } from '@/common/composables'
import { ProBasedExperienceType } from '@/features/student/global/types/experiences.types'

defineProps<{ maxHeight?: string }>()

const { t } = useI18n()

const typesSelected = defineModel<EExperienceType[]>({ default: () => [] })

const typesOptionsSelected = ref<AvSelectOption[]>([])

const typesOptions: AvSelectOption[] = [
  EExperienceType.PROFESSIONAL,
  EExperienceType.PERSONAL,
  EExperienceType.VOLUNTEER
].map(type => ({
  value: type,
  label: t(`student.personalCareer.declaredExperienceType.${type}`)
}))

useWatchQueryParam('type', (newValue) => {
  if (newValue === ProBasedExperienceType.PROFESSIONAL) {
    typesOptionsSelected.value = [typesOptions[0]]
  }
  else if (newValue === ProBasedExperienceType.OTHER) {
    typesOptionsSelected.value = [typesOptions[1], typesOptions[2]]
  }
})

watch(typesOptionsSelected, (newValue) => {
  typesSelected.value = newValue.map(option => option.value as EExperienceType)
}, { immediate: true })
</script>

<template>
  <AvSelect
    v-model="typesOptionsSelected"
    class="experience-type-multiselect"
    :options="typesOptions"
    :label="t('student.personalCareer.views.PersonalCareerView.ExperiencesSection.ExperienceTypeMultiselect.label')"
    :placeholder="t('student.personalCareer.views.PersonalCareerView.ExperiencesSection.ExperienceTypeMultiselect.placeholder')"
    :selected-text="t('student.personalCareer.views.PersonalCareerView.ExperiencesSection.ExperienceTypeMultiselect.selected', { count: typesSelected.length })"
    dense
    width="20rem"
    height="2.5rem"
    :collapse-max-height="maxHeight"
    multiple
    data-testid="experience-type-multiselect"
  />
</template>
