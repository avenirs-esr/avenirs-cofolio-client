import type { CompactCardSelectorProps } from '#shared/ui/components/overlay/selectors/CompactCardSelector/CompactCardSelector.vue'
import type { VueWrapper } from '@vue/test-utils'
import { CompactCardStub } from '#shared/ui/components/cards/CompactCard/CompactCard.stub'
import CompactCardSelector from '#shared/ui/components/overlay/selectors/CompactCardSelector/CompactCardSelector.vue'
import { SelectorOverlayStub } from '#shared/ui/components/overlay/selectors/SelectorOverlay/SelectorOverlay.stub'
import { MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'

BddTest().given('a compact card selector', () => {
  let wrapper: VueWrapper<InstanceType<typeof CompactCardSelector>>

  const stubs = {
    CompactCard: CompactCardStub,
    SelectorOverlay: SelectorOverlayStub
  }

  BddTest().when('the component is mounted with elements', () => {
    const props: CompactCardSelectorProps = {
      elements: [{ id: '1', title: 'Element 1' }, { id: '2', title: 'Element 2', showSlot: true, baseElement: { id: 'base1', title: 'Base Element 1' } }],
      readonly: false,
      icon: MDI_ICONS.ACCOUNT_CIRCLE_OUTLINE,
      color: 'var(--color)',
      backgroundColor: 'var(--background-color)',
      iconBorderColor: 'var(--icon-border-color)',
      checkboxColor: 'var(--checkbox-color)',
      overlayColor: 'var(--overlay-color)',
      overlayOpacity: 0.5,
    }

    const slots = {
      default: '<div data-testid="default-slot">Default Slot</div>'
    }

    beforeEach(() => {
      wrapper = mount(CompactCardSelector, { props, slots, global: { stubs } })
    })

    BddTest().then('it should render the compact cards with the correct props', () => {
      const cards = wrapper.findAllComponents(CompactCardStub)
      expect(cards).toHaveLength(props.elements.length)

      cards.forEach((card, index) => {
        expect(card.props('element')).toEqual({ id: props.elements[index].id, title: props.elements[index].title })
        expect(card.props('icon')).toBe(props.icon)
        expect(card.props('color')).toEqual(props.color)
        expect(card.props('iconColor')).toEqual(props.color)
        expect(card.props('backgroundColor')).toEqual(props.backgroundColor)
        expect(card.props('iconBorderColor')).toEqual(props.iconBorderColor)
      })
    })

    BddTest().then('it should render only one default slot', () => {
      const defaultSlots = wrapper.findAll('[data-testid="default-slot"]')
      expect(defaultSlots).toHaveLength(1)
    })

    BddTest().and('an element is clicked', () => {
      beforeEach(async () => {
        expect(wrapper.find('[data-testid="selector-overlay"]').exists()).toBe(true)
        await wrapper.find('[data-testid="selector-overlay"]').trigger('click')
      })

      BddTest().then('it should update the model with the element id', () => {
        expect(wrapper.emitted('update:modelValue')).toBeTruthy()
        expect(wrapper.emitted('update:modelValue')?.[0][0]).toEqual([props.elements[0].id])
      })

      BddTest().and('the element is clicked again', () => {
        beforeEach(async () => {
          expect(wrapper.find('[data-testid="selector-overlay"]').exists()).toBe(true)
          await wrapper.find('[data-testid="selector-overlay"]').trigger('click')
        })

        BddTest().then('it should update the model to remove the element id', () => {
          expect(wrapper.emitted('update:modelValue')?.[1][0]).toEqual([])
        })
      })
    })
  })

  BddTest().when('the component is mounted in readonly mode', () => {
    const props: CompactCardSelectorProps = {
      elements: [{ id: '1', title: 'Element 1', }],
      icon: MDI_ICONS.ACCOUNT_CIRCLE_OUTLINE,
      color: 'var(--color)',
      backgroundColor: 'var(--background-color)',
      readonly: true
    }

    beforeEach(() => {
      wrapper = mount(CompactCardSelector, { props, global: { stubs } })
    })

    BddTest().then('it should not render the overlay', () => {
      expect(wrapper.find('[data-testid="selector-overlay"]').exists()).toBe(false)
    })
  })

  BddTest().when('the component is mounted with a disabled element', () => {
    const props: CompactCardSelectorProps = {
      elements: [
        { id: '1', title: 'Element 1', disabled: true },
        { id: '2', title: 'Element 2' }
      ],
      icon: MDI_ICONS.ACCOUNT_CIRCLE_OUTLINE,
    }

    beforeEach(() => {
      wrapper = mount(CompactCardSelector, { props, global: { stubs } })
    })

    BddTest().then('it should propagate disabled to the selector overlay stub', () => {
      const overlay = wrapper.findComponent(SelectorOverlayStub)
      expect(overlay.props('selectableElements')[0]).toMatchObject({ value: '1', disabled: true })
      expect(overlay.props('selectableElements')[1]).toMatchObject({ value: '2', disabled: false })
    })
  })

  BddTest().when('the component is mounted with an element having its own icon', () => {
    const props: CompactCardSelectorProps = {
      elements: [
        { id: '1', title: 'Element 1', icon: MDI_ICONS.BOOKMARK_CHECK },
        { id: '2', title: 'Element 2' }
      ],
      icon: MDI_ICONS.ACCOUNT_CIRCLE_OUTLINE,
    }

    beforeEach(() => {
      wrapper = mount(CompactCardSelector, { props, global: { stubs } })
    })

    BddTest().then('it should pass the icon of each element down to the selector overlay', () => {
      const overlay = wrapper.findComponent(SelectorOverlayStub)
      expect(overlay.props('selectableElements')[0]).toMatchObject({ value: '1', icon: MDI_ICONS.BOOKMARK_CHECK })
      expect(overlay.props('selectableElements')[1].icon).toBeUndefined()
    })

    BddTest().then('it should use the element icon on its card and the default icon on the others', () => {
      const cards = wrapper.findAllComponents(CompactCardStub)
      expect(cards[0].props('icon')).toBe(MDI_ICONS.BOOKMARK_CHECK)
      expect(cards[1].props('icon')).toBe(MDI_ICONS.ACCOUNT_CIRCLE_OUTLINE)
    })
  })
})
