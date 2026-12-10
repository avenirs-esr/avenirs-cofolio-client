import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { FilterEntityStub } from '@avenirs-esr/shared'
import { EActivityThematic, EDeclaredActivityStatus, ESortField, ESortOrder } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ActivityThematicSelectStub } from '@/common/activities/inputs/ActivityThematicSelect/ActivityThematicSelect.stub'
import { DeclaredActivityStatusSelectStub } from '@/common/activities/inputs/DeclaredActivityStatusSelect/DeclaredActivityStatusSelect.stub'
import ActivityLibraryFilters from '@/features/student/activities/views/ActivitiesView/components/ActivityLibraryFilters/ActivityLibraryFilters.vue'

const SEARCH_ENTITY_NAME = 'une activité'
const SEARCH_ENTITY_PLACEHOLDER = 'l\'intitulé'

vi.mock('lodash-es', () => ({
  debounce: (fn: (...args: unknown[]) => void) => fn,
}))

interface ActivityLibraryFiltersRefs {
  keyword: string
  selectedThematics: EActivityThematic[]
  selectedStatuses: EDeclaredActivityStatus[]
  selectedSort: {
    itemId: string
  }
}

BddTest().given('an activity library filters component', () => {
  let wrapper: VueWrapper<InstanceType<typeof ActivityLibraryFilters>>

  const stubs = {
    ActivityThematicSelect: ActivityThematicSelectStub,
    DeclaredActivityStatusSelect: DeclaredActivityStatusSelectStub,
    FilterEntity: FilterEntityStub,
  }

  const mountActivityLibraryFilters = async () => {
    wrapper = mountComponent(ActivityLibraryFilters, {
      global: { stubs },
    })

    await flushPromises()
  }

  const getFilterEntity = () => wrapper.findComponent(FilterEntityStub)
  const getThematicSelect = () => wrapper.findComponent(ActivityThematicSelectStub)
  const getStatusSelect = () => wrapper.findComponent(DeclaredActivityStatusSelectStub)

  const getComponentRefs = () => wrapper.vm as unknown as ActivityLibraryFiltersRefs

  const getLastEmittedFilters = () => {
    const emitted = wrapper.emitted('update:filters')
    return emitted?.at(-1)?.[0]
  }

  const setSearch = async (keyword: string) => {
    getFilterEntity().vm.$emit('update:search', keyword)
    await flushPromises()
  }

  const setThematics = async (thematics: EActivityThematic[]) => {
    getThematicSelect().vm.$emit('update:modelValue', thematics)
    await flushPromises()
  }

  const setStatuses = async (statuses: EDeclaredActivityStatus[]) => {
    getStatusSelect().vm.$emit('update:modelValue', statuses)
    await flushPromises()
  }

  const setSort = async (itemId: string) => {
    getFilterEntity().vm.$emit('update:sort', { itemId })
    await flushPromises()
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted', () => {
    beforeEach(async () => {
      await mountActivityLibraryFilters()
    })

    BddTest().then('it should configure FilterEntity with the activity entity name', () => {
      const filterEntity = getFilterEntity()

      expect(filterEntity.exists()).toBe(true)
      expect(filterEntity.props('withSearch')).toBe(true)
      expect(filterEntity.props('entityName')).toBeDefined()
      expect(filterEntity.props('entityName')!(1)).toBe(SEARCH_ENTITY_NAME)
      expect(filterEntity.props('entityPlaceholder')).toBe(SEARCH_ENTITY_PLACEHOLDER)
    })

    BddTest().then('it should enable sorting', () => {
      expect(getFilterEntity().props('withSort')).toBe(true)
    })

    BddTest().then('it should configure the default sort', () => {
      expect(getComponentRefs().selectedSort).toEqual({
        itemId: `${ESortField.DATE}_${ESortOrder.DESC}`,
      })
    })

    BddTest().then('it should display the thematic and status selects with their labels', () => {
      expect(getThematicSelect().props('labelVisible')).toBe(true)
      expect(getStatusSelect().props('labelVisible')).toBe(true)
    })

    BddTest().then('it should allow selecting several thematics', () => {
      expect(getThematicSelect().props('multiple')).toBe(true)
    })

    BddTest().then('it should only offer statuses other than consulted', () => {
      expect(getStatusSelect().props('statuses')).toEqual(
        Object.values(EDeclaredActivityStatus)
          .filter(status => status !== EDeclaredActivityStatus.CONSULTED),
      )
    })

    BddTest().then('it should not emit filters on mount', () => {
      expect(wrapper.emitted('update:filters')).toBeUndefined()
    })
  })

  BddTest().when('a keyword is entered', () => {
    beforeEach(async () => {
      await mountActivityLibraryFilters()
      await setSearch('maths')
    })

    BddTest().then('it should update the keyword ref', () => {
      expect(getComponentRefs().keyword).toBe('maths')
    })

    BddTest().then('it should emit the keyword filter with the default sort', () => {
      expect(getLastEmittedFilters()).toEqual({
        keyword: 'maths',
        sortField: ESortField.DATE,
        sortOrder: ESortOrder.DESC,
      })
    })
  })

  BddTest().when('several thematics are selected', () => {
    beforeEach(async () => {
      await mountActivityLibraryFilters()
      await setThematics([
        EActivityThematic.SELF_KNOWLEDGE,
        EActivityThematic.FUTURE_PLANS,
      ])
    })

    BddTest().then('it should update the selected thematics ref', () => {
      expect(getComponentRefs().selectedThematics).toEqual([
        EActivityThematic.SELF_KNOWLEDGE,
        EActivityThematic.FUTURE_PLANS,
      ])
    })

    BddTest().then('it should emit the selected thematics', () => {
      expect(getLastEmittedFilters()).toEqual({
        thematics: [
          EActivityThematic.SELF_KNOWLEDGE,
          EActivityThematic.FUTURE_PLANS,
        ],
        sortField: ESortField.DATE,
        sortOrder: ESortOrder.DESC,
      })
    })
  })

  BddTest().when('several statuses are selected, including submitted for assessment', () => {
    beforeEach(async () => {
      await mountActivityLibraryFilters()
      await setStatuses([
        EDeclaredActivityStatus.IN_PROGRESS,
        EDeclaredActivityStatus.SUBMITTED_FOR_ASSESSMENT,
      ])
    })

    BddTest().then('it should update the selected statuses ref', () => {
      expect(getComponentRefs().selectedStatuses).toEqual([
        EDeclaredActivityStatus.IN_PROGRESS,
        EDeclaredActivityStatus.SUBMITTED_FOR_ASSESSMENT,
      ])
    })

    BddTest().then('it should include consulted alongside submitted for assessment', () => {
      expect(getLastEmittedFilters()).toEqual({
        statuses: [
          EDeclaredActivityStatus.IN_PROGRESS,
          EDeclaredActivityStatus.SUBMITTED_FOR_ASSESSMENT,
          EDeclaredActivityStatus.CONSULTED,
        ],
        sortField: ESortField.DATE,
        sortOrder: ESortOrder.DESC,
      })
    })
  })

  BddTest().when('the sort is changed', () => {
    beforeEach(async () => {
      await mountActivityLibraryFilters()
      await setSort(`${ESortField.NAME}_${ESortOrder.ASC}`)
    })

    BddTest().then('it should update the selected sort ref', () => {
      expect(getComponentRefs().selectedSort).toEqual({
        itemId: `${ESortField.NAME}_${ESortOrder.ASC}`,
      })
    })

    BddTest().then('it should emit the selected sort', () => {
      expect(getLastEmittedFilters()).toEqual({
        sortField: ESortField.NAME,
        sortOrder: ESortOrder.ASC,
      })
    })
  })

  BddTest().when('all filters are applied', () => {
    beforeEach(async () => {
      await mountActivityLibraryFilters()

      await setSearch('maths')
      await setThematics([EActivityThematic.SELF_KNOWLEDGE])
      await setStatuses([EDeclaredActivityStatus.IN_PROGRESS])
      await setSort(`${ESortField.NAME}_${ESortOrder.ASC}`)
    })

    BddTest().then('it should emit all filters together', () => {
      expect(getLastEmittedFilters()).toEqual({
        keyword: 'maths',
        thematics: [EActivityThematic.SELF_KNOWLEDGE],
        statuses: [EDeclaredActivityStatus.IN_PROGRESS],
        sortField: ESortField.NAME,
        sortOrder: ESortOrder.ASC,
      })
    })

    BddTest().and('the reset filters event is emitted by FilterEntity', () => {
      beforeEach(async () => {
        getFilterEntity().vm.$emit('resetFilters')
        await flushPromises()
      })

      BddTest().then('it should reset the selected thematics and statuses', () => {
        expect(getComponentRefs().selectedThematics).toEqual([])
        expect(getComponentRefs().selectedStatuses).toEqual([])
      })

      BddTest().then('it should preserve the keyword', () => {
        expect(getComponentRefs().keyword).toBe('maths')
      })

      BddTest().then('it should preserve the selected sort', () => {
        expect(getComponentRefs().selectedSort).toEqual({
          itemId: `${ESortField.NAME}_${ESortOrder.ASC}`,
        })
      })

      BddTest().then('it should emit the filters without thematics and statuses', () => {
        expect(getLastEmittedFilters()).toEqual({
          keyword: 'maths',
          sortField: ESortField.NAME,
          sortOrder: ESortOrder.ASC,
        })
      })
    })
  })
})
