<script setup lang="ts">
import { AvButton, MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { DetailPageTitle, InstitutionAdminsContainer } from '@avenirs-esr/shared'
import { useFindInstitutionById } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants'

export interface PrimaryInstitutionDetailsViewProps {
  id: string
}

const { id } = defineProps<PrimaryInstitutionDetailsViewProps>()
const { t } = useI18n()

const router = useRouter()

const institutionId = computed(() => id)

const { data: institution, isLoading, error } = useFindInstitutionById(institutionId)

const trailingLinks = computed(() => [{ text: institution.value?.name ?? '' }])

function onUpdateSelected () {
  router.push({ name: ROUTES.PRIMARY_INSTITUTION_UPDATE.name, params: { id: institutionId.value } })
}
</script>

<template>
  <DetailPageTitle
    :title="institution?.name ?? ''"
    :trailing-links="trailingLinks"
  >
    <template #actions>
      <AvButton
        :label="t('global.buttons.update')"
        :icon="MDI_ICONS.PENCIL_OUTLINE"
        :disabled="!!error"
        :is-loading="isLoading"
        :disabled-tooltip="t('global.error.generic')"
        @click="onUpdateSelected"
      />
    </template>
  </DetailPageTitle>

  <InstitutionAdminsContainer :id="institutionId" />
</template>
