import type { VueWrapper } from '@vue/test-utils'
import SortSelect from '#shared/ui/components/interactions/selects/SortSelect/SortSelect.vue'
import { AvSelectStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'

BddTest().given('a sort select component', () => {
  let wrapper: VueWrapper<InstanceType<typeof SortSelect>>
  const stubs = { AvSelect: AvSelectStub }

  BddTest().when('the component is mounted', () => {
    beforeEach(() => {
      vi.clearAllMocks()
      wrapper = mount(SortSelect, {
        props: {
          modelValue: { itemId: 'NAME_ASC' }
        },
        global: { stubs }
      })
    })

    BddTest().then('it should render the AvSelect component', () => {
      const select = wrapper.findComponent({ name: 'AvSelect' })

      expect(select.exists()).toBe(true)
    })

    BddTest().then('it should use the global sort label', () => {
      const select = wrapper.findComponent({ name: 'AvSelect' })

      expect(select.props('label')).toBe('Trier')
    })

    BddTest().then('it should provide the 4 name/date sort options', () => {
      const select = wrapper.findComponent({ name: 'AvSelect' })

      expect(select.props('options')).toEqual([
        { value: 'NAME_ASC', label: 'Trier de A à Z' },
        { value: 'NAME_DESC', label: 'Trier de Z à A' },
        { value: 'DATE_DESC', label: 'Trier du plus récent au plus ancien' },
        { value: 'DATE_ASC', label: 'Trier du plus ancien au plus récent' }
      ])
    })

    BddTest().then('it should provide the selected option through modelValue', () => {
      const select = wrapper.findComponent({ name: 'AvSelect' })

      expect(select.props('modelValue')).toEqual({
        value: 'NAME_ASC',
        label: 'Trier de A à Z'
      })
    })
  })

  BddTest().when('the user selects a different option', () => {
    beforeEach(() => {
      wrapper = mount(SortSelect, {
        props: {
          modelValue: { itemId: 'NAME_ASC' }
        },
        global: { stubs }
      })

      const select = wrapper.findComponent({ name: 'AvSelect' })

      select.vm.$emit('update:modelValue', {
        value: 'DATE_DESC',
        label: 'Trier du plus récent au plus ancien'
      })
    })

    BddTest().then('it should emit the new selected item', () => {
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([
        { itemId: 'DATE_DESC' }
      ])
    })
  })
})
