import type { IdTitle } from '@avenirs-esr/shared'
import type { AssociationsDTO, DeclaredActivityAssociationDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { ElementAssociation } from '@/features/student/associations/types/associations.types'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EAssociationContextType, EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { expect } from 'vitest'
import {
  createMockedDeclaredActivityAssociations,
  createMockedDeclaredActivityAssociationThroughSubActivity,
  createMockedDeclaredExperienceAssociations,
  createMockedDeclaredProgramAssociations,
  createMockedDeclaredSkillAssociations,
  createMockedTraceAssociations,
  mockedEmptyAssociations,
} from '@/__mocks__/fixtures/student/associations.fixtures'
import { EMPTY_ASSOCIATIONS } from '@/features/student/associations/constants/associations.constants'
import {
  countAssociations,
  countElementAssociations,
  flattenAssociations,
  getAssociableContextTypes,
  getContextTypeSlug,
  getElementAssociations,
  isAssociable,
  isAssociationLimited,
  isAssociationLimitReached,
  isDirectAssociation,
} from '@/features/student/associations/utils/associations.utils'

const associations: AssociationsDTO = {
  traceAssociations: createMockedTraceAssociations(2),
  declaredActivityAssociations: createMockedDeclaredActivityAssociations(1),
  skillProgressAssociations: createMockedDeclaredSkillAssociations(3),
  declaredExperienceAssociations: createMockedDeclaredExperienceAssociations(4),
  declaredProgramAssociations: createMockedDeclaredProgramAssociations(2),
}
const declaredActivityAssociationOnly = createMockedDeclaredActivityAssociations(1)[0]!
const associationThroughSubActivity = createMockedDeclaredActivityAssociationThroughSubActivity('sub-only-1')

const declaredActivityAssociationAndSub: DeclaredActivityAssociationDTO = {
  ...declaredActivityAssociationOnly,
  subAssociations: associationThroughSubActivity.subAssociations,
}

const associationsWithOnlyMainActivity: AssociationsDTO = {
  ...EMPTY_ASSOCIATIONS,
  declaredActivityAssociations: [declaredActivityAssociationOnly],
}

const associationsWithOnlySubActivities: AssociationsDTO = {
  ...EMPTY_ASSOCIATIONS,
  declaredActivityAssociations: [associationThroughSubActivity],
}

const associationsWithMainAndSubActivities: AssociationsDTO = {
  ...EMPTY_ASSOCIATIONS,
  declaredActivityAssociations: [declaredActivityAssociationAndSub],
}

BddTest().given('isDirectAssociation', () => {
  BddTest().when('the association has an id', () => {
    BddTest().then('it should return true', () => {
      expect(isDirectAssociation(declaredActivityAssociationOnly)).toBe(true)
    })
  })

  BddTest().when('the declared activity is associated only through its sub-activities', () => {
    BddTest().then('it should return false', () => {
      expect(isDirectAssociation(associationThroughSubActivity)).toBe(false)
    })
  })
})

BddTest().given('flattenAssociations', () => {
  BddTest().when('the associations list is empty', () => {
    BddTest().then('it should return an empty list', () => {
      expect(flattenAssociations([])).toEqual([])
    })
  })

  BddTest().when('only the main activity is associated', () => {
    BddTest().then('it should only return the main activity', () => {
      expect(flattenAssociations([declaredActivityAssociationOnly])).toEqual([{
        associationId: declaredActivityAssociationOnly.associationId,
        association: declaredActivityAssociationOnly,
      }])
    })
  })

  BddTest().when('only sub-activities are associated', () => {
    BddTest().then('it should only return the sub-activities', () => {
      expect(flattenAssociations([associationThroughSubActivity])).toEqual(
        associationThroughSubActivity.subAssociations.map(subAssociation => ({
          associationId: subAssociation.associationId,
          association: associationThroughSubActivity,
          subAssociation,
        }))
      )
    })
  })

  BddTest().when('the main activity and its sub-activities are associated', () => {
    BddTest().then('it should return the main activity followed by its sub-activities', () => {
      expect(flattenAssociations([declaredActivityAssociationAndSub])).toEqual([
        {
          associationId: declaredActivityAssociationAndSub.associationId,
          association: declaredActivityAssociationAndSub,
        },
        ...declaredActivityAssociationAndSub.subAssociations.map(subAssociation => ({
          associationId: subAssociation.associationId,
          association: declaredActivityAssociationAndSub,
          subAssociation,
        })),
      ])
    })
  })
})

BddTest().given('isAssociable', () => {
  BddTest().then('it should allow the pairs supported by the API, both ways', () => {
    expect(isAssociable(EAssociationContextType.DECLARED_ACTIVITY, EAssociationContextType.TRACE)).toBe(true)
    expect(isAssociable(EAssociationContextType.TRACE, EAssociationContextType.DECLARED_ACTIVITY)).toBe(true)
    expect(isAssociable(EAssociationContextType.DECLARED_ACTIVITY, EAssociationContextType.DECLARED_EXPERIENCE)).toBe(true)
    expect(isAssociable(EAssociationContextType.DECLARED_EXPERIENCE, EAssociationContextType.DECLARED_SKILL)).toBe(true)
    expect(isAssociable(EAssociationContextType.DECLARED_PROGRAM, EAssociationContextType.TRACE)).toBe(true)
    expect(isAssociable(EAssociationContextType.TRACE, EAssociationContextType.DECLARED_PROGRAM)).toBe(true)
    expect(isAssociable(EAssociationContextType.DECLARED_PROGRAM, EAssociationContextType.DECLARED_EXPERIENCE)).toBe(true)
    expect(isAssociable(EAssociationContextType.DECLARED_PROGRAM, EAssociationContextType.DECLARED_SKILL)).toBe(true)
    expect(isAssociable(EAssociationContextType.DECLARED_SKILL, EAssociationContextType.DECLARED_PROGRAM)).toBe(true)
    expect(isAssociable(EAssociationContextType.TRACE, EAssociationContextType.DECLARED_PROGRAM)).toBe(true)
    expect(isAssociable(EAssociationContextType.DECLARED_PROGRAM, EAssociationContextType.TRACE)).toBe(true)
    expect(isAssociable(EAssociationContextType.DECLARED_PROGRAM, EAssociationContextType.DECLARED_ACTIVITY)).toBe(true)
  })

  BddTest().then('it should reject the pairs not supported by the API', () => {
    expect(isAssociable(EAssociationContextType.TRACE, EAssociationContextType.TRACE)).toBe(false)
  })
})

BddTest().given('getAssociableContextTypes', () => {
  BddTest().then('it should return the associable context types in the enum order', () => {
    const expectedAssociableContextTypes: Record<EAssociationContextType, EAssociationContextType[]> = {
      [EAssociationContextType.TRACE]: [
        EAssociationContextType.DECLARED_ACTIVITY,
        EAssociationContextType.DECLARED_SKILL,
        EAssociationContextType.DECLARED_EXPERIENCE,
        EAssociationContextType.DECLARED_PROGRAM,
      ],
      [EAssociationContextType.DECLARED_ACTIVITY]: [
        EAssociationContextType.TRACE,
        EAssociationContextType.DECLARED_SKILL,
        EAssociationContextType.DECLARED_EXPERIENCE,
        EAssociationContextType.DECLARED_PROGRAM,
      ],
      [EAssociationContextType.DECLARED_SKILL]: [
        EAssociationContextType.TRACE,
        EAssociationContextType.DECLARED_ACTIVITY,
        EAssociationContextType.DECLARED_EXPERIENCE,
        EAssociationContextType.DECLARED_PROGRAM,
      ],
      [EAssociationContextType.DECLARED_EXPERIENCE]: [
        EAssociationContextType.TRACE,
        EAssociationContextType.DECLARED_ACTIVITY,
        EAssociationContextType.DECLARED_SKILL,
        EAssociationContextType.DECLARED_PROGRAM,
      ],
      [EAssociationContextType.DECLARED_PROGRAM]: [
        EAssociationContextType.TRACE,
        EAssociationContextType.DECLARED_ACTIVITY,
        EAssociationContextType.DECLARED_SKILL,
        EAssociationContextType.DECLARED_EXPERIENCE,
      ],
    }

    Object.entries(expectedAssociableContextTypes).forEach(([contextType, expected]) => {
      expect(getAssociableContextTypes(contextType as EAssociationContextType), contextType).toEqual(expected)
    })
  })
})

BddTest().given('getElementAssociations', () => {
  const toElementAssociation = (associationId: string, { id, title }: IdTitle, contextType: EAssociationContextType): ElementAssociation => ({ associationId, id, title, contextType })

  BddTest().then('it should return the associations to the elements of the given context type', () => {
    const expectedElementAssociations: Record<EAssociationContextType, ElementAssociation[]> = {
      [EAssociationContextType.TRACE]: associations.traceAssociations.map(({ associationId, trace }) =>
        toElementAssociation(associationId, trace, EAssociationContextType.TRACE),
      ),
      [EAssociationContextType.DECLARED_ACTIVITY]: associations.declaredActivityAssociations.map(({ associationId, declaredActivity }) =>
        toElementAssociation(associationId!, declaredActivity, EAssociationContextType.DECLARED_ACTIVITY),
      ),
      [EAssociationContextType.DECLARED_SKILL]: associations.skillProgressAssociations.map(({ associationId, skillProgress }) =>
        toElementAssociation(associationId, skillProgress, EAssociationContextType.DECLARED_SKILL),
      ),
      [EAssociationContextType.DECLARED_EXPERIENCE]: associations.declaredExperienceAssociations.map(
        ({ associationId, declaredExperience }) => toElementAssociation(associationId, declaredExperience, EAssociationContextType.DECLARED_EXPERIENCE),
      ),
      [EAssociationContextType.DECLARED_PROGRAM]: associations.declaredProgramAssociations.map(({ associationId, declaredProgram }) =>
        toElementAssociation(associationId, declaredProgram, EAssociationContextType.DECLARED_PROGRAM),
      ),
    }

    Object.entries(expectedElementAssociations).forEach(([contextType, expected]) => {
      expect(getElementAssociations(associations, contextType as EAssociationContextType), contextType).toEqual(expected)
    })
  })

  BddTest().then('it should return an empty list when the associations are not loaded', () => {
    expect(getElementAssociations(undefined, EAssociationContextType.DECLARED_SKILL)).toEqual([])
  })
})

BddTest().when('the associated context type is undefined', () => {
  BddTest().then('it should return an empty array', () => {
    expect(
      getElementAssociations(mockedEmptyAssociations, undefined)
    ).toEqual([])
  })
})

BddTest().when('the associated context type has no configuration', () => {
  BddTest().then('it should return an empty array', () => {
    expect(
      getElementAssociations(
        mockedEmptyAssociations,
        'UNKNOWN_CONTEXT' as EAssociationContextType
      )
    ).toEqual([])
  })
})

BddTest().given('countAssociations', () => {
  BddTest().when('the associations are not loaded', () => {
    BddTest().then('it should return 0', () => {
      expect(countAssociations(undefined)).toBe(0)
      expect(countAssociations(mockedEmptyAssociations)).toBe(0)
    })
  })

  BddTest().when('counting all associations without including sub-associations', () => {
    BddTest().then('it should count every direct association by default', () => {
      expect(countAssociations(associations)).toBe(12)
    })
  })

  BddTest().when('counting associations of specific context types without including sub-associations', () => {
    BddTest().then('it should only count the direct associations of the given context types', () => {
      expect(countAssociations(associations, [EAssociationContextType.TRACE, EAssociationContextType.DECLARED_SKILL])).toBe(5)
    })
  })

  BddTest().when('counting associations without including sub-associations when only the main activity is associated', () => {
    BddTest().then('it should count the main activity', () => {
      expect(countAssociations(associationsWithOnlyMainActivity, [EAssociationContextType.DECLARED_ACTIVITY])).toBe(1)
    })
  })

  BddTest().when('counting associations including sub-associations when only the main activity is associated', () => {
    BddTest().then('it should count the main activity', () => {
      expect(countAssociations(associationsWithOnlyMainActivity, [EAssociationContextType.DECLARED_ACTIVITY], true)).toBe(1)
    })
  })

  BddTest().when('counting associations without including sub-associations when only sub-activities are associated', () => {
    BddTest().then('it should not count the sub-activities', () => {
      expect(countAssociations(associationsWithOnlySubActivities, [EAssociationContextType.DECLARED_ACTIVITY])).toBe(0)
    })
  })

  BddTest().when('counting associations including sub-associations when only sub-activities are associated', () => {
    BddTest().then('it should count the sub-activities', () => {
      expect(countAssociations(associationsWithOnlySubActivities, [EAssociationContextType.DECLARED_ACTIVITY], true)).toBe(1)
    })
  })

  BddTest().when('counting associations without including sub-associations when the main activity and its sub-activities are associated', () => {
    BddTest().then('it should only count the main activity', () => {
      expect(countAssociations(associationsWithMainAndSubActivities, [EAssociationContextType.DECLARED_ACTIVITY])).toBe(1)
    })
  })

  BddTest().when('counting associations including sub-associations when the main activity and its sub-activities are associated', () => {
    BddTest().then('it should count the main activity and its sub-activities', () => {
      expect(countAssociations(associationsWithMainAndSubActivities, [EAssociationContextType.DECLARED_ACTIVITY], true)).toBe(2)
    })
  })
})

BddTest().given('countElementAssociations', () => {
  BddTest().then('it should only count the associations to the context types associable with the element', () => {
    const expectedCounts: Record<EAssociationContextType, number> = {
      [EAssociationContextType.TRACE]: 10,
      [EAssociationContextType.DECLARED_ACTIVITY]: 11,
      [EAssociationContextType.DECLARED_SKILL]: 9,
      [EAssociationContextType.DECLARED_EXPERIENCE]: 8,
      [EAssociationContextType.DECLARED_PROGRAM]: 10,
    }

    Object.entries(expectedCounts).forEach(([contextType, expectedCount]) => {
      expect(countElementAssociations(contextType as EAssociationContextType, associations), contextType).toBe(expectedCount)
    })
  })
})

BddTest().given('isAssociationLimited', () => {
  BddTest().then('it should consider positive or zero limits as limited', () => {
    expect(isAssociationLimited(0)).toBe(true)
    expect(isAssociationLimited(3)).toBe(true)
  })

  BddTest().then('it should consider missing or negative limits as unlimited', () => {
    expect(isAssociationLimited(undefined)).toBe(false)
    expect(isAssociationLimited(-1)).toBe(false)
  })
})

BddTest().given('isAssociationLimitReached', () => {
  const limits = { [EAssociationContextType.TRACE]: 2 }

  BddTest().then('it should be reached when the count is equal or greater than the limit', () => {
    expect(isAssociationLimitReached(limits, EAssociationContextType.TRACE, 2)).toBe(true)
    expect(isAssociationLimitReached(limits, EAssociationContextType.TRACE, 3)).toBe(true)
  })

  BddTest().then('it should not be reached below the limit or without limit', () => {
    expect(isAssociationLimitReached(limits, EAssociationContextType.TRACE, 1)).toBe(false)
    expect(isAssociationLimitReached(limits, EAssociationContextType.DECLARED_SKILL, 10)).toBe(false)
    expect(isAssociationLimitReached(undefined, EAssociationContextType.TRACE, 10)).toBe(false)
  })
})

BddTest().given('getContextTypeSlug', () => {
  BddTest().then('it should return the kebab case slug of the context type', () => {
    expect(getContextTypeSlug(EAssociationContextType.TRACE)).toBe('trace')
    expect(getContextTypeSlug(EAssociationContextType.DECLARED_SKILL)).toBe('declared-skill')
    expect(getContextTypeSlug(EAssociationContextType.DECLARED_PROGRAM)).toBe('declared-program')
  })

  BddTest().then('it should return the plural kebab case slug of the context type', () => {
    expect(getContextTypeSlug(EAssociationContextType.TRACE, true)).toBe('traces')
    expect(getContextTypeSlug(EAssociationContextType.DECLARED_ACTIVITY, true)).toBe('declared-activities')
    expect(getContextTypeSlug(EAssociationContextType.DECLARED_EXPERIENCE, true)).toBe('declared-experiences')
    expect(getContextTypeSlug(EAssociationContextType.DECLARED_PROGRAM, true)).toBe('declared-programs')
  })
})

BddTest().given('a declared activity associated only through one of its sub-activities', () => {
  const associatedDeclaredActivity = createMockedDeclaredActivityAssociations(1)[0]!
  const associations: AssociationsDTO = {
    ...EMPTY_ASSOCIATIONS,
    declaredActivityAssociations: [
      associatedDeclaredActivity,
      {
        declaredActivity: { ...associatedDeclaredActivity.declaredActivity, id: 'other-declared-activity', title: 'Autre activité' },
        subAssociations: [{
          associationId: 'sub-activity-association',
          subDeclaredActivity: {
            id: 'sub-declared-activity',
            activityId: 'sub-activity',
            title: 'Sous-activité',
            status: EDeclaredActivityStatus.IN_PROGRESS,
          },
        }],
      },
    ],
  }

  BddTest().when('counting the associations', () => {
    BddTest().then('it should only count the declared activity associated itself', () => {
      expect(countAssociations(associations, [EAssociationContextType.DECLARED_ACTIVITY])).toBe(1)
    })
  })

  BddTest().when('listing the associations', () => {
    BddTest().then('it should only list the declared activity associated itself', () => {
      expect(getElementAssociations(associations, EAssociationContextType.DECLARED_ACTIVITY)).toEqual([{
        associationId: associatedDeclaredActivity.associationId,
        id: associatedDeclaredActivity.declaredActivity.id,
        title: associatedDeclaredActivity.declaredActivity.title,
        contextType: EAssociationContextType.DECLARED_ACTIVITY,
      }])
    })
  })
})
