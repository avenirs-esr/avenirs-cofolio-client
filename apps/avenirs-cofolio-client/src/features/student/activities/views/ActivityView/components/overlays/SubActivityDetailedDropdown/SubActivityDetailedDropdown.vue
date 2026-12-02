<script lang="ts" setup>
import type { AvInteractiveProps } from '@avenirs-esr/avenirs-dsav'
import type { EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { useDeclaredActivityAssociationLock } from '@/common/activities/composables/use-declared-activity-association-lock/use-declared-activity-association-lock'
import ManageAssociableEntityDropdown from '@/features/student/associations/components/overlays/dropdowns/ManageAssociableEntityDropdown/ManageAssociableEntityDropdown.vue'

export interface SubActivityDetailedDropdownProps extends AvInteractiveProps {
  subDeclaredActivityId: string
  status: EDeclaredActivityStatus
}

const {
  subDeclaredActivityId,
  status,
  ...interactiveProps
} = defineProps<SubActivityDetailedDropdownProps>()

const { t } = useI18n()
const actionInteractiveProps = useDeclaredActivityAssociationLock(() => status)
</script>

<template>
  <ManageAssociableEntityDropdown
    v-bind="interactiveProps"
    :entity-name="t('global.ManageEntityDropdown.entityNames.subActivity')"
    :context-type="EAssociationContextType.DECLARED_ACTIVITY"
    :element-id="subDeclaredActivityId"
    :association-interactive-props="actionInteractiveProps"
    :dissociation-interactive-props="actionInteractiveProps"
  />
</template>
