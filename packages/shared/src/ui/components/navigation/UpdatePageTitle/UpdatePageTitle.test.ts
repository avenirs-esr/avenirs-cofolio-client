import type { PageTitleProps } from '#shared/ui/components/navigation/PageTitle/PageTitle.vue'
import type { VueWrapper } from '@vue/test-utils'
import { PageTitleStub } from '#shared/ui/components/navigation/PageTitle/PageTitle.stub'
import UpdatePageTitle from '#shared/ui/components/navigation/UpdatePageTitle/UpdatePageTitle.vue'
import { AvTooltipStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mountWithRouter } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect, vi } from 'vitest'
import { ref } from 'vue'

const mockIsTruncated = ref(false)

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()

  return { ...actual, useTextTruncation: () => ({ isTruncated: mockIsTruncated }) }
})

BddTest().given('an update page title', () => {
  let wrapper: VueWrapper<InstanceType<typeof UpdatePageTitle>>

  const stubs = {
    PageTitle: PageTitleStub,
    AvTooltip: AvTooltipStub
  }

  const trailingLinks = [
    { text: 'Home', to: '/' },
    { text: 'Update' }
  ]
  const title = 'My page title'
  const props: PageTitleProps = {
    title,
    trailingLinks
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted', () => {
    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof UpdatePageTitle>(UpdatePageTitle, {
        props,
        global: {
          stubs
        }
      })
    })

    BddTest().then('it should render PageTitle with correct props', () => {
      const pageTitle = wrapper.getComponent(PageTitleStub)

      expect(pageTitle.props('title')).toBe(title)
      expect(pageTitle.props('trailingLinks')).toStrictEqual(trailingLinks)
    })

    BddTest().then('it should render the detailed title slot', () => {
      const titleContainer = wrapper.find('h1')
      expect(titleContainer.exists()).toBe(true)
      expect(titleContainer.text()).toContain('Modifier')
      expect(titleContainer.text()).toContain(title)
    })

    BddTest().then('the page title should be highlighted', () => {
      const highlightedTitle = wrapper.find('.n4')
      expect(highlightedTitle.exists()).toBe(true)
      expect(highlightedTitle.text()).toBe(title)
    })

    BddTest().then('it should not pass the badges slot to PageTitle', () => {
      expect(wrapper.getComponent(PageTitleStub).vm.$slots.badges).toBeUndefined()
    })
  })

  BddTest().when('the component has badges slot', () => {
    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof UpdatePageTitle>(UpdatePageTitle, {
        props,
        slots: {
          badges: '<span class="slot-badge">Badge</span>'
        },
        global: {
          stubs
        }
      })
    })

    BddTest().then('it should render the badges slot', () => {
      const badgesSlot = wrapper.find('.slot-badge')
      expect(badgesSlot.exists()).toBe(true)
      expect(badgesSlot.text()).toBe('Badge')
    })
  })

  BddTest().when('the component has actions slot', () => {
    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof UpdatePageTitle>(UpdatePageTitle, {
        props,
        slots: {
          actions: '<button>Action</button>'
        },
        global: {
          stubs
        }
      })
    })

    BddTest().then('it should render the actions slot', () => {
      const actionsSlot = wrapper.find('button')
      expect(actionsSlot.exists()).toBe(true)
      expect(actionsSlot.text()).toBe('Action')
    })
  })
})
