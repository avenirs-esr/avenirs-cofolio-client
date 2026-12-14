import type { InstitutionNameProps } from '#shared/ui/components/base/InstitutionName/InstitutionName.vue'
import type { VueWrapper } from '@vue/test-utils'
import { mountWithRouter } from '#shared/test-utils/unit/mount-with-router'
import InstitutionName from '#shared/ui/components/base/InstitutionName/InstitutionName.vue'
import { AvTooltipStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { RouterLinkStub } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ref } from 'vue'

const mockIsTruncated = ref(false)

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()

  return {
    ...actual,
    useTextTruncation: () => ({
      isTruncated: mockIsTruncated,
    }),
  }
})

BddTest().given('an InstitutionName component', () => {
  let wrapper: VueWrapper<InstanceType<typeof InstitutionName>>

  const stubs = { AvTooltip: AvTooltipStub, RouterLink: RouterLinkStub }

  const mountWith = async (props: InstitutionNameProps) => {
    return mountWithRouter<typeof InstitutionName>(InstitutionName, {
      props,
      global: { stubs },
    })
  }

  const getTooltip = () => wrapper.findComponent(AvTooltipStub)
  const getRouterLink = () => wrapper.findComponent(RouterLinkStub)
  const getNameContent = () => wrapper.find('[data-testid="institution-name-content"]')
  const getNameSpan = () => wrapper.find('span')

  beforeEach(() => {
    mockIsTruncated.value = false
  })

  BddTest().when('the component is rendered without base route name', () => {
    beforeEach(async () => {
      wrapper = await mountWith({
        id: 'institution-1',
        name: 'Établissement Test'
      })
    })

    BddTest().then('it should render the institution name', () => {
      expect(getNameSpan().text()).toBe('Établissement Test')
    })

    BddTest().then('it should have the institution id as data attribute', () => {
      expect(wrapper.attributes('data-institution-id')).toBe('institution-1')
    })

    BddTest().then('it should render as a div without router link', () => {
      expect(getNameContent().element.tagName).toBe('DIV')
      expect(getRouterLink().exists()).toBe(false)
    })

    BddTest().then('it should not have the hoverable class', () => {
      expect(getNameContent().classes()).not.toContain('name--hoverable')
    })

    BddTest().then('it should disable the tooltip when text is not truncated', () => {
      expect(getTooltip().props('disabled')).toBe(true)
    })

    BddTest().then('it should pass the name as tooltip content', () => {
      expect(getTooltip().props('content')).toBe('Établissement Test')
    })
  })

  BddTest().when('the component receives a base route name', () => {
    beforeEach(async () => {
      wrapper = await mountWith({
        id: 'institution-2',
        name: 'Établissement Routé',
        baseRouteName: 'institution-details'
      })
    })

    BddTest().then('it should render as a RouterLink component', () => {
      expect(getRouterLink().exists()).toBe(true)
      expect(getRouterLink().props('to')).toStrictEqual({
        name: 'institution-details',
        params: { id: 'institution-2' }
      })
    })

    BddTest().then('it should have the hoverable class', () => {
      expect(getNameContent().classes()).toContain('name--hoverable')
    })

    BddTest().then('it should have data-institution-id on name content', () => {
      expect(getNameContent().attributes('data-institution-id')).toBe('institution-2')
    })
  })

  BddTest().when('the institution name is truncated', () => {
    beforeEach(async () => {
      mockIsTruncated.value = true
      wrapper = await mountWith({
        id: 'institution-3',
        name: 'Établissement avec un très long nom qui va probablement être tronqué'
      })
    })

    BddTest().then('it should enable the tooltip', () => {
      expect(getTooltip().props('disabled')).toBe(false)
    })

    BddTest().then('it should have the max-lines class applied', () => {
      expect(getNameSpan().classes()).toContain('av-max-lines')
    })
  })

  BddTest().when('the component has correct styling classes', () => {
    beforeEach(async () => {
      wrapper = await mountWith({
        id: 'institution-4',
        name: 'Test Institution'
      })
    })

    BddTest().then('it should have b1-bold and av-text-text1 classes on name span', () => {
      expect(getNameSpan().classes()).toContain('b1-bold')
      expect(getNameSpan().classes()).toContain('av-text-text1')
    })

    BddTest().then('it should have av-col and av-gap-xs classes on container', () => {
      expect(wrapper.classes()).toContain('av-col')
      expect(wrapper.classes()).toContain('av-gap-xs')
    })
  })
})
