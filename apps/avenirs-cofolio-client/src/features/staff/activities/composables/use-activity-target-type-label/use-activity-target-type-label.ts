import type { ActivityTargetType } from '@/features/staff/activities/types/activity-targets.types'
import { useI18n } from 'vue-i18n'

export function useActivityTargetTypeLabel () {
  const { t } = useI18n()

  function getActivityTargetTypeLabel (type: ActivityTargetType): string {
    return t(`staff.activities.composables.useActivityTargetTypeLabel.types.${type}`)
  }

  return {
    getActivityTargetTypeLabel,
  }
}
