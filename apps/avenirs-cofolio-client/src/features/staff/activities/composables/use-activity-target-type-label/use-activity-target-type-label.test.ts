import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EGroupType, EInstitutionType } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComposable } from 'tests/utils'
import { beforeEach, expect } from 'vitest'
import { useActivityTargetTypeLabel } from '@/features/staff/activities/composables/use-activity-target-type-label/use-activity-target-type-label'

const INSTITUTION_LABEL = 'Établissement'
const PROGRAM_LABEL = 'Formation'
const PROGRAM_OPTION_LABEL = 'Option de formation'
const STUDENT_GROUP_LABEL = 'Groupe d\'apprenants'
const GENERIC_GROUP_LABEL = 'Formation ou groupe'

BddTest().given('a useActivityTargetTypeLabel composable', () => {
  let getActivityTargetTypeLabel: ReturnType<typeof useActivityTargetTypeLabel>['getActivityTargetTypeLabel']

  beforeEach(() => {
    const { result } = mountComposable(useActivityTargetTypeLabel, { useI18n: true })
    getActivityTargetTypeLabel = result.getActivityTargetTypeLabel
  })

  BddTest().when('getting the label of an institution type', () => {
    BddTest().then('it should return the institution label', () => {
      expect(getActivityTargetTypeLabel(EInstitutionType.PRIMARY)).toBe(INSTITUTION_LABEL)
      expect(getActivityTargetTypeLabel(EInstitutionType.SECONDARY)).toBe(INSTITUTION_LABEL)
    })
  })

  BddTest().when('getting the label of a group type', () => {
    BddTest().then('it should return the label of each group type', () => {
      expect(getActivityTargetTypeLabel(EGroupType.PROGRAM)).toBe(PROGRAM_LABEL)
      expect(getActivityTargetTypeLabel(EGroupType.PROGRAM_OPTION)).toBe(PROGRAM_OPTION_LABEL)
      expect(getActivityTargetTypeLabel(EGroupType.STUDENT_GROUP)).toBe(STUDENT_GROUP_LABEL)
    })
  })

  BddTest().when('getting the label of a generic type, used for a target out of the staff scope', () => {
    BddTest().then('it should return the generic label', () => {
      expect(getActivityTargetTypeLabel('INSTITUTION')).toBe(INSTITUTION_LABEL)
      expect(getActivityTargetTypeLabel('GROUP')).toBe(GENERIC_GROUP_LABEL)
    })
  })
})
