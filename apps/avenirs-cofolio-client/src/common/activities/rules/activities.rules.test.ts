import type { ActivityContentDTO, DeclaredActivityAssociationDTO, FeedbackOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EActivityThematic, EDeclaredActivityStatus, EFeedbackStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { expect } from 'vitest'
import {
  getDeclaredActivityAssociationLockReason,
  hasPendingFeedback,
  isActivityAssociationToTraceDisabled,
  isActivityAssociationToTraceLimited,
  isActivityAssociationToTraceUnlimited,
  isActivityPeriodEditingDisabled,
  isActivitySubscribed,
  isAssessmentEnabled,
  isDeclaredActivitySubmitted,
  isDeclaredActivitySubmittedForAssessment,
  isDeclaredActivityUnsubscribed,
  isDeletableDeclaredActivityAssociation,
  isPerspectiveEditingDisabled,
  isSubActivity,
  shouldDisplayTraceLimit
} from '@/common/activities/rules/activities.rules'
import { DeclaredActivityAssociationLockReason } from '@/common/activities/rules/activities.rules.types'

function buildDeclaredActivityAssociation (status: EDeclaredActivityStatus, associationId = 'association-1'): DeclaredActivityAssociationDTO {
  return {
    associationId,
    declaredActivity: {
      id: `activity-${associationId}`,
      activityId: `activity-${associationId}`,
      title: `Activity ${associationId}`,
      thematic: EActivityThematic.SELF_KNOWLEDGE,
      summary: 'summary',
      description: 'description',
      status
    },
    subAssociations: [],
  }
}

BddTest().given('shouldDisplayTraceLimit', () => {
  BddTest().when('the limits are not loaded yet', () => {
    BddTest().then('it should return false', () => {
      const limits = { isLoaded: false, remaining: Number.POSITIVE_INFINITY }
      expect(shouldDisplayTraceLimit(limits)).toBe(false)
    })
  })

  BddTest().when('trace associations are disabled', () => {
    BddTest().then('it should return false', () => {
      const limits = { isLoaded: true, max: 0, remaining: 0 }
      expect(shouldDisplayTraceLimit(limits)).toBe(false)
    })
  })

  BddTest().when('trace associations are unlimited', () => {
    BddTest().then('it should return true', () => {
      const limits = { isLoaded: true, remaining: Number.POSITIVE_INFINITY }
      expect(shouldDisplayTraceLimit(limits)).toBe(true)
    })
  })

  BddTest().when('trace associations are limited', () => {
    BddTest().then('it should return true', () => {
      const limits = { isLoaded: true, max: 3, remaining: 2 }
      expect(shouldDisplayTraceLimit(limits)).toBe(true)
    })
  })

  BddTest().when('the trace association limit is reached', () => {
    BddTest().then('it should return true', () => {
      const limits = { isLoaded: true, max: 3, remaining: 0 }
      expect(shouldDisplayTraceLimit(limits)).toBe(true)
    })
  })
})

BddTest().given('isDeletableDeclaredActivityAssociation', () => {
  BddTest().when('the declared activity is subscribed', () => {
    BddTest().then('it should return true', () => {
      const association = buildDeclaredActivityAssociation(EDeclaredActivityStatus.SUBSCRIBED)
      expect(isDeletableDeclaredActivityAssociation(association)).toBe(true)
    })
  })

  BddTest().when('the declared activity is in progress', () => {
    BddTest().then('it should return true', () => {
      const association = buildDeclaredActivityAssociation(EDeclaredActivityStatus.IN_PROGRESS)
      expect(isDeletableDeclaredActivityAssociation(association)).toBe(true)
    })
  })

  BddTest().when('the declared activity is submitted', () => {
    BddTest().then('it should return false', () => {
      const association = buildDeclaredActivityAssociation(EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK)
      expect(isDeletableDeclaredActivityAssociation(association)).toBe(false)
    })
  })

  BddTest().when('the declared activity is completed', () => {
    BddTest().then('it should return false', () => {
      const association = buildDeclaredActivityAssociation(EDeclaredActivityStatus.COMPLETED)
      expect(isDeletableDeclaredActivityAssociation(association)).toBe(false)
    })
  })
})

BddTest().given('trace association rules', () => {
  BddTest().when('trace associations are unlimited', () => {
    BddTest().then('it should detect unlimited and not limited or disabled', () => {
      const activityContent = { traceAllowedAssociations: -1 }
      expect(isActivityAssociationToTraceUnlimited(activityContent)).toBe(true)
      expect(isActivityAssociationToTraceLimited(activityContent)).toBe(false)
      expect(isActivityAssociationToTraceDisabled(activityContent)).toBe(false)
    })
  })

  BddTest().when('trace associations are disabled', () => {
    BddTest().then('it should detect disabled and not limited or unlimited', () => {
      const activityContent = { traceAllowedAssociations: 0 }
      expect(isActivityAssociationToTraceDisabled(activityContent)).toBe(true)
      expect(isActivityAssociationToTraceLimited(activityContent)).toBe(false)
      expect(isActivityAssociationToTraceUnlimited(activityContent)).toBe(false)
    })
  })

  BddTest().when('trace associations are limited', () => {
    BddTest().then('it should detect limited and not disabled or unlimited', () => {
      const activityContent = { traceAllowedAssociations: 3 }
      expect(isActivityAssociationToTraceLimited(activityContent)).toBe(true)
      expect(isActivityAssociationToTraceDisabled(activityContent)).toBe(false)
      expect(isActivityAssociationToTraceUnlimited(activityContent)).toBe(false)
    })
  })
})

BddTest().given('isActivitySubscribed', () => {
  BddTest().when('the activity has no declared activity', () => {
    BddTest().then('it should return false', () => {
      const activity = { subscribedDeclaredActivity: undefined, subscribedDeclaredActivityStatus: undefined }
      expect(isActivitySubscribed(activity)).toBe(false)
    })
  })

  BddTest().when('the declared activity is subscribed', () => {
    BddTest().then('it should return true', () => {
      const activity = { subscribedDeclaredActivity: 'declared-activity-1', subscribedDeclaredActivityStatus: EDeclaredActivityStatus.SUBSCRIBED }
      expect(isActivitySubscribed(activity)).toBe(true)
    })
  })

  BddTest().when('the declared activity is in progress', () => {
    BddTest().then('it should return true', () => {
      const activity = { subscribedDeclaredActivity: 'declared-activity-1', subscribedDeclaredActivityStatus: EDeclaredActivityStatus.IN_PROGRESS }
      expect(isActivitySubscribed(activity)).toBe(true)
    })
  })

  BddTest().when('the declared activity is unsubscribed', () => {
    BddTest().then('it should return false', () => {
      const activity = { subscribedDeclaredActivity: 'declared-activity-1', subscribedDeclaredActivityStatus: EDeclaredActivityStatus.UNSUBSCRIBED }
      expect(isActivitySubscribed(activity)).toBe(false)
    })
  })
})

BddTest().given('isPerspectiveEditingDisabled', () => {
  BddTest().when('the declared activity is completed', () => {
    BddTest().then('it should return true', () => {
      expect(isPerspectiveEditingDisabled(EDeclaredActivityStatus.COMPLETED)).toBe(true)
    })
  })

  BddTest().when('the declared activity is unsubscribed', () => {
    BddTest().then('it should return true', () => {
      expect(isPerspectiveEditingDisabled(EDeclaredActivityStatus.UNSUBSCRIBED)).toBe(true)
    })
  })

  BddTest().when('the declared activity is in progress', () => {
    BddTest().then('it should return false', () => {
      expect(isPerspectiveEditingDisabled(EDeclaredActivityStatus.IN_PROGRESS)).toBe(false)
    })
  })

  BddTest().when('the declared activity status is undefined', () => {
    BddTest().then('it should return false', () => {
      expect(isPerspectiveEditingDisabled(undefined)).toBe(false)
    })
  })
})

BddTest().given('isActivityPeriodEditingDisabled', () => {
  BddTest().when('the declared activity is completed', () => {
    BddTest().then('it should return true', () => {
      expect(isActivityPeriodEditingDisabled(EDeclaredActivityStatus.COMPLETED)).toBe(true)
    })
  })

  BddTest().when('the declared activity is unsubscribed', () => {
    BddTest().then('it should return true', () => {
      expect(isActivityPeriodEditingDisabled(EDeclaredActivityStatus.UNSUBSCRIBED)).toBe(true)
    })
  })

  BddTest().when('the declared activity is in progress', () => {
    BddTest().then('it should return false', () => {
      expect(isActivityPeriodEditingDisabled(EDeclaredActivityStatus.IN_PROGRESS)).toBe(false)
    })
  })

  BddTest().when('the declared activity status is undefined', () => {
    BddTest().then('it should return false', () => {
      expect(isActivityPeriodEditingDisabled(undefined)).toBe(false)
    })
  })
})

BddTest().given('isDeclaredActivityUnsubscribed', () => {
  BddTest().when('the declared activity is unsubscribed', () => {
    BddTest().then('it should return true', () => {
      expect(isDeclaredActivityUnsubscribed(EDeclaredActivityStatus.UNSUBSCRIBED)).toBe(true)
    })
  })

  BddTest().when('the declared activity is in progress', () => {
    BddTest().then('it should return false', () => {
      expect(isDeclaredActivityUnsubscribed(EDeclaredActivityStatus.IN_PROGRESS)).toBe(false)
    })
  })

  BddTest().when('the declared activity status is undefined', () => {
    BddTest().then('it should return false', () => {
      expect(isDeclaredActivityUnsubscribed(undefined)).toBe(false)
    })
  })
})

BddTest().given('hasPendingFeedback', () => {
  BddTest().when('a feedback has the new status', () => {
    BddTest().then('it should return true', () => {
      const feedbacks = [{ status: EFeedbackStatus.NEW }] as FeedbackOverviewDTO[]
      expect(hasPendingFeedback(feedbacks)).toBe(true)
    })
  })

  BddTest().when('a feedback has the in process status', () => {
    BddTest().then('it should return true', () => {
      const feedbacks = [{ status: EFeedbackStatus.IN_PROCESS }] as FeedbackOverviewDTO[]
      expect(hasPendingFeedback(feedbacks)).toBe(true)
    })
  })

  BddTest().when('all feedbacks are submitted or seen', () => {
    BddTest().then('it should return false', () => {
      const feedbacks = [{ status: EFeedbackStatus.SUBMITTED }, { status: EFeedbackStatus.SEEN }] as FeedbackOverviewDTO[]
      expect(hasPendingFeedback(feedbacks)).toBe(false)
    })
  })

  BddTest().when('the feedbacks list is empty', () => {
    BddTest().then('it should return false', () => {
      expect(hasPendingFeedback([])).toBe(false)
    })
  })

  BddTest().when('the feedbacks list is undefined', () => {
    BddTest().then('it should return false', () => {
      expect(hasPendingFeedback(undefined)).toBe(false)
    })
  })

  BddTest().given('isDeclaredActivitySubmitted', () => {
    BddTest().when('the declared activity is submitted', () => {
      BddTest().then('it should return true', () => {
        expect(isDeclaredActivitySubmitted(EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK)).toBe(true)
      })
    })

    BddTest().when('the declared activity is in progress', () => {
      BddTest().then('it should return false', () => {
        expect(isDeclaredActivitySubmitted(EDeclaredActivityStatus.IN_PROGRESS)).toBe(false)
      })
    })

    BddTest().when('the declared activity status is undefined', () => {
      BddTest().then('it should return false', () => {
        expect(isDeclaredActivitySubmitted(undefined)).toBe(false)
      })
    })
  })
})

BddTest().given('isDeclaredActivitySubmittedForAssessment', () => {
  BddTest().when('the declared activity is submitted for assessment', () => {
    BddTest().then('it should return true', () => {
      expect(isDeclaredActivitySubmittedForAssessment(EDeclaredActivityStatus.SUBMITTED_FOR_ASSESSMENT)).toBe(true)
    })
  })

  BddTest().when('the declared activity has another status', () => {
    BddTest().then('it should return false', () => {
      expect(isDeclaredActivitySubmittedForAssessment(EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK)).toBe(false)
      expect(isDeclaredActivitySubmittedForAssessment(EDeclaredActivityStatus.IN_PROGRESS)).toBe(false)
    })
  })

  BddTest().when('the declared activity status is undefined', () => {
    BddTest().then('it should return false', () => {
      expect(isDeclaredActivitySubmittedForAssessment(undefined)).toBe(false)
    })
  })
})

BddTest().given('getDeclaredActivityAssociationLockReason', () => {
  const lockReasons: Record<EDeclaredActivityStatus, DeclaredActivityAssociationLockReason | undefined> = {
    [EDeclaredActivityStatus.SUBSCRIBED]: undefined,
    [EDeclaredActivityStatus.IN_PROGRESS]: undefined,
    [EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK]: undefined,
    [EDeclaredActivityStatus.SUBMITTED_FOR_ASSESSMENT]: DeclaredActivityAssociationLockReason.SUBMITTED,
    [EDeclaredActivityStatus.CONSULTED]: undefined,
    [EDeclaredActivityStatus.COMPLETED]: DeclaredActivityAssociationLockReason.COMPLETED,
    [EDeclaredActivityStatus.UNSUBSCRIBED]: DeclaredActivityAssociationLockReason.UNSUBSCRIBED,
  }

  Object.values(EDeclaredActivityStatus).forEach((status) => {
    const lockReason = lockReasons[status]

    BddTest().when(`the declared activity is ${status}`, () => {
      BddTest().then(lockReason ? `it should lock the associations as ${lockReason}` : 'it should not lock the associations', () => {
        expect(getDeclaredActivityAssociationLockReason(status)).toBe(lockReason)
      })
    })
  })

  BddTest().when('the declared activity status is undefined', () => {
    BddTest().then('it should not lock the associations', () => {
      expect(getDeclaredActivityAssociationLockReason(undefined)).toBeUndefined()
    })
  })
})

BddTest().given('isAssessmentEnabled', () => {
  const buildActivity = (assessment?: ActivityContentDTO['assessment']) => ({ assessment }) as ActivityContentDTO

  BddTest().when('the activity has no assessment', () => {
    BddTest().then('it should return false', () => {
      expect(isAssessmentEnabled(buildActivity(undefined))).toBe(false)
      expect(isAssessmentEnabled(buildActivity(null as unknown as ActivityContentDTO['assessment']))).toBe(false)
    })
  })

  BddTest().when('the activity has an assessment object', () => {
    BddTest().then('it should return true', () => {
      expect(isAssessmentEnabled(buildActivity({ comment: true }))).toBe(true)
      expect(isAssessmentEnabled(buildActivity({ grade: 0 }))).toBe(true)
      expect(isAssessmentEnabled(buildActivity({ validation: true }))).toBe(true)
    })
  })
})

BddTest().given('isSubActivity', () => {
  BddTest().when('the activity has no main activity', () => {
    BddTest().then('it should return false', () => {
      expect(isSubActivity({ mainActivityId: undefined })).toBe(false)
      expect(isSubActivity({})).toBe(false)
    })
  })

  BddTest().when('the activity is attached to a main activity', () => {
    BddTest().then('it should return true', () => {
      expect(isSubActivity({ mainActivityId: 'main-activity-id' })).toBe(true)
    })
  })
})
