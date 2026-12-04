import type { AssociationCompactCardProps } from '@/features/student/associations/components/cards/AssociationCompactCard/AssociationCompactCard.vue'
import { ICONS_DATA_URL } from '@avenirs-esr/avenirs-dsav'
import { AvBadgeStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { BG_COLORS, FloatingIconCardStub, ICON_COLORS, ICONS, TEXT_COLORS } from '@avenirs-esr/shared'
import { EActivityThematic, EAssociationContextType, EExperienceType, ESkillReferentialType } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect } from 'vitest'
import { ActivityThematicBadgeStub } from '@/common/activities/badges/ActivityThematicBadge/ActivityThematicBadge.stub'
import { ASSOCIATION_TYPE_ICONS } from '@/common/associations/constants/association-type.constants'
import AssociationCompactCard from '@/features/student/associations/components/cards/AssociationCompactCard/AssociationCompactCard.vue'

const stubs = {
  FloatingIconCard: FloatingIconCardStub,
  ActivityThematicBadge: ActivityThematicBadgeStub,
  AvBadge: AvBadgeStub
}

function mountCard (props: AssociationCompactCardProps) {
  return mountComponent(AssociationCompactCard, { props, global: { stubs } })
}

BddTest().given('an association compact card', () => {
  let wrapper: ReturnType<typeof mountCard>

  const findFloatingIconCard = () => wrapper.findComponent(FloatingIconCardStub)
  const getCompactCardInfo = () => wrapper.find('[data-testid="association-compact-card-info"]')

  const expectNoBadge = () => {
    expect(wrapper.findComponent(ActivityThematicBadgeStub).exists()).toBe(false)
    expect(wrapper.findComponent(AvBadgeStub).exists()).toBe(false)
  }

  const scenarios = [
    { contextType: EAssociationContextType.TRACE, association: { id: 'trace-1', title: 'Ma super trace' } },
    { contextType: EAssociationContextType.DECLARED_ACTIVITY, association: { id: 'activity-1', title: 'Ma super activité' } },
    { contextType: EAssociationContextType.DECLARED_SKILL, association: { id: 'skill-1', title: 'Ma super compétence' } },
    { contextType: EAssociationContextType.DECLARED_EXPERIENCE, association: { id: 'experience-1', title: 'Ma super expérience' } },
    { contextType: EAssociationContextType.DECLARED_PROGRAM, association: { id: 'activity-2', title: 'Ma super activité 2' } }
  ]

  scenarios.forEach(({ contextType, association }) => {
    BddTest().when(`it is mounted with a ${contextType} contextType`, () => {
      beforeEach(() => {
        wrapper = mountCard({
          association: { ...association, contextType }
        })
      })

      BddTest().then('it should render the floating icon card with correct props', () => {
        expect(findFloatingIconCard().exists()).toBe(true)
        expect(findFloatingIconCard().props('title')).toBe(association.title)
        expect(findFloatingIconCard().props('titleColor')).toBe(TEXT_COLORS[contextType])
        expect(findFloatingIconCard().props('borderColor')).toBe('var(--other-border-skill-card)')
        expect(findFloatingIconCard().props('color')).toBe(BG_COLORS[contextType])
        expect(findFloatingIconCard().props('iconOptions')).toMatchObject({
          name: ASSOCIATION_TYPE_ICONS[contextType],
          color: ICON_COLORS[contextType],
          bottom: '-2.5rem',
          borderColor: 'var(--stroke)'
        })
      })
    })
  })

  BddTest().when('it is mounted with a trace', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'trace-1',
          title: 'Ma super trace',
          contextType: EAssociationContextType.TRACE
        }
      })
    })

    BddTest().then('it should render the floating icon card', () => {
      expect(findFloatingIconCard().exists()).toBe(true)
    })

    BddTest().then('it should not render any badge', () => {
      expectNoBadge()
    })
  })

  BddTest().when('it is mounted with a trace having a description', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'trace-2',
          title: 'Ma super trace',
          description: 'cv.pdf',
          contextType: EAssociationContextType.TRACE
        }
      })
    })

    BddTest().then('it should render the description as complementary info', () => {
      expect(getCompactCardInfo().text()).toBe('cv.pdf')
    })

    BddTest().then('it should not render any badge', () => {
      expectNoBadge()
    })
  })

  BddTest().when('it is mounted with a categorized declared activity', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'activity-1',
          title: 'Définir ses valeurs',
          category: EActivityThematic.SELF_KNOWLEDGE,
          description: 'Connaissance de soi',
          contextType: EAssociationContextType.DECLARED_ACTIVITY
        }
      })
    })

    BddTest().then('it should render a small thematic badge with the category', () => {
      const badge = wrapper.findComponent(ActivityThematicBadgeStub)

      expect(badge.exists()).toBe(true)
      expect(badge.props('thematic')).toBe(EActivityThematic.SELF_KNOWLEDGE)
      expect(badge.props('small')).toBe(true)
    })

    BddTest().then('it should not render the skill type badge', () => {
      expect(wrapper.findComponent(AvBadgeStub).exists()).toBe(false)
    })
  })

  BddTest().when('it is mounted with a declared activity without category description', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'activity-1',
          title: 'Définir ses valeurs',
          category: EActivityThematic.SELF_KNOWLEDGE,
          contextType: EAssociationContextType.DECLARED_ACTIVITY
        }
      })
    })

    BddTest().then('it should not render any badge', () => {
      expectNoBadge()
    })
  })

  BddTest().when('it is mounted with a categorized declared skill', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'skill-1',
          title: 'Gestion de projet agile',
          category: ESkillReferentialType.ROME4,
          description: 'Rome 4.0',
          contextType: EAssociationContextType.DECLARED_SKILL
        }
      })
    })

    BddTest().then('it should render the type badge with the category description', () => {
      const badge = wrapper.findComponent(AvBadgeStub)

      expect(badge.exists()).toBe(true)
      expect(badge.props()).toMatchObject({
        label: 'Rome 4.0',
        color: 'var(--text1)',
        borderColor: 'var(--other-border-skill-card)',
        backgroundColor: 'var(--surface-background)',
        icon: ICONS_DATA_URL.MDI_BOOKMARK_CHECK,
        small: true,
        ellipsis: true
      })
    })

    BddTest().then('it should not render the thematic badge', () => {
      expect(wrapper.findComponent(ActivityThematicBadgeStub).exists()).toBe(false)
    })
  })

  BddTest().when('it is mounted with a declared skill without category', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'skill-1',
          title: 'Gestion de projet agile',
          contextType: EAssociationContextType.DECLARED_SKILL
        }
      })
    })

    BddTest().then('it should not render any badge', () => {
      expectNoBadge()
    })
  })

  BddTest().when('it is mounted with a categorized declared experience', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'experience-1',
          title: 'Développeur Web Full Stack',
          category: EExperienceType.PROFESSIONAL,
          description: 'Professionnelle',
          contextType: EAssociationContextType.DECLARED_EXPERIENCE
        }
      })
    })

    BddTest().then('it should not render any badge', () => {
      expectNoBadge()
    })
  })

  BddTest().when('it is mounted with a child of a declared activity', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'sub-activity-1',
          title: 'Lister ses valeurs',
          description: 'Définir ses valeurs',
          contextType: EAssociationContextType.DECLARED_ACTIVITY,
          childIndex: 1
        }
      })
    })

    BddTest().then('it should use the icon of the children with the colors of the activities', () => {
      expect(findFloatingIconCard().props()).toMatchObject({
        color: BG_COLORS[EAssociationContextType.DECLARED_ACTIVITY],
        iconOptions: {
          name: ICONS.SUB_ACTIVITY,
          color: ICON_COLORS[EAssociationContextType.DECLARED_ACTIVITY]
        }
      })
    })

    BddTest().then('it should display the title of its parent as its main activity', () => {
      expect(getCompactCardInfo().text()).toBe('Activité principale\u00A0: Définir ses valeurs')
      expectNoBadge()
    })
  })

  BddTest().when('it is mounted with a child of a declared activity having a category', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'sub-activity-1',
          title: 'Lister ses valeurs',
          category: EActivityThematic.SELF_KNOWLEDGE,
          description: 'Définir ses valeurs',
          contextType: EAssociationContextType.DECLARED_ACTIVITY,
          childIndex: 1
        }
      })
    })

    BddTest().then('it should render the badge of its category, like any categorized element', () => {
      expect(wrapper.findComponent(ActivityThematicBadgeStub).props('thematic')).toBe(EActivityThematic.SELF_KNOWLEDGE)
      expect(getCompactCardInfo().exists()).toBe(false)
    })
  })

  BddTest().when('it is mounted with a child of another context type', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'skill-child-1',
          title: 'Compétence enfant',
          description: 'Compétence',
          contextType: EAssociationContextType.DECLARED_SKILL,
          childIndex: 1
        }
      })
    })

    BddTest().then('it should keep the icon of its context type, which has none of its own for its children', () => {
      expect(findFloatingIconCard().props('iconOptions')).toMatchObject({
        name: ASSOCIATION_TYPE_ICONS[EAssociationContextType.DECLARED_SKILL]
      })
    })

    BddTest().then('it should display its description as is', () => {
      expect(getCompactCardInfo().text()).toBe('Compétence')
    })
  })

  BddTest().when('it is mounted with an element having a description but no category', () => {
    beforeEach(() => {
      wrapper = mountCard({
        association: {
          id: 'skill-1',
          title: 'Gestion de projet agile',
          description: 'Compétence transversale',
          contextType: EAssociationContextType.DECLARED_SKILL
        }
      })
    })

    BddTest().then('it should display the description as plain text rather than a badge', () => {
      expect(getCompactCardInfo().text()).toBe('Compétence transversale')
      expectNoBadge()
    })
  })
})
