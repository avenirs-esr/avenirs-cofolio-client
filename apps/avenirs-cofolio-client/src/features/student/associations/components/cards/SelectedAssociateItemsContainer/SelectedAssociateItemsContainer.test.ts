import type { VueWrapper } from '@vue/test-utils'
import type { Component } from 'vue'
import type { SelectedAssociateItemsContainerProps } from '@/features/student/associations/components/cards/SelectedAssociateItemsContainer/SelectedAssociateItemsContainer.vue'
import type { Association } from '@/features/student/associations/types/associations.types'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { CardStub } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect } from 'vitest'
import { DeleteOverlayStub } from '@/common/components/overlay/DeleteOverlay/DeleteOverlay.stub'
import { AssociationCompactCardStub } from '@/features/student/associations/components/cards/AssociationCompactCard/AssociationCompactCard.stub'
import SelectedAssociateItemsContainer from '@/features/student/associations/components/cards/SelectedAssociateItemsContainer/SelectedAssociateItemsContainer.vue'

const SelectedAssociateItemsContainerComponent = SelectedAssociateItemsContainer as unknown as Component

BddTest().given('a selected associate items container', () => {
  let wrapper: VueWrapper

  const stubs = {
    Card: CardStub,
    DeleteOverlay: DeleteOverlayStub,
    AssociationCompactCard: AssociationCompactCardStub,
  }

  const props: SelectedAssociateItemsContainerProps = {
    items: [
      { id: 'item-1', contextType: EAssociationContextType.TRACE, title: 'Item 1' },
      { id: 'item-2', contextType: EAssociationContextType.TRACE, title: 'Item 2' },
    ],
  }

  BddTest().when('the component is mounted', () => {
    beforeEach(() => {
      wrapper = mountComponent(SelectedAssociateItemsContainerComponent, {
        props,
        global: { stubs },
      })
    })

    BddTest().then('it should render the title with the count', () => {
      expect(wrapper.text()).toContain('Mes éléments sélectionnés (2)')
    })

    BddTest().then('it should render the card container', () => {
      const card = wrapper.findComponent(CardStub)

      expect(card.exists()).toBe(true)
    })

    BddTest().then('it should render one delete overlay per item', () => {
      const deleteOverlays = wrapper.findAll('[data-testid="delete-overlay-stub"]')

      expect(deleteOverlays).toHaveLength(2)
    })
  })

  BddTest().when('the component is mounted with disabled items', () => {
    beforeEach(() => {
      wrapper = mountComponent(SelectedAssociateItemsContainerComponent, {
        props: {
          ...props,
          isItemDisabled: (item: Association) => item.id === 'item-1',
          disabledTooltip: 'Suppression impossible',
        },
        global: { stubs },
      })
    })

    BddTest().then('it should only disable the matching delete overlays', () => {
      const deleteOverlays = wrapper.findAllComponents(DeleteOverlayStub)

      expect(deleteOverlays.map(overlay => overlay.props('disabled'))).toEqual([true, false])
      expect(deleteOverlays[0]!.props('disabledTooltip')).toBe('Suppression impossible')
    })
  })

  BddTest().when('a delete overlay emits delete', () => {
    beforeEach(() => {
      wrapper = mountComponent(SelectedAssociateItemsContainerComponent, {
        props,
        global: { stubs },
      })
    })

    BddTest().then('it should emit delete with the corresponding item id', async () => {
      const deleteOverlays = wrapper.findAllComponents(DeleteOverlayStub)

      await deleteOverlays[0]!.vm.$emit('delete')

      expect(wrapper.emitted('delete')).toBeTruthy()
      expect(wrapper.emitted('delete')?.[0]).toEqual(['item-1'])
    })
  })

  BddTest().when('the component is mounted with no items', () => {
    beforeEach(() => {
      wrapper = mountComponent(SelectedAssociateItemsContainerComponent, {
        props: {
          items: [],
        },
        global: { stubs },
      })
    })

    BddTest().then('it should render the title with zero count', () => {
      expect(wrapper.text()).toContain('Mes éléments sélectionnés (0)')
    })

    BddTest().then('it should not render any delete overlay', () => {
      const deleteOverlays = wrapper.findAll('[data-testid="delete-overlay-stub"]')

      expect(deleteOverlays).toHaveLength(0)
    })
  })
})
