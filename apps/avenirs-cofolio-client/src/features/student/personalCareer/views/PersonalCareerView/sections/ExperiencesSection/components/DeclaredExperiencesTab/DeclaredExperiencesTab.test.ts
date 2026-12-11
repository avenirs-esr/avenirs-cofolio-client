import type { PageInfoDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type { ComputedRef } from 'vue'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { AvIconTextStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { Entity, FilterEntityStub, formatSortValue, PaginationStub, QuerySuspenseStub } from '@avenirs-esr/shared'
import { EExperienceType, ESortField, ESortOrder } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { countMockedDeclaredExperiencesByType } from '@/__mocks__/fixtures/student/declaredExperiences.fixtures'
import { declaredExperiencesQueryEmptyHandler, declaredExperiencesQueryErrorHandler } from '@/__mocks__/msw/handlers/student/declaredExperiences.handlers'
import { server } from '@/__mocks__/msw/server'
import { DeclaredExperienceCardStub } from '@/features/student/personalCareer/components/cards/DeclaredExperienceCard/DeclaredExperienceCard.stub'
import { AddDeclaredExperienceDrawerStub } from '@/features/student/personalCareer/components/overlays/AddDeclaredExperienceDrawer/AddDeclaredExperienceDrawer.stub'
import { DeclaredExperiencesMoreActionsDropdownStub } from '@/features/student/personalCareer/views/PersonalCareerView/sections/ExperiencesSection/components/DeclaredExperiencesMoreActionsDropdown/DeclaredExperiencesMoreActionsDropdown.stub'
import DeclaredExperiencesTab from '@/features/student/personalCareer/views/PersonalCareerView/sections/ExperiencesSection/components/DeclaredExperiencesTab/DeclaredExperiencesTab.vue'
import { DeleteDeclaredExperiencesModalStub } from '@/features/student/personalCareer/views/PersonalCareerView/sections/ExperiencesSection/components/DeleteDeclaredExperiencesModal/DeleteDeclaredExperiencesModal.stub'
import { ExperienceTypeMultiselectStub } from '@/features/student/personalCareer/views/PersonalCareerView/sections/ExperiencesSection/components/ExperienceTypeMultiselect/ExperienceTypeMultiselect.stub'

const mockOnUpdateCurrentPage = vi.fn()
const mockOnUpdatePageSize = vi.fn()

vi.mock('@avenirs-esr/shared', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/shared')>()

  return {
    ...actual,
    useBaseApiExceptionToast: vi.fn(),
    usePagination: vi.fn(() => ({
      currentPage: ref(0),
      pageSizeSelected: ref(PageSizes.FOUR),
      onUpdateCurrentPage: mockOnUpdateCurrentPage,
      onUpdatePageSize: mockOnUpdatePageSize,
    })),
  }
})

const mockDisplayAddDeclaredExperienceDrawer = vi.fn()

vi.mock('@/features/student/personalCareer/stores/personalCareer.store', () => ({
  usePersonalCareerStore: vi.fn(() => ({
    declaredExperiencesCurrentPage: ref(0),
    declaredExperiencesPageSizeSelected: ref(PageSizes.FOUR),
    displayAddDeclaredExperienceDrawer: mockDisplayAddDeclaredExperienceDrawer,
  })),
}))

BddTest().given('a declared experiences tab', () => {
  let wrapper: VueWrapper<InstanceType<typeof DeclaredExperiencesTab>>

  const stubs = {
    DeclaredExperienceCard: DeclaredExperienceCardStub,
    Pagination: PaginationStub,
    AddDeclaredExperienceDrawer: AddDeclaredExperienceDrawerStub,
    DeclaredExperiencesMoreActionsDropdown: DeclaredExperiencesMoreActionsDropdownStub,
    AvIconText: AvIconTextStub,
    QuerySuspense: QuerySuspenseStub,
    FilterEntity: FilterEntityStub,
    ExperienceTypeMultiselect: ExperienceTypeMultiselectStub,
    DeleteDeclaredExperiencesModal: DeleteDeclaredExperiencesModalStub,
  }

  const mountDeclaredExperiencesTab = async () => {
    wrapper = mountComponent(DeclaredExperiencesTab, {
      global: { stubs },
    })

    await flushPromises()
  }

  const getFilterEntity = () => wrapper.findComponent(FilterEntityStub)
  const getPagination = () => wrapper.findComponent(PaginationStub)
  const getAvIconText = () => wrapper.findComponent(AvIconTextStub)
  const getDeclaredExperiencesMoreActionsDropdown = () =>
    wrapper.findComponent(DeclaredExperiencesMoreActionsDropdownStub)
  const getExperienceTypeMultiselect = () => wrapper.findComponent(ExperienceTypeMultiselectStub)
  const getDeclaredExperienceCards = () => wrapper.findAllComponents(DeclaredExperienceCardStub)
  const getQuerySuspenseEmpty = () => wrapper.findComponent(QuerySuspenseStub)
    .find('[data-testid="query-suspense-empty"]')

  const getSelectedExperienceTypes = () =>
    getExperienceTypeMultiselect().props('modelValue')

  const getSelectedSort = () =>
    getFilterEntity().props('sort')

  const setExperienceTypes = async (experienceTypes: EExperienceType[]) => {
    getExperienceTypeMultiselect().vm.$emit('update:modelValue', experienceTypes)
    await flushPromises()
  }

  const setSort = async (sortField: ESortField, sortOrder: ESortOrder) => {
    getFilterEntity().vm.$emit('update:sort', {
      itemId: formatSortValue(sortField, sortOrder),
    })

    await flushPromises()
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted', () => {
    beforeEach(async () => {
      await mountDeclaredExperiencesTab()
    })

    BddTest().then('it should render the component', () => {
      expect(wrapper.exists()).toBe(true)
    })

    BddTest().then('it should have the correct layout classes', () => {
      expect(wrapper.find('.av-col.av-gap-md').exists()).toBe(true)
    })

    BddTest().then('it should render the AvIconText component', () => {
      expect(getAvIconText().exists()).toBe(true)
    })

    BddTest().then('it should render the more actions dropdown', () => {
      expect(getDeclaredExperiencesMoreActionsDropdown().exists()).toBe(true)
    })

    BddTest().then('it should configure FilterEntity with the declared experience entity', () => {
      const filterEntity = getFilterEntity()

      expect(filterEntity.exists()).toBe(true)
      expect(filterEntity.props('entity')).toBe(Entity.DECLARED_EXPERIENCE)
      expect(filterEntity.props('withSort')).toBe(true)
    })

    BddTest().then('it should render the experience type multiselect', () => {
      expect(getExperienceTypeMultiselect().exists()).toBe(true)
    })

    BddTest().then('it should configure the default sort', () => {
      expect(getSelectedSort()).toEqual({
        itemId: formatSortValue(ESortField.DATE, ESortOrder.DESC),
      })
    })
  })

  BddTest().when('declared experiences data is loaded', () => {
    beforeEach(async () => {
      await mountDeclaredExperiencesTab()

      await vi.waitFor(() => {
        expect(getPagination().exists()).toBe(true)
        expect(getDeclaredExperienceCards().length).toBeGreaterThan(0)
      })
    })

    BddTest().then('it should render declared experience cards', () => {
      expect(getDeclaredExperienceCards().length).toBeGreaterThan(0)
    })

    BddTest().then('it should render cards with layout and spacing classes', () => {
      const cardsLayout = wrapper.find('[data-testid="cards-layout"]')

      expect(cardsLayout.classes()).toContain('av-col')
      expect(cardsLayout.classes()).toContain('av-gap-lg')
    })

    const multiselectScenario = [
      {
        value: EExperienceType.PROFESSIONAL,
        label: 'Expérience professionnelle',
        expectedCount: countMockedDeclaredExperiencesByType(EExperienceType.PROFESSIONAL),
      },
      {
        value: EExperienceType.PERSONAL,
        label: 'Expérience personnelle',
        expectedCount: countMockedDeclaredExperiencesByType(EExperienceType.PERSONAL),
      },
      {
        value: EExperienceType.VOLUNTEER,
        label: 'Engagement et/ou bénévolat',
        expectedCount: countMockedDeclaredExperiencesByType(EExperienceType.VOLUNTEER),
      },
    ]

    multiselectScenario.forEach(({ value, label, expectedCount }) => {
      BddTest().and(`the user selects the ${label} experience type`, () => {
        beforeEach(async () => {
          await setExperienceTypes([value])

          await vi.waitFor(() => {
            expect(getPagination().props('pageInfo')?.totalElements).toBe(expectedCount)
          })
        })

        BddTest().then('it should update the selected experience types', () => {
          expect(getSelectedExperienceTypes()).toEqual([value])
        })

        BddTest().then('it should filter declared experience cards based on the selected experience type', () => {
          const cards = getDeclaredExperienceCards()

          expect(cards.length).toBeGreaterThan(0)
          expect(cards.every(card =>
            card.props('declaredExperience').experienceType === value,
          )).toBe(true)
        })
      })
    })

    BddTest().and('the user selects the date descending sort option', () => {
      beforeEach(async () => {
        await setSort(ESortField.DATE, ESortOrder.DESC)

        await vi.waitFor(() => {
          const startDates = getDeclaredExperienceCards().map(
            card => card.props('declaredExperience').startDate as string,
          )

          expect(startDates).toEqual([...startDates].sort((a, b) => b.localeCompare(a)))
        })
      })

      BddTest().then('it should sort declared experience cards by start date descending', () => {
        const startDates = getDeclaredExperienceCards().map(
          card => card.props('declaredExperience').startDate as string,
        )

        expect(startDates).toEqual([...startDates].sort((a, b) => b.localeCompare(a)))
      })
    })

    BddTest().and('the user selects the name descending sort option', () => {
      beforeEach(async () => {
        await setSort(ESortField.NAME, ESortOrder.DESC)

        await vi.waitFor(() => {
          const titles = getDeclaredExperienceCards().map(
            card => card.props('declaredExperience').title as string,
          )

          expect(titles).toEqual([...titles].sort((a, b) => b.localeCompare(a)))
        })
      })

      BddTest().then('it should sort declared experience cards by title descending', () => {
        const titles = getDeclaredExperienceCards().map(
          card => card.props('declaredExperience').title as string,
        )

        expect(titles).toEqual([...titles].sort((a, b) => b.localeCompare(a)))
      })
    })

    BddTest().and('the reset filters event is emitted by FilterEntity', () => {
      beforeEach(async () => {
        await setExperienceTypes([EExperienceType.PROFESSIONAL])

        getFilterEntity().vm.$emit('resetFilters')
        await flushPromises()
      })

      BddTest().then('it should reset the selected experience types', () => {
        expect(getSelectedExperienceTypes()).toEqual([])
      })

      BddTest().then('it should display experiences of all types again', async () => {
        await vi.waitFor(() => {
          expect(getPagination().props('pageInfo')?.totalElements)
            .toBeGreaterThan(countMockedDeclaredExperiencesByType(EExperienceType.PROFESSIONAL))
        })
      })
    })
  })

  BddTest().when('the add action is triggered', () => {
    beforeEach(async () => {
      await mountDeclaredExperiencesTab()

      await getDeclaredExperiencesMoreActionsDropdown()
        .find('[data-testid="add"]')
        .trigger('click')
    })

    BddTest().then('it should call the displayAddDeclaredExperienceDrawer action', () => {
      expect(mockDisplayAddDeclaredExperienceDrawer).toHaveBeenCalledTimes(1)
    })
  })

  BddTest().when('the delete action is triggered', () => {
    beforeEach(async () => {
      await mountDeclaredExperiencesTab()

      await vi.waitFor(() => {
        expect(getPagination().exists()).toBe(true)
      })

      await getDeclaredExperiencesMoreActionsDropdown().vm.$emit('delete')
    })

    BddTest().then('it should open the delete modal', () => {
      const modal = wrapper.findComponent(DeleteDeclaredExperiencesModalStub)

      expect(modal.exists()).toBe(true)
      expect(modal.props('opened')).toBe(true)
    })
  })

  BddTest().when('there are no declared experiences', () => {
    beforeEach(async () => {
      server.use(declaredExperiencesQueryEmptyHandler)
      await mountDeclaredExperiencesTab()

      await vi.waitFor(() => {
        expect(getQuerySuspenseEmpty().exists()).toBe(true)
      })
    })

    BddTest().then('it should display the empty state message', () => {
      const emptyState = getQuerySuspenseEmpty()

      expect(emptyState.exists()).toBe(true)
      expect(emptyState.text().length).toBeGreaterThan(0)
    })

    BddTest().then('it should not render declared experience cards', () => {
      expect(getDeclaredExperienceCards()).toHaveLength(0)
    })

    BddTest().then('it should not render the pagination component', () => {
      expect(getPagination().exists()).toBe(false)
    })
  })

  BddTest().when('the query fails with an error', () => {
    beforeEach(async () => {
      server.use(declaredExperiencesQueryErrorHandler)
      await mountDeclaredExperiencesTab()

      await vi.waitFor(() => {
        expect(getPagination().exists()).toBe(false)
      })
    })

    BddTest().then('it should not render declared experience cards', () => {
      expect(getDeclaredExperienceCards()).toHaveLength(0)
    })

    BddTest().then('it should not display the empty state', () => {
      expect(getQuerySuspenseEmpty().exists()).toBe(false)
    })

    BddTest().then('it should not render the pagination component', () => {
      expect(getPagination().exists()).toBe(false)
    })
  })

  BddTest().when('useSyncTotalPageCount synchronizes page count', () => {
    let pageInfoRef: ComputedRef<PageInfoDTO | undefined>

    beforeEach(async () => {
      await mountDeclaredExperiencesTab()

      await vi.waitFor(() => {
        expect(getPagination().exists()).toBe(true)
      })

      pageInfoRef = computed(() => getPagination().props('pageInfo'))
    })

    BddTest().then('it should synchronize pageInfo totalPages correctly', () => {
      expect(pageInfoRef.value?.totalPages).toBeDefined()
      expect(pageInfoRef.value?.totalPages).toBeGreaterThanOrEqual(0)
    })

    BddTest().then('it should ensure pagination reflects current page info', () => {
      const pageInfo = getPagination().props('pageInfo')
      expect(pageInfo?.page).toBeDefined()
      expect(pageInfo?.pageSize).toBeDefined()
      expect(pageInfo?.totalElements).toBeDefined()
      expect(pageInfo?.totalPages).toBeDefined()
    })
  })
})
