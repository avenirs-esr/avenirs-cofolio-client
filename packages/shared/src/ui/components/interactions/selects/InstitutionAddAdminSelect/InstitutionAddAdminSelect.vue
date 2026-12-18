<script lang="ts" setup>
import type { PendingInstitutionAdministratorUser } from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.types'
import type { AvSelectModelValue, AvSelectOption, AvSelectSelectedOption } from '@avenirs-esr/avenirs-dsav'
import { EUserCategory } from '#shared/api/avenir-esr/index'
import { useInfinitePaginatedAffiliations } from '#shared/composables/use-inifinite-paginated-affiliations/use-inifinite-paginated-affiliations'
import { PendingAdminStatus } from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.types'
import { toFullName } from '#shared/utils/user/user'
import { AvSelect } from '@avenirs-esr/avenirs-dsav'
import { useEventListener } from '@vueuse/core'
import { computed, ref, useId, watch } from 'vue'
import { useI18n } from 'vue-i18n'

export interface InstitutionAddAdminSelectProps {
  institutionId: string
  currentAdminsIds: string[]
}

const { institutionId, currentAdminsIds } = defineProps<InstitutionAddAdminSelectProps>()

const selectedAdmins = defineModel<PendingInstitutionAdministratorUser[]>({ default: () => [] })

const { t } = useI18n()
const selectId = useId()

const institutionIdsRef = ref([institutionId])
const categoriesRef = ref([EUserCategory.STAFF])

const {
  affiliations,
  error,
  isFetching,
  loadMoreAffiliations,
} = useInfinitePaginatedAffiliations({ institutionIdsRef, categoriesRef })

const i18nKey = 'global.components.interactions.selects.InstitutionAddAdminSelect'

const options = computed<AvSelectOption[]>(() => affiliations.value.map(user => ({
  value: user.id,
  label: `${toFullName(user.firstName, user.lastName)} - ${user.email}`,
  disabled: currentAdminsIds.includes(user.id),
  disabledTooltip: t(`${i18nKey}.disabledTooltip`)
})))

const selectedAdminsOptions = computed<AvSelectModelValue>({
  get: () => selectedAdmins.value.map(admin => ({
    value: admin.externalUserId,
    label: `${toFullName(admin.firstName, admin.lastName)} - ${admin.email}`,
  })),
  set: (selectedOptions) => {
    let options: AvSelectSelectedOption[]

    if (!selectedOptions) {
      options = []
    }
    else {
      options = Array.isArray(selectedOptions) ? selectedOptions : [selectedOptions]
    }

    const existingAdmins = new Map(selectedAdmins.value.map(admin => [admin.externalUserId, admin]))

    selectedAdmins.value = options.flatMap((option) => {
      const externalUserId = String(option.value)
      const existingAdmin = existingAdmins.get(externalUserId)

      if (existingAdmin) {
        return [existingAdmin]
      }

      const user = affiliations.value.find(user => user.id === externalUserId)

      if (!user) {
        return []
      }

      return [{
        externalUserId,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        status: PendingAdminStatus.ADD,
      }]
    })
  },
})

function getOptionsList () {
  return document
    .getElementById(`${selectId}-collapse`)
    ?.querySelector<HTMLElement>('.select-collapse-options-list')
}

function onOptionsScroll (event: Event) {
  const optionsList = getOptionsList()
  const target = event.target

  if (
    !optionsList
    || target !== optionsList
    || optionsList.scrollTop + optionsList.clientHeight < optionsList.scrollHeight - 24
  ) {
    return
  }

  loadMoreAffiliations()
}

watch(() => institutionId, (newInstitutionId) => {
  institutionIdsRef.value = [newInstitutionId]
})

useEventListener(document, 'scroll', onOptionsScroll, { capture: true, passive: true })
</script>

<template>
  <AvSelect
    :id="selectId"
    v-model="selectedAdminsOptions"
    :options="options"
    :label="t(`${i18nKey}.label`)"
    :placeholder="t(`${i18nKey}.placeholder`)"
    :selected-text="t(`${i18nKey}.placeholder`)"
    :is-loading="isFetching"
    :error-message="error?.message"
    multiple
    width="100%"
    collapse-max-height="20rem"
    data-testid="institution-add-admin-select"
  />
</template>
