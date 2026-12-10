import type { VueWrapper } from '@vue/test-utils'
import { ESortField, ESortOrder } from '#shared/api/avenir-esr/index'
import {
  DatePeriodPickerStub,
  formatSortValue,
  SearchEntityInputStub,
  SortSelectStub,
} from '#shared/index'
import FilterEntity from '#shared/ui/components/interactions/inputs/FilterEntity/FilterEntity.vue'
import { AvButtonStub, AvModalStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { nextTick, ref } from 'vue'

const ENTITY_NAME_SINGULAR = 'une trace'
const ENTITY_NAME_PLURAL = 'les traces'
const ENTITY_PLACEHOLDER = 'le nom de la trace'
const PERIOD_PLACEHOLDER = 'Sélectionner une période'

const FILTER_LABEL = `Filtrer ${ENTITY_NAME_PLURAL}`
const DEFAULT_FILTER_LABEL = 'Filtrer les éléments'
const RESET_LABEL = 'Réinitialiser les filtres'
const CLOSE_LABEL = 'Fermer'

const DEFAULT_SEARCH = ''
const DEFAULT_DATE = ''

const DEFAULT_SORT = {
  itemId: formatSortValue(ESortField.DATE, ESortOrder.DESC),
}

const UPDATED_SORT = {
  itemId: formatSortValue(ESortField.NAME, ESortOrder.ASC),
}

const mockIsMobile = ref(false)

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()

  return {
    ...actual,
    useAvBreakpoints: () => ({
      isMobile: mockIsMobile,
    }),
  }
})

BddTest().given('a filter entity component', () => {
  let wrapper: VueWrapper<InstanceType<typeof FilterEntity>>

  const entityName = (count: number) => count === 1
    ? ENTITY_NAME_SINGULAR
    : ENTITY_NAME_PLURAL

  const stubs = {
    AvButton: AvButtonStub,
    AvModal: AvModalStub,
    DatePeriodPicker: DatePeriodPickerStub,
    SearchEntityInput: SearchEntityInputStub,
    SortSelect: SortSelectStub,
  }

  const mountComponent = (options: {
    props?: Record<string, unknown>
    slots?: Record<string, string>
  } = {}) => {
    wrapper = mount(FilterEntity, {
      props: {
        entityName,
        entityPlaceholder: ENTITY_PLACEHOLDER,
        ...options.props,
      },
      slots: options.slots,
      global: { stubs },
    })
  }

  const getSearchInput = () => wrapper.findComponent(SearchEntityInputStub)
  const getSortSelect = () => wrapper.findComponent(SortSelectStub)
  const getDatePeriodPicker = () => wrapper.findComponent(DatePeriodPickerStub)
  const getModal = () => wrapper.findComponent(AvModalStub)

  const findButton = (dataTestid: string) => wrapper.findAllComponents(AvButtonStub)
    .find(button => button.attributes('data-testid') === dataTestid)

  const getLastEmittedSearch = () => wrapper.emitted('update:search')?.at(-1)
  const getLastEmittedSort = () => wrapper.emitted('update:sort')?.at(-1)
  const getLastEmittedFromDate = () => wrapper.emitted('update:fromDate')?.at(-1)
  const getLastEmittedToDate = () => wrapper.emitted('update:toDate')?.at(-1)

  const setSearch = async (search: string) => {
    getSearchInput().vm.$emit('update:modelValue', search)
    await nextTick()
  }

  const setSort = async (sortField: ESortField, sortOrder: ESortOrder) => {
    getSortSelect().vm.$emit('update:modelValue', {
      itemId: formatSortValue(sortField, sortOrder),
    })
    await nextTick()
  }

  const setPeriod = async (fromDate: string, toDate: string) => {
    getDatePeriodPicker().vm.$emit('update:startDate', fromDate)
    getDatePeriodPicker().vm.$emit('update:endDate', toDate)
    await nextTick()
  }

  beforeEach(() => {
    mockIsMobile.value = false
  })

  BddTest().when('no filter is enabled and no additional filter is provided', () => {
    beforeEach(() => {
      mountComponent()
    })

    BddTest().then('it should not render the component content', () => {
      expect(wrapper.findComponent(AvButtonStub).exists()).toBe(false)
      expect(wrapper.find('div').exists()).toBe(false)
    })
  })

  BddTest().when('the component is mounted on desktop with no filter enabled', () => {
    beforeEach(() => {
      mountComponent()
    })

    BddTest().then('it should not display the search input', () => {
      expect(getSearchInput().exists()).toBe(false)
    })

    BddTest().then('it should not display the date period picker', () => {
      expect(getDatePeriodPicker().exists()).toBe(false)
    })

    BddTest().then('it should not display the sort select', () => {
      expect(getSortSelect().exists()).toBe(false)
    })

    BddTest().then('it should not display the reset button', () => {
      expect(findButton('reset-button')).toBeUndefined()
    })

    BddTest().then('it should not display the mobile button nor the modal', () => {
      expect(findButton('filter-button')).toBeUndefined()
      expect(getModal().exists()).toBe(false)
    })

    BddTest().then('it should not emit reset filters', () => {
      expect(wrapper.emitted('resetFilters')).toBeUndefined()
    })

    BddTest().then('it should not emit search or sort updates', () => {
      expect(getLastEmittedSearch()).toBeUndefined()
      expect(getLastEmittedSort()).toBeUndefined()
    })
  })

  BddTest().when('the search filter is enabled', () => {
    beforeEach(() => {
      mountComponent({
        props: {
          withSearch: true,
        },
      })
    })

    BddTest().then('it should display the search input', () => {
      expect(getSearchInput().exists()).toBe(true)
    })

    BddTest().then('it should configure the search input with the singular entity name', () => {
      const searchInput = getSearchInput()

      expect(searchInput.props('entityName')).toBe(ENTITY_NAME_SINGULAR)
      expect(searchInput.props('entityPlaceholder')).toBe(ENTITY_PLACEHOLDER)
    })

    BddTest().then('it should initialize the search model with an empty value', () => {
      expect(getSearchInput().props('modelValue')).toBe(DEFAULT_SEARCH)
    })
  })

  BddTest().when('no entity name is provided', () => {
    beforeEach(() => {
      mountComponent({
        props: {
          entityName: undefined,
          withSearch: true,
        },
      })
    })

    BddTest().then('it should use the default translated singular entity name', () => {
      expect(getSearchInput().props('entityName')).toBe('un élément')
    })
  })

  BddTest().when('the date period filter is enabled', () => {
    beforeEach(() => {
      mountComponent({
        props: {
          withPeriod: true,
          periodPlaceholder: PERIOD_PLACEHOLDER,
        },
      })
    })

    BddTest().then('it should display the date period picker', () => {
      expect(getDatePeriodPicker().exists()).toBe(true)
    })

    BddTest().then('it should configure the date period picker', () => {
      const picker = getDatePeriodPicker()

      expect(picker.props('type')).toBe('date')
      expect(picker.props('showOngoing')).toBe(false)
      expect(picker.props('placeholder')).toBe(PERIOD_PLACEHOLDER)
      expect(picker.attributes('aria-label')).toBe(PERIOD_PLACEHOLDER)
      expect(picker.props('labelVisible')).toBe(true)
    })

    BddTest().then('it should initialize both date models with empty values', () => {
      const picker = getDatePeriodPicker()

      expect(picker.props('startDate')).toBe(DEFAULT_DATE)
      expect(picker.props('endDate')).toBe(DEFAULT_DATE)
    })

    BddTest().and('a date period is selected', () => {
      beforeEach(async () => {
        await setPeriod('2026-01-01', '2026-01-31')
      })

      BddTest().then('it should update the start date model', () => {
        expect(getLastEmittedFromDate()).toEqual(['2026-01-01'])
      })

      BddTest().then('it should update the end date model', () => {
        expect(getLastEmittedToDate()).toEqual(['2026-01-31'])
      })
    })
  })

  BddTest().when('the sort filter is enabled', () => {
    beforeEach(() => {
      mountComponent({
        props: {
          withSort: true,
        },
      })
    })

    BddTest().then('it should display the sort select', () => {
      expect(getSortSelect().exists()).toBe(true)
    })

    BddTest().then('it should initialize the sort model with the default sort', () => {
      expect(getSortSelect().props('modelValue')).toEqual(DEFAULT_SORT)
    })

    BddTest().and('the sort is changed', () => {
      beforeEach(async () => {
        await setSort(ESortField.NAME, ESortOrder.ASC)
      })

      BddTest().then('it should update the sort model', () => {
        expect(getLastEmittedSort()).toEqual([UPDATED_SORT])
      })
    })
  })

  BddTest().when('a search term is entered', () => {
    beforeEach(async () => {
      mountComponent({
        props: {
          withSearch: true,
        },
      })

      await setSearch('mathématiques')
    })

    BddTest().then('it should update the search model', () => {
      expect(getLastEmittedSearch()).toEqual(['mathématiques'])
    })
  })

  BddTest().when('the sort is changed', () => {
    beforeEach(async () => {
      mountComponent({
        props: {
          withSort: true,
        },
      })

      await setSort(ESortField.NAME, ESortOrder.ASC)
    })

    BddTest().then('it should update the sort model', () => {
      expect(getLastEmittedSort()).toEqual([UPDATED_SORT])
    })
  })

  BddTest().when('additional filters are provided through the default slot', () => {
    beforeEach(() => {
      mountComponent({
        slots: {
          default: '<div data-testid="additional-filter">Additional filter</div>',
        },
      })
    })

    BddTest().then('it should render the additional filters', () => {
      expect(wrapper.find('[data-testid="additional-filter"]').exists()).toBe(true)
    })

    BddTest().then('it should display the reset button', () => {
      expect(findButton('reset-button')?.exists()).toBe(true)
      expect(findButton('reset-button')?.props('label')).toBe(RESET_LABEL)
    })
  })

  BddTest().when('search and sort filters are applied', () => {
    beforeEach(async () => {
      mountComponent({
        props: {
          withSearch: true,
          withSort: true,
        },
      })

      await setSearch('mathématiques')
      await setSort(ESortField.NAME, ESortOrder.ASC)
    })

    BddTest().and('the reset button is clicked', () => {
      beforeEach(async () => {
        await findButton('reset-button')?.trigger('click')
      })

      BddTest().then('it should reset the search model', () => {
        expect(getLastEmittedSearch()).toEqual([DEFAULT_SEARCH])
      })

      BddTest().then('it should reset the sort model', () => {
        expect(getLastEmittedSort()).toEqual([DEFAULT_SORT])
      })

      BddTest().then('it should emit the reset filters event', () => {
        expect(wrapper.emitted('resetFilters')).toHaveLength(1)
      })
    })
  })

  BddTest().when('all filters including the date period are applied', () => {
    beforeEach(async () => {
      mountComponent({
        props: {
          withSearch: true,
          withPeriod: true,
          withSort: true,
          periodPlaceholder: PERIOD_PLACEHOLDER,
        },
      })

      await setSearch('mathématiques')
      await setSort(ESortField.NAME, ESortOrder.ASC)
      await setPeriod('2026-01-01', '2026-01-31')
    })

    BddTest().and('the reset button is clicked', () => {
      beforeEach(async () => {
        await findButton('reset-button')?.trigger('click')
      })

      BddTest().then('it should reset the search model', () => {
        expect(getLastEmittedSearch()).toEqual([DEFAULT_SEARCH])
      })

      BddTest().then('it should reset the sort model', () => {
        expect(getLastEmittedSort()).toEqual([DEFAULT_SORT])
      })

      BddTest().then('it should reset the start date model', () => {
        expect(getLastEmittedFromDate()).toEqual([DEFAULT_DATE])
      })

      BddTest().then('it should reset the end date model', () => {
        expect(getLastEmittedToDate()).toEqual([DEFAULT_DATE])
      })

      BddTest().then('it should emit the reset filters event', () => {
        expect(wrapper.emitted('resetFilters')).toHaveLength(1)
      })
    })
  })

  BddTest().when('the component is mounted on mobile with an enabled filter', () => {
    beforeEach(() => {
      mockIsMobile.value = true
      mountComponent({
        props: {
          withSearch: true,
        },
      })
    })

    BddTest().then('it should display the filter button with the plural entity name', () => {
      expect(findButton('filter-button')?.exists()).toBe(true)
      expect(findButton('filter-button')?.props('label')).toBe(FILTER_LABEL)
    })

    BddTest().then('it should display the filters in a closed modal', () => {
      expect(getModal().props('opened')).toBe(false)
      expect(getModal().props('closeButtonLabel')).toBe(CLOSE_LABEL)
    })

    BddTest().then('it should display the reset button inside the modal', () => {
      expect(findButton('reset-button')?.exists()).toBe(true)
    })

    BddTest().and('the filter button is clicked', () => {
      beforeEach(async () => {
        await findButton('filter-button')?.trigger('click')
      })

      BddTest().then('it should open the modal', () => {
        expect(getModal().props('opened')).toBe(true)
      })

      BddTest().and('the modal is closed', () => {
        beforeEach(async () => {
          getModal().vm.$emit('close')
          await nextTick()
        })

        BddTest().then('it should close the modal', () => {
          expect(getModal().props('opened')).toBe(false)
        })
      })
    })
  })

  BddTest().when('the component is mounted on mobile without an entity name', () => {
    beforeEach(() => {
      mockIsMobile.value = true
      mountComponent({
        props: {
          entityName: undefined,
          withSearch: true,
        },
      })
    })

    BddTest().then('it should display the filter button with the default plural entity name', () => {
      expect(findButton('filter-button')?.props('label')).toBe(DEFAULT_FILTER_LABEL)
    })
  })

  BddTest().when('the component is mounted on mobile without any enabled filter', () => {
    beforeEach(() => {
      mockIsMobile.value = true
      mountComponent()
    })

    BddTest().then('it should not display the filter button', () => {
      expect(findButton('filter-button')).toBeUndefined()
    })

    BddTest().then('it should not display the modal', () => {
      expect(getModal().exists()).toBe(false)
    })
  })
})
