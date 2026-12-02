import type { AvInteractiveProps } from '@avenirs-esr/avenirs-dsav'
import type { EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import type { ComputedRef, MaybeRefOrGetter } from 'vue'
import { toValue } from 'vue'
import { useI18n } from 'vue-i18n'
import { getDeclaredActivityAssociationLockReason } from '@/common/activities/rules/activities.rules'

/**
 * Whether the associations of a declared activity, and of its sub-activities, can still be
 * changed, with the tooltip saying why not.
 *
 * @param status The status of the declared activity, the main one for a sub-activity.
 */
export function useDeclaredActivityAssociationLock (status: MaybeRefOrGetter<EDeclaredActivityStatus | undefined>): ComputedRef<AvInteractiveProps> {
  const { t } = useI18n()

  return computed(() => {
    const lockReason = getDeclaredActivityAssociationLockReason(toValue(status))

    return {
      disabled: !!lockReason,
      disabledTooltip: lockReason && t(`student.activities.composables.useDeclaredActivityAssociationLock.${lockReason}`)
    }
  })
}
