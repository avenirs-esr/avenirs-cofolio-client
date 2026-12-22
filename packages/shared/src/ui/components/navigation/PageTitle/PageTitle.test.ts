import type { PageTitleProps } from '#shared/ui/components/navigation/PageTitle/PageTitle.vue'
import type { AvBreadcrumbProps } from '@avenirs-esr/avenirs-dsav'
import type { VueWrapper } from '@vue/test-utils'
import { mountWithRouter } from '#shared/test-utils/unit/index'
import PageTitle from '#shared/ui/components/navigation/PageTitle/PageTitle.vue'
import { InformationTooltipStub } from '#shared/ui/components/overlay/tooltips/InformationTooltip/InformationTooltip.stub'
import { AvBreadcrumbStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { computed, ref } from 'vue'

const breadcrumbLinks = ref<AvBreadcrumbProps['links']>([])

vi.mock('#shared/composables/use-breadcrumb/use-breadcrumb', () => ({
  useBreadcrumb: vi.fn((trailingLinks: () => AvBreadcrumbProps['links']) => ({
    breadcrumbLinks: computed(() => [
      ...breadcrumbLinks.value,
      ...trailingLinks()
    ])
  }))
}))

BddTest().given('a page title', () => {
  let wrapper: VueWrapper<InstanceType<typeof PageTitle>>

  const trailingLinks = [
    { text: 'Home', to: '/' },
    { text: 'Page name' }
  ]
  const props: PageTitleProps = {
    trailingLinks,
    title: 'Page title',
    informationTooltip: 'This is an information tooltip'
  }

  const stubs = { AvBreadcrumb: AvBreadcrumbStub, InformationTooltip: InformationTooltipStub }

  const getInformationTooltip = () => wrapper.findComponent(InformationTooltipStub)
  const getAvBreadCrumb = () => wrapper.findComponent(AvBreadcrumbStub)

  beforeEach(async () => {
    vi.clearAllMocks()
    breadcrumbLinks.value = []
  })

  afterEach(() => wrapper.unmount())

  BddTest().when('the component is mounted with provided props', () => {
    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof PageTitle>(PageTitle, {
        props,
        global: { stubs }
      })
    })

    BddTest().then('it should render properly', () => {
      expect(getAvBreadCrumb().props('links')).toStrictEqual(trailingLinks)

      const pageTitle = wrapper.find('.page-title')
      const titleElement = pageTitle.find('h1')
      expect(titleElement.text()).toBe(props.title)

      const informationTooltip = getInformationTooltip()
      expect(informationTooltip.exists()).toBe(true)
      expect(informationTooltip.props('content')).toBe(props.informationTooltip)
    })
  })

  BddTest().when('the component is mounted without informationTooltip', () => {
    beforeEach(async () => {
      const { informationTooltip, ...propsWithoutTooltip } = props
      wrapper = await mountWithRouter<typeof PageTitle>(PageTitle, {
        props: propsWithoutTooltip,
        global: { stubs }
      })
    })

    BddTest().then('it should not render the information tooltip', () => {
      expect(getInformationTooltip().exists()).toBe(false)
    })
  })

  BddTest().when('the component is mounted and useBreadcrumb returns breadcrumb links', () => {
    beforeEach(async () => {
      breadcrumbLinks.value = [{ text: 'First', to: '/' }, { text: 'Second' }]
      wrapper = await mountWithRouter<typeof PageTitle>(PageTitle, {
        props,
        global: { stubs }
      })
    })

    BddTest().then('it should render the breadcrumb with the links from useBreadcrumb', () => {
      expect(getAvBreadCrumb().props('links')).toStrictEqual([...breadcrumbLinks.value, ...trailingLinks])
    })
  })

  BddTest().when('the component is mounted with the title slot', () => {
    const slotTitle = 'Slot Page Title'

    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof PageTitle>(PageTitle, {
        props,
        slots: {
          title: `<h1 class="slot-title">${slotTitle}</h1>`
        },
        global: { stubs }
      })
    })

    BddTest().then('it should render the slot title instead of the prop title', () => {
      const pageTitle = wrapper.find('.page-title')
      const slotTitleElement = pageTitle.find('.slot-title')
      expect(slotTitleElement.text()).toBe(slotTitle)
    })
  })

  BddTest().when('the component is mounted with the actions slot', () => {
    const slotActions = 'Slot Actions'

    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof PageTitle>(PageTitle, {
        props,
        slots: {
          actions: `<div class="slot-actions">${slotActions}</div>`
        },
        global: { stubs }
      })
    })

    BddTest().then('it should render the actions slot', () => {
      const pageTitle = wrapper.find('.page-title')
      const slotActionsElement = pageTitle.find('.slot-actions')
      expect(slotActionsElement.text()).toBe(slotActions)
    })
  })

  BddTest().when('the component is mounted with the badges slot', () => {
    const slotBadge = 'Slot Badge'

    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof PageTitle>(PageTitle, {
        props,
        slots: {
          badges: `<span class="slot-badge">${slotBadge}</span>`
        },
        global: { stubs }
      })
    })

    BddTest().then('it should render the badges slot inside the badges container', () => {
      const badgesContainer = wrapper.find('[data-testid="page-title-badges"]')
      expect(badgesContainer.exists()).toBe(true)
      expect(badgesContainer.find('.slot-badge').text()).toBe(slotBadge)
    })
  })

  BddTest().when('the component is mounted without the badges slot', () => {
    beforeEach(async () => {
      wrapper = await mountWithRouter<typeof PageTitle>(PageTitle, {
        props,
        global: { stubs }
      })
    })

    BddTest().then('it should not render the badges container', () => {
      expect(wrapper.find('[data-testid="page-title-badges"]').exists()).toBe(false)
    })
  })
})
