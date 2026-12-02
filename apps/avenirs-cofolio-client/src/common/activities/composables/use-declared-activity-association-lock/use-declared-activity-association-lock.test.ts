import type { MaybeRefOrGetter } from 'vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComposable } from 'tests/utils'
import { afterEach, expect } from 'vitest'
import { useDeclaredActivityAssociationLock } from '@/common/activities/composables/use-declared-activity-association-lock/use-declared-activity-association-lock'

const LOCK_TOOLTIPS: Record<EDeclaredActivityStatus, string | undefined> = {
  [EDeclaredActivityStatus.SUBSCRIBED]: undefined,
  [EDeclaredActivityStatus.IN_PROGRESS]: undefined,
  [EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK]: undefined,
  [EDeclaredActivityStatus.SUBMITTED_FOR_ASSESSMENT]: 'Vous ne pouvez plus modifier les associations car vous avez soumis votre activité',
  [EDeclaredActivityStatus.CONSULTED]: undefined,
  [EDeclaredActivityStatus.COMPLETED]: 'Vous ne pouvez plus modifier les associations, car vous avez terminé votre activité',
  [EDeclaredActivityStatus.UNSUBSCRIBED]: 'Vous ne pouvez plus modifier les associations car vous vous êtes désinscrit(e) de l\'activité',
}

BddTest().given('the useDeclaredActivityAssociationLock composable', () => {
  let unmount: () => void

  const mountWith = (status: MaybeRefOrGetter<EDeclaredActivityStatus>) => {
    const mounted = mountComposable(() => useDeclaredActivityAssociationLock(status), {
      useI18n: true,
    })
    unmount = mounted.unmount
    return mounted.result
  }

  afterEach(() => {
    unmount()
  })

  Object.values(EDeclaredActivityStatus).forEach((status) => {
    const lockTooltip = LOCK_TOOLTIPS[status]

    BddTest().when(`the declared activity is ${status}`, () => {
      BddTest().then(lockTooltip ? 'it should lock the associations with the reason' : 'it should let the associations be changed', () => {
        expect(mountWith(status).value).toEqual({
          disabled: !!lockTooltip,
          disabledTooltip: lockTooltip,
        })
      })
    })
  })

  BddTest().when('the status changes', () => {
    BddTest().then('it should follow the new status', () => {
      const status = ref<EDeclaredActivityStatus>(EDeclaredActivityStatus.IN_PROGRESS)
      const lock = mountWith(status)
      expect(lock.value).toEqual({
        disabled: false,
      })

      status.value = EDeclaredActivityStatus.COMPLETED

      expect(lock.value).toEqual({
        disabled: true,
        disabledTooltip: LOCK_TOOLTIPS[EDeclaredActivityStatus.COMPLETED],
      })
    })
  })
})
