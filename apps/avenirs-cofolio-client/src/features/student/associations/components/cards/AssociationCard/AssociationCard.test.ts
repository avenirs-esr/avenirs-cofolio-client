import type { VueWrapper } from '@vue/test-utils'
import type { AssociationCardProps } from '@/features/student/associations/components/cards/AssociationCard/AssociationCard.vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { BG_COLORS, FloatingIconCardStub, ICON_COLORS, TEXT_COLORS } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { mountWithRouter } from '@avenirs-esr/shared/test-utils/unit'
import { RouterLinkStub } from '@vue/test-utils'
import { expect, vi } from 'vitest'
import { ASSOCIATION_TYPE_CHILD_ICONS, ASSOCIATION_TYPE_ICONS } from '@/common/associations/constants/association-type.constants'
import AssociationCard from '@/features/student/associations/components/cards/AssociationCard/AssociationCard.vue'

BddTest().given('an association card', () => {
  let wrapper: VueWrapper<InstanceType<typeof AssociationCard>>

  const stubs = {
    FloatingIconCard: FloatingIconCardStub,
    RouterLink: RouterLinkStub
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted with base props', () => {
    const props: AssociationCardProps = {
      title: 'Skill',
      contextType: EAssociationContextType.DECLARED_SKILL,
      to: '/test'
    }

    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof AssociationCard>(AssociationCard, { props, global: { stubs } })
    })

    BddTest().then('it should render the FloatingIconCard with the correct props', () => {
      const floatingIconCard = wrapper.findComponent(FloatingIconCardStub)
      expect(floatingIconCard.exists()).toBe(true)
      expect(floatingIconCard.props()).toMatchObject({
        title: props.title,
        titleColor: TEXT_COLORS[props.contextType],
        iconOptions: {
          name: ASSOCIATION_TYPE_ICONS[props.contextType],
          color: ICON_COLORS[props.contextType],
          borderColor: 'var(--stroke)',
          bottom: '-2.5rem'
        },
        color: BG_COLORS[props.contextType],
        borderColor: 'var(--other-border-skill-card)',
        borderColorOnHover: 'var(--dark-background-primary1)',
        titleTypographyClasses: 's2-regular',
        headerRows: 3,
        height: '21.625rem'
      })
    })
  })

  BddTest().when('the component is mounted with body and footer slots', () => {
    const props: AssociationCardProps = {
      title: 'Skill',
      contextType: EAssociationContextType.DECLARED_SKILL,
      to: '/test'
    }

    const slots = {
      body: '<div data-testid="body">Body content</div>',
      footer: '<div data-testid="footer">Footer content</div>'
    }

    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof AssociationCard>(AssociationCard, { props, slots, global: { stubs } })
    })

    BddTest().then('it should render the body and footer slots', () => {
      const body = wrapper.find('[data-testid="body"]')
      const footer = wrapper.find('[data-testid="footer"]')
      expect(body.exists()).toBe(true)
      expect(body.text()).toBe('Body content')
      expect(footer.exists()).toBe(true)
      expect(footer.text()).toBe('Footer content')
    })

    BddTest().then('it should link to the given route', () => {
      const link = wrapper.findComponent(RouterLinkStub)
      expect(link.exists()).toBe(true)
      expect(link.props('to')).toBe(props.to)
    })
  })

  BddTest().when('the component is mounted disabled', () => {
    const props: AssociationCardProps = {
      title: 'Skill',
      contextType: EAssociationContextType.DECLARED_SKILL,
      to: '/test',
      disabled: true
    }

    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof AssociationCard>(AssociationCard, { props, global: { stubs } })
    })

    BddTest().then('it should not link to the given route', () => {
      expect(wrapper.findComponent(RouterLinkStub).exists()).toBe(false)
      expect(wrapper.find('[data-testid="association-card"]').element.tagName).toBe('DIV')
    })

    BddTest().then('it should render the card as disabled', () => {
      expect(wrapper.find('[data-testid="association-card"]').classes()).toContain('association-card--disabled')
    })

    BddTest().then('it should not highlight the card border on hover', () => {
      expect(wrapper.findComponent(FloatingIconCardStub).props('borderColorOnHover')).toBe('transparent')
    })
  })

  Object.values(EAssociationContextType).forEach((contextType) => {
    BddTest().when(`the component is mounted for ${contextType}`, () => {
      beforeEach(async () => {
        wrapper = await mountWithRouter<typeof AssociationCard>(AssociationCard, {
          props: { title: 'Element', contextType, to: '/test' },
          global: { stubs }
        })
      })

      BddTest().then('it should use the icon and background color for this context type', () => {
        const card = wrapper.findComponent(FloatingIconCardStub)
        expect(card.props('iconOptions').name).toBe(ASSOCIATION_TYPE_ICONS[contextType])
        expect(card.props('color')).toBe(BG_COLORS[contextType])
      })
    })
  })

  BddTest().when('the component is mounted for a child association', () => {
    const contextType = EAssociationContextType.DECLARED_ACTIVITY

    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof AssociationCard>(AssociationCard, {
        props: {
          title: 'Element',
          contextType,
          to: '/test',
          isChild: true,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should use the child icon for this context type', () => {
      const card = wrapper.findComponent(FloatingIconCardStub)
      expect(card.props('iconOptions').name).toBe(ASSOCIATION_TYPE_CHILD_ICONS[contextType])
    })
  })

  BddTest().when('the component is mounted for a child association without a specific child icon', () => {
    const contextType = EAssociationContextType.DECLARED_SKILL

    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof AssociationCard>(AssociationCard, {
        props: {
          title: 'Element',
          contextType,
          to: '/test',
          isChild: true,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should fall back to the default icon for this context type', () => {
      const card = wrapper.findComponent(FloatingIconCardStub)
      expect(card.props('iconOptions').name).toBe(ASSOCIATION_TYPE_ICONS[contextType])
    })
  })
})
