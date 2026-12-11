import type { VueWrapper } from '@vue/test-utils'
import { AvSelectStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EExperienceType } from '@avenirs-esr/shared/api/avenir-esr'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { useWatchQueryParam } from '@/common/composables'
import { ProBasedExperienceType } from '@/features/student/global/types/experiences.types'
import ExperienceTypeMultiselect from '@/features/student/personalCareer/views/PersonalCareerView/sections/ExperiencesSection/components/ExperienceTypeMultiselect/ExperienceTypeMultiselect.vue'

let queryParam: ProBasedExperienceType | undefined

vi.mock('@/common/composables', () => ({
  useWatchQueryParam: vi.fn()
}))

BddTest().given('an experience type multiselect', () => {
  let wrapper: VueWrapper<InstanceType<typeof ExperienceTypeMultiselect>>

  const stubs = {
    AvSelect: AvSelectStub
  }

  const mountExperienceTypeMultiselect = () => {
    vi.mocked(useWatchQueryParam).mockImplementation((_param, callback) => {
      callback(queryParam)
    })

    wrapper = mount(ExperienceTypeMultiselect, {
      global: { stubs }
    })
  }

  const getAvSelect = () => wrapper.findComponent(AvSelectStub)

  const getSelectedOptions = () => getAvSelect().props('modelValue')

  const getEmittedModelValue = () => wrapper.emitted('update:modelValue')?.at(-1)?.[0]

  beforeEach(() => {
    queryParam = undefined
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted', () => {
    beforeEach(() => {
      mountExperienceTypeMultiselect()
    })

    BddTest().then('it should render the AvSelect component', () => {
      expect(getAvSelect().exists()).toBe(true)
    })

    BddTest().then('it should provide the three experience type options', () => {
      expect(getAvSelect().props('options')).toEqual([
        {
          value: EExperienceType.PROFESSIONAL,
          label: 'Expérience professionnelle'
        },
        {
          value: EExperienceType.PERSONAL,
          label: 'Expérience personnelle'
        },
        {
          value: EExperienceType.VOLUNTEER,
          label: 'Engagement et/ou bénévolat'
        }
      ])
    })

    BddTest().then('it should configure AvSelect as a multiple select', () => {
      expect(getAvSelect().props('multiple')).toBe(true)
    })

    BddTest().then('it should configure AvSelect with the correct display properties', () => {
      expect(getAvSelect().props()).toMatchObject({
        dense: true,
        width: '20rem',
        height: '2.5rem',
        selectedText: '0 types sélectionnés'
      })
    })

    BddTest().then('it should have no selected options by default', () => {
      expect(getSelectedOptions()).toEqual([])
    })

    BddTest().then('it should expose an empty modelValue by default', () => {
      expect(getEmittedModelValue()).toStrictEqual([])
    })
  })

  BddTest().when('the user selects some experience types', () => {
    beforeEach(async () => {
      mountExperienceTypeMultiselect()

      await wrapper.find('select').setValue([
        EExperienceType.PROFESSIONAL,
        EExperienceType.PERSONAL,
        EExperienceType.VOLUNTEER
      ])
    })

    BddTest().then('it should update the selected options', () => {
      expect(getSelectedOptions()).toEqual([
        {
          value: EExperienceType.PROFESSIONAL,
          label: 'Expérience professionnelle'
        },
        {
          value: EExperienceType.PERSONAL,
          label: 'Expérience personnelle'
        },
        {
          value: EExperienceType.VOLUNTEER,
          label: 'Engagement et/ou bénévolat'
        }
      ])
    })

    BddTest().then('it should emit the selected experience types', () => {
      expect(getEmittedModelValue()).toEqual([
        EExperienceType.PROFESSIONAL,
        EExperienceType.PERSONAL,
        EExperienceType.VOLUNTEER
      ])
    })

    BddTest().then('it should update the selected text count', () => {
      expect(getAvSelect().props('selectedText')).toBe('3 types sélectionnés')
    })
  })

  BddTest().when('the professional experience query parameter is provided', () => {
    beforeEach(() => {
      queryParam = ProBasedExperienceType.PROFESSIONAL
      mountExperienceTypeMultiselect()
    })

    BddTest().then('it should select the professional experience type', () => {
      expect(getSelectedOptions()).toEqual([
        {
          value: EExperienceType.PROFESSIONAL,
          label: 'Expérience professionnelle'
        }
      ])
    })

    BddTest().then('it should emit the professional experience type', () => {
      expect(getEmittedModelValue()).toEqual([
        EExperienceType.PROFESSIONAL
      ])
    })
  })

  BddTest().when('the other experience query parameter is provided', () => {
    beforeEach(() => {
      queryParam = ProBasedExperienceType.OTHER
      mountExperienceTypeMultiselect()
    })

    BddTest().then('it should select personal and volunteer experience types', () => {
      expect(getSelectedOptions()).toEqual([
        {
          value: EExperienceType.PERSONAL,
          label: 'Expérience personnelle'
        },
        {
          value: EExperienceType.VOLUNTEER,
          label: 'Engagement et/ou bénévolat'
        }
      ])
    })

    BddTest().then('it should emit personal and volunteer experience types', () => {
      expect(getEmittedModelValue()).toEqual([
        EExperienceType.PERSONAL,
        EExperienceType.VOLUNTEER
      ])
    })
  })
})
