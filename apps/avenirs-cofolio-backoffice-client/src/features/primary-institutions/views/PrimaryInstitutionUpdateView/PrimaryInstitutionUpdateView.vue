<script setup lang="ts">
import { AvCancelConfirmButtons, MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { UpdateInProgressBadge, UpdatePageTitle } from '@avenirs-esr/shared'
import { useFindInstitutionById } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants'

export interface PrimaryInstitutionUpdateViewProps {
  id: string
}

const { id } = defineProps<PrimaryInstitutionUpdateViewProps>()

const { t } = useI18n()
const router = useRouter()

const institutionId = computed(() => id)

const { data: institution, isFetching, error } = useFindInstitutionById(institutionId)

const trailingLinks = computed(() => [
  {
    text: institution.value?.name ?? '',
    to: { name: ROUTES.PRIMARY_INSTITUTION_DETAILS.name, params: { id: institutionId.value } }
  },
  { text: t('global.components.navigation.UpdatePageTitle.update') }
])

function goBack () {
  router.push({ name: ROUTES.PRIMARY_INSTITUTION_DETAILS.name, params: { id: institutionId.value } })
}
</script>

<template>
  <UpdatePageTitle
    :title="institution?.name ?? ''"
    :trailing-links="trailingLinks"
  >
    <template #actions>
      <UpdateInProgressBadge show />
    </template>
  </UpdatePageTitle>
  <div class="av-row av-w-full av-justify-end">
    <AvCancelConfirmButtons
      :cancel-label="t('global.buttons.cancel')"
      :confirm-label="t('global.buttons.update')"
      :confirm-icon="MDI_ICONS.PENCIL_OUTLINE"
      :confirm-is-loading="isFetching"
      :confirm-disabled="!!error"
      :confirm-disabled-tooltip="t('global.error.generic')"
      @cancel="goBack"
    />
  </div>
</template>
