import type { AvBadgeProps } from '@avenirs-esr/avenirs-dsav'
import type { VueWrapper } from '@vue/test-utils'
import type { ActivityTargetsSectionsProps } from '@/features/staff/activities/views/NationalActivityCatalogView/components/ActivityTargetsSections/ActivityTargetsSections.vue'
import { AvBadgeStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { ICONS, IconTitleCardContainerStub } from '@avenirs-esr/shared'
import { createMockedInstitutionDTOs } from '@avenirs-esr/shared/mocks/fixtures/institutions'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { mockedActivityContentEmptyTargets } from '@/__mocks__/fixtures/shared/activities.fixtures'
import { mockGroup } from '@/__mocks__/fixtures/staffs/groups.fixtures'
import { ActivityTargetCompactCardStub } from '@/features/staff/activities/components/cards/ActivityTargetCompactCard/ActivityTargetCompactCard.stub'
import ActivityTargetsSections from '@/features/staff/activities/views/NationalActivityCatalogView/components/ActivityTargetsSections/ActivityTargetsSections.vue'

const NATIONAL_LABEL = 'National'
const SCOPE_TITLE = 'Portée de l\'activité'
const TARGET_GROUPS_TITLE = 'Groupe(s) cible(s)'

const SCOPE_SECTION_ID = 'scope'
const TARGET_GROUPS_SECTION_ID = 'target-groups'

BddTest().given('an ActivityTargetsSections component', () => {
  let wrapper: VueWrapper<InstanceType<typeof ActivityTargetsSections>>

  const stubs = {
    ActivityTargetCompactCard: ActivityTargetCompactCardStub,
    AvBadge: AvBadgeStub,
    IconTitleCardContainer: IconTitleCardContainerStub,
  }

  const mountWith = (props: ActivityTargetsSectionsProps) => {
    wrapper = mount(ActivityTargetsSections, {
      props,
      global: { stubs },
    })
  }

  const getCards = () => wrapper.findAllComponents(IconTitleCardContainerStub)
  const getCardTitles = () => getCards().map(card => card.props('title'))
  const getCard = (sectionId: string) => getCards().find(card => card.attributes('data-section-id') === sectionId)
  const getScopeCard = () => getCard(SCOPE_SECTION_ID)
  const getTargetGroupsCard = () => getCard(TARGET_GROUPS_SECTION_ID)

  const getBadges = (sectionId: string) => getCard(sectionId)?.findAllComponents(AvBadgeStub).map(badge => badge.props()) ?? []
  const getScopeBadges = () => getBadges(SCOPE_SECTION_ID)
  const getTargetGroupsBadges = () => getBadges(TARGET_GROUPS_SECTION_ID)

  const getTargetCards = (sectionId: string) => getCard(sectionId)?.findAllComponents(ActivityTargetCompactCardStub).map(targetCard => targetCard.props()) ?? []
  const getScopeTargetCards = () => getTargetCards(SCOPE_SECTION_ID)
  const getTargetGroupsTargetCards = () => getTargetCards(TARGET_GROUPS_SECTION_ID)

  BddTest().when('the activity is national', () => {
    const props: ActivityTargetsSectionsProps = {
      activity: {
        ...mockedActivityContentEmptyTargets,
        national: true,
      },
    }

    beforeEach(() => {
      mountWith(props)
    })

    BddTest().then('it should render the scope card then the target groups card', () => {
      expect(getCardTitles()).toEqual([SCOPE_TITLE, TARGET_GROUPS_TITLE])
      expect(getScopeCard()?.props()).toMatchObject({
        title: SCOPE_TITLE,
        titleIcon: ICONS.TARGETS,
        backgroundColor: 'var(--other-background-base)',
      })
      expect(getTargetGroupsCard()?.props()).toMatchObject({
        title: TARGET_GROUPS_TITLE,
        titleIcon: ICONS.GROUPS,
        backgroundColor: 'var(--other-background-base)',
      })
    })

    BddTest().then('it should display the national badge in each card', () => {
      const nationalProps: Partial<AvBadgeProps> = {
        label: NATIONAL_LABEL,
        icon: undefined,
      }
      expect(getScopeBadges()).toMatchObject([nationalProps])
      expect(getTargetGroupsBadges()).toMatchObject([nationalProps])
    })
  })

  BddTest().when('the activity is national and still has targets', () => {
    const props: ActivityTargetsSectionsProps = {
      activity: {
        national: true,
        targetInstitutions: {
          resolved: createMockedInstitutionDTOs(2),
          unresolved: [],
        },
        targetGroups: {
          resolved: [mockGroup],
          unresolved: [],
        },
      },
    }

    beforeEach(() => {
      mountWith(props)
    })

    BddTest().then('it should only display the national badge in each card', () => {
      const nationalProps: Partial<AvBadgeProps> = {
        label: NATIONAL_LABEL,
        icon: undefined,
      }
      expect(getScopeBadges()).toMatchObject([nationalProps])
      expect(getTargetGroupsBadges()).toMatchObject([nationalProps])
      expect(getScopeTargetCards()).toEqual([])
      expect(getTargetGroupsTargetCards()).toEqual([])
    })
  })

  BddTest().when('the activity targets institutions and groups', () => {
    const props: ActivityTargetsSectionsProps = {
      activity: {
        national: false,
        targetInstitutions: {
          resolved: createMockedInstitutionDTOs(2),
          unresolved: [],
        },
        targetGroups: {
          resolved: [mockGroup],
          unresolved: [],
        },
      },
    }

    beforeEach(() => {
      mountWith(props)
    })

    BddTest().then('it should display one compact card per resolved institution in the scope card, with its type', () => {
      expect(getScopeBadges()).toEqual([])
      expect(getScopeTargetCards()).toMatchObject(props.activity.targetInstitutions.resolved.map(institution => ({
        title: institution.name,
        type: institution.type,
        paddingRight: 'sm',
      })))
    })

    BddTest().then('it should display one compact card per resolved group in the target groups card, with its type', () => {
      expect(getTargetGroupsBadges()).toEqual([])
      expect(getTargetGroupsTargetCards()).toMatchObject(props.activity.targetGroups.resolved.map(group => ({
        title: group.name,
        type: group.type,
        paddingRight: 'sm',
      })))
    })
  })

  BddTest().when('the activity only targets institutions', () => {
    const props: ActivityTargetsSectionsProps = {
      activity: {
        ...mockedActivityContentEmptyTargets,
        national: false,
        targetInstitutions: {
          resolved: createMockedInstitutionDTOs(2),
          unresolved: [],
        },
      },
    }

    beforeEach(() => {
      mountWith(props)
    })

    BddTest().then('it should only render the scope card', () => {
      expect(getCardTitles()).toEqual([SCOPE_TITLE])
    })
  })

  BddTest().when('the activity only targets groups', () => {
    const props: ActivityTargetsSectionsProps = {
      activity: {
        ...mockedActivityContentEmptyTargets,
        national: false,
        targetGroups: {
          resolved: [mockGroup],
          unresolved: [],
        },
      },
    }

    beforeEach(() => {
      mountWith(props)
    })

    BddTest().then('it should only render the target groups card', () => {
      expect(getCardTitles()).toEqual([TARGET_GROUPS_TITLE])
    })
  })

  BddTest().when('the activity is not national and has no resolved target', () => {
    const props: ActivityTargetsSectionsProps = {
      activity: {
        national: false,
        targetInstitutions: {
          resolved: [],
          unresolved: ['unresolved-institution-id'],
        },
        targetGroups: {
          resolved: [],
          unresolved: ['unresolved-group-id'],
        },
      },
    }

    beforeEach(() => {
      mountWith(props)
    })

    BddTest().then('it should not render any card', () => {
      expect(getCards()).toHaveLength(0)
    })
  })
})
