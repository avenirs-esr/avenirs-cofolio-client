<script setup lang="ts">
import type { BaseApiException, PendingInstitutionAdministratorUser } from '@avenirs-esr/shared'
import { AvCancelConfirmButtons, MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { InstitutionAdminsContainer, UpdateInProgressBadge, UpdatePageTitle, useApiErrors, useTaskLoading, useToasterStore } from '@avenirs-esr/shared'
import { invalidateGetInstitutionAdministrators, useAddInstitutionAdministrators, useFindInstitutionById } from '@avenirs-esr/shared/api/avenir-esr'
import { useQueryClient } from '@tanstack/vue-query'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants'

export interface PrimaryInstitutionUpdateViewProps {
  id: string
}

const { id } = defineProps<PrimaryInstitutionUpdateViewProps>()

const i18nKey = 'institutions.views.PrimaryInstitutionUpdateView'

const { t } = useI18n()
const router = useRouter()
const { getErrorMessage } = useApiErrors()
const { addErrorMessage, addSuccessMessage } = useToasterStore()
const queryClient = useQueryClient()
const { isLoading: isTaskLoading, withTaskLoading } = useTaskLoading()

const pendingAdmins = ref<PendingInstitutionAdministratorUser[]>([])

const institutionId = computed(() => id)

const { data: institution, isFetching, error } = useFindInstitutionById(institutionId)
const { mutateAsync: addInstitutionAdministrators, isPending } = useAddInstitutionAdministrators({
  mutation: {
    onError: (error: BaseApiException) => addErrorMessage({
      title: t(`${i18nKey}.error`),
      description: getErrorMessage(error),
    }),
    onSuccess: async (admins, { institutionId }) => {
      if (admins.length > 0) {
        await withTaskLoading(() => invalidateGetInstitutionAdministrators(queryClient, institutionId))
      }
      addSuccessMessage(t(`${i18nKey}.success`))
    }
  }
})

const isLoading = computed(() => isFetching.value || isTaskLoading.value || isPending.value)

const trailingLinks = computed(() => [
  {
    text: institution.value?.name ?? '',
    to: { name: ROUTES.PRIMARY_INSTITUTION_DETAILS.name, params: { id: institutionId.value } }
  },
  { text: t('global.components.navigation.UpdatePageTitle.update') }
])

const disabledConfirmProps = computed(() => {
  return {
    confirmDisabled: !!error.value || pendingAdmins.value.length === 0,
    confirmDisabledTooltip: error.value ? t('global.error.generic') : t(`${i18nKey}.confirmDisabled`),
  }
})

function goBack () {
  pendingAdmins.value = []
  router.push({ name: ROUTES.PRIMARY_INSTITUTION_DETAILS.name, params: { id: institutionId.value } })
}

async function onConfirm () {
  const result = await addInstitutionAdministrators({
    institutionId: institutionId.value,
    data: { externalUserIds: pendingAdmins.value.map(admin => admin.externalUserId) }
  })

  if (!result || result.length === 0) {
    return
  }

  goBack()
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

  <div class="av-col av-gap-md">
    <InstitutionAdminsContainer
      :id="institutionId"
      v-model:pending-admins="pendingAdmins"
      edit-mode
    />

    <div class="av-row av-w-full av-justify-end">
      <AvCancelConfirmButtons
        :cancel-label="t('global.buttons.cancel')"
        :confirm-label="t('global.buttons.update')"
        :confirm-icon="MDI_ICONS.PENCIL_OUTLINE"
        :confirm-is-loading="isLoading"
        v-bind="disabledConfirmProps"
        @cancel="goBack"
        @confirm="onConfirm"
      />
    </div>
  </div>
</template>
