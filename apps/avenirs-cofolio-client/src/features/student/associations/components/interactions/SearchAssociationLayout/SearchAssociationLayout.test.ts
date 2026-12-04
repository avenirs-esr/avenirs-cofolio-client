import type { SearchAssociationOption } from '@/features/student/associations/types/associations.types'
import { AvListItemStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { AutocompleteStub } from '@/common/components/interaction/selects/Autocomplete/Autocomplete.stub'
import { SelectedAssociateItemsContainerStub } from '@/features/student/associations/components/cards/SelectedAssociateItemsContainer/SelectedAssociateItemsContainer.stub'
import SearchAssociationLayout from '@/features/student/associations/components/interactions/SearchAssociationLayout/SearchAssociationLayout.vue'

export const mockIsMobile = ref(false)

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()

  return {
    ...actual,
    useAvBreakpoints: () => ({
      isMobile: mockIsMobile,
    }),
  }
})

BddTest().given('a search association layout', () => {
  let wrapper: ReturnType<typeof mount<typeof SearchAssociationLayout>>

  const options: SearchAssociationOption[] = [
    {
      label: 'Item 1',
      value: 'item-1',
      contextType: EAssociationContextType.DECLARED_ACTIVITY,
    },
    {
      label: 'Item 2',
      value: 'item-2',
      contextType: EAssociationContextType.DECLARED_ACTIVITY,
    },
  ]

  const items = [
    {
      id: 'item-1',
      title: 'Item 1',
      contextType: EAssociationContextType.DECLARED_ACTIVITY,
    },
    {
      id: 'item-2',
      title: 'Item 2',
      contextType: EAssociationContextType.DECLARED_ACTIVITY,
    },
  ]

  const getOptionKey = (option: SearchAssociationOption) => option.value
  const getOptionLabel = (option: SearchAssociationOption) => option.label

  const stubs = {
    Autocomplete: AutocompleteStub,
    SelectedAssociateItemsContainer: SelectedAssociateItemsContainerStub,
  }

  const getOptionItems = () => wrapper.findAllComponents(AvListItemStub)

  const mountComponent = (props = {}) => {
    wrapper = mount(SearchAssociationLayout, {
      props: {
        modelValue: [],
        options,
        items,
        ...props,
      },
      slots: {
        beforeSearch: '<div data-testid="before-search-slot-content">Before search content</div>',
        selectedItem: `
          <template #selectedItem="{ item }">
            <div :data-testid="'selected-item-' + item.id">
              {{ item.title }}
            </div>
          </template>
        `,
      },
      global: {
        stubs,
      },
    })
  }

  beforeEach(() => {
    mockIsMobile.value = false
    mountComponent({
      inputOptions: {
        placeholder: 'Search items',
      },
      getOptionKey,
      getOptionLabel,
    })
  })

  afterEach(() => {
    wrapper?.unmount()
    mockIsMobile.value = false
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should render the layout wrapper', () => {
      expect(wrapper.find('[data-testid="search-association-layout"]').exists()).toBe(true)
    })

    BddTest().then('it should render the beforeSearch slot', () => {
      expect(wrapper.find('[data-testid="before-search-slot-content"]').exists()).toBe(true)
    })

    BddTest().then('it should render the autocomplete', () => {
      const autocomplete = wrapper.findComponent(AutocompleteStub)

      expect(autocomplete.exists()).toBe(true)
      expect(autocomplete.props('modelValue')).toEqual([])
      expect(autocomplete.props('options')).toEqual(options)
      expect(autocomplete.props('multiSelect')).toBe(true)
      expect(autocomplete.props('showSelectedSection')).toBe(false)
      expect(autocomplete.props('displaySelectionInInput')).toBe(false)
      expect(autocomplete.props('inputOptions')).toEqual({
        placeholder: 'Search items',
      })
      expect(autocomplete.props('getOptionKey')).toBe(getOptionKey)
      expect(autocomplete.props('getOptionLabel')).toBe(getOptionLabel)
      expect(autocomplete.props('dropdownClass')).toBeUndefined()
      expect(autocomplete.props('serverSideFiltering')).toBe(true)
    })

    BddTest().then('it should render the selected items container', () => {
      const selectedContainer = wrapper.findComponent(SelectedAssociateItemsContainerStub)

      expect(selectedContainer.exists()).toBe(true)
      expect(selectedContainer.props('items')).toEqual(items)
    })

    BddTest().then('it should use the expected layout classes', () => {
      const layout = wrapper.find('[data-testid="search-association-layout"]')

      expect(layout.classes()).toContain('search-association-layout')
      expect(layout.classes()).toContain('av-col')
      expect(layout.classes()).toContain('av-gap-sm')
      expect(layout.classes()).not.toContain('search-association-layout--mobile')
    })

    BddTest().then('it should render the search and selected sections', () => {
      expect(wrapper.find('[data-testid="search-association-layout-search"]').exists()).toBe(true)
      expect(wrapper.find('[data-testid="search-association-layout-selected"]').exists()).toBe(true)
    })
  })

  BddTest().when('the component is viewed on mobile', () => {
    beforeEach(() => {
      mockIsMobile.value = true
      mountComponent()
    })

    BddTest().then('it should add the mobile modifier class to the layout', () => {
      const layout = wrapper.find('[data-testid="search-association-layout"]')

      expect(layout.classes()).toContain('search-association-layout--mobile')
    })

    BddTest().then('it should pass a dropdown class to the autocomplete', () => {
      const autocomplete = wrapper.findComponent(AutocompleteStub)

      expect(autocomplete.props('dropdownClass')).toBe('search-association-layout__mobile-dropdown')
    })
  })

  BddTest().when('the component is mounted with a vertical layout', () => {
    beforeEach(() => {
      mountComponent({
        layout: 'vertical',
      })
    })

    BddTest().then('it should keep the vertical layout classes', () => {
      const layout = wrapper.find('[data-testid="search-association-layout"]')

      expect(layout.classes()).toContain('av-col')
      expect(layout.classes()).toContain('av-gap-sm')
    })
  })

  BddTest().when('the autocomplete updates the selected options', () => {
    const updatedSelection: SearchAssociationOption[] = [
      {
        label: 'Item 1',
        value: 'item-1',
        contextType: EAssociationContextType.DECLARED_ACTIVITY,
      },
    ]

    beforeEach(async () => {
      wrapper.findComponent(AutocompleteStub).vm.$emit('update:modelValue', updatedSelection)
      await wrapper.vm.$nextTick()
    })

    BddTest().then('it should update the modelValue', () => {
      expect(wrapper.emitted('update:modelValue')).toEqual([
        [updatedSelection],
      ])
    })
  })

  BddTest().when('the autocomplete updates the search', () => {
    beforeEach(async () => {
      wrapper.findComponent(AutocompleteStub).vm.$emit('update:search', 'item')
      await wrapper.vm.$nextTick()
    })

    BddTest().then('it should update the search model', () => {
      expect(wrapper.emitted('update:search')).toEqual([
        ['item'],
      ])
    })
  })

  BddTest().when('the autocomplete emits clear', () => {
    beforeEach(async () => {
      wrapper.findComponent(AutocompleteStub).vm.$emit('clear')
      await wrapper.vm.$nextTick()
    })

    BddTest().then('it should emit clear', () => {
      expect(wrapper.emitted('clear')).toEqual([[]])
    })
  })

  BddTest().when('the autocomplete emits clearSelection', () => {
    beforeEach(async () => {
      wrapper.findComponent(AutocompleteStub).vm.$emit('clearSelection')
      await wrapper.vm.$nextTick()
    })

    BddTest().then('it should emit clearSelection', () => {
      expect(wrapper.emitted('clearSelection')).toEqual([[]])
    })
  })

  BddTest().when('the autocomplete emits loadMore', () => {
    beforeEach(async () => {
      wrapper.findComponent(AutocompleteStub).vm.$emit('loadMore')
      await wrapper.vm.$nextTick()
    })

    BddTest().then('it should emit loadMore', () => {
      expect(wrapper.emitted('loadMore')).toEqual([[]])
    })
  })

  BddTest().when('the selected items container emits delete', () => {
    beforeEach(async () => {
      wrapper.findComponent(SelectedAssociateItemsContainerStub).vm.$emit('delete', 'item-2')
      await wrapper.vm.$nextTick()
    })

    BddTest().then('it should emit delete with the item id', () => {
      expect(wrapper.emitted('delete')).toEqual([
        ['item-2'],
      ])
    })
  })

  BddTest().when('no beforeSearch slot is provided', () => {
    beforeEach(() => {
      mountComponent()
    })

    BddTest().then('it should still render the layout', () => {
      expect(wrapper.find('[data-testid="search-association-layout"]').exists()).toBe(true)
    })

    BddTest().then('it should still render the autocomplete', () => {
      expect(wrapper.findComponent(AutocompleteStub).exists()).toBe(true)
    })

    BddTest().then('it should still render the selected items container', () => {
      expect(wrapper.findComponent(SelectedAssociateItemsContainerStub).exists()).toBe(true)
    })
  })

  BddTest().when('the options include the children of an element', () => {
    const optionsWithChild: SearchAssociationOption[] = [
      {
        label: 'Définir ses valeurs',
        value: 'activity-1',
        description: 'Me connaître',
        contextType: EAssociationContextType.DECLARED_ACTIVITY,
      },
      {
        label: 'Lister ses valeurs',
        value: 'sub-activity-1',
        description: 'Définir ses valeurs',
        childIndex: 1,
        contextType: EAssociationContextType.DECLARED_ACTIVITY,
      },
    ]

    beforeEach(() => {
      mountComponent({
        options: optionsWithChild,
        items: [],
      })
    })

    BddTest().then('it should render the parent option with its description', () => {
      const [parent] = getOptionItems()

      expect(parent).toBeDefined()
      expect(parent!.props('index')).toBeUndefined()
      expect(parent!.props('title')).toBe('Définir ses valeurs')
      expect(parent!.text()).toContain('Me connaître')
      expect(parent!.classes()).not.toContain('search-association-layout__child-option')
    })

    BddTest().then('it should render the child option with its index and indentation class', () => {
      const [, child] = getOptionItems()

      expect(child).toBeDefined()
      expect(child!.props('index')).toBe(1)
      expect(child!.props('title')).toBe('Lister ses valeurs')
      expect(child!.classes()).toContain('search-association-layout__child-option')
    })
  })

  BddTest().when('an option is selected', () => {
    beforeEach(() => {
      mountComponent({
        options: [
          {
            label: 'Item 1',
            value: 'item-1',
            contextType: EAssociationContextType.DECLARED_ACTIVITY,
            disabled: true,
            disabledTooltip: 'Option indisponible',
          },
        ],
        items: [],
      })
    })

    BddTest().then('it should pass the disabled state and tooltip to AvListItem', () => {
      const option = wrapper.findComponent(AvListItemStub)

      expect(option.props('disabled')).toBe(true)
      expect(option.props('disabledTooltip')).toBe('Option indisponible')
    })
  })
})
