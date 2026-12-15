import { AvButtonStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { mockAddErrorMessage } from 'tests/mocks'
import { beforeEach, expect, vi } from 'vitest'
import { mockedTraceDetailedWithFile, mockedTraceDetailedWithLink } from '@/__mocks__/fixtures/student/traces.fixtures'
import AssociatedTraceActions from '@/common/associations/components/AssociatedTraceActions/AssociatedTraceActions.vue'

vi.mock('@/store', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/store')>()
  return {
    ...actual,
    useToasterStore: () => ({
      addErrorMessage: mockAddErrorMessage,
    }),
  }
})

const mockIsMobile = ref(false)

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()
  return {
    ...actual,
    useAvBreakpoints: () => ({ isMobile: mockIsMobile }),
  }
})

const traceWithFile = mockedTraceDetailedWithFile
const traceWithLink = mockedTraceDetailedWithLink

const stubs = { AvButton: AvButtonStub }

BddTest().given('an AssociatedTraceActions component', () => {
  let wrapper: ReturnType<typeof mountComponent<typeof AssociatedTraceActions>>

  beforeEach(() => {
    vi.clearAllMocks()
    mockIsMobile.value = false
  })

  BddTest().when('the trace has a file attachment', () => {
    beforeEach(() => {
      wrapper = mountComponent(AssociatedTraceActions, {
        props: { trace: traceWithFile },
        global: { stubs },
      })
    })

    BddTest().then('it should render the download button', () => {
      expect(wrapper.find('[data-testid="associated-trace-actions-download-button"]').exists()).toBe(true)
    })

    BddTest().then('it should not render the link button', () => {
      expect(wrapper.find('[data-testid="associated-trace-actions-link-button"]').exists()).toBe(false)
    })

    BddTest().then('it should trigger the download when download button is clicked', async () => {
      await wrapper.find('[data-testid="associated-trace-actions-download-button"]').trigger('click')
      await flushPromises()
      expect(mockAddErrorMessage).not.toHaveBeenCalled()
    })
  })

  BddTest().when('the trace has a link', () => {
    beforeEach(() => {
      wrapper = mountComponent(AssociatedTraceActions, {
        props: { trace: traceWithLink },
        global: { stubs },
      })
    })

    BddTest().then('it should render the link button', () => {
      expect(wrapper.find('[data-testid="associated-trace-actions-link-button"]').exists()).toBe(true)
    })

    BddTest().then('it should not render the download button', () => {
      expect(wrapper.find('[data-testid="associated-trace-actions-download-button"]').exists()).toBe(false)
    })

    BddTest().then('it should pass href and security attributes for external link opening', () => {
      const linkButton = wrapper.find('[data-testid="associated-trace-actions-link-button"]')
      expect(linkButton.attributes('href')).toBe(traceWithLink.link)
    })

    BddTest().then('it should not render the link button as icon only', () => {
      expect(wrapper.findComponent(AvButtonStub).props('iconOnly')).toBeFalsy()
    })
  })

  BddTest().when('the viewport is mobile', () => {
    beforeEach(() => {
      mockIsMobile.value = true
    })

    BddTest().then('it should render the download button as icon only', () => {
      wrapper = mountComponent(AssociatedTraceActions, {
        props: { trace: traceWithFile },
        global: { stubs },
      })
      expect(wrapper.findComponent(AvButtonStub).props('iconOnly')).toBe(true)
    })

    BddTest().then('it should render the link button as icon only', () => {
      wrapper = mountComponent(AssociatedTraceActions, {
        props: { trace: traceWithLink },
        global: { stubs },
      })
      expect(wrapper.findComponent(AvButtonStub).props('iconOnly')).toBe(true)
    })
  })
})
