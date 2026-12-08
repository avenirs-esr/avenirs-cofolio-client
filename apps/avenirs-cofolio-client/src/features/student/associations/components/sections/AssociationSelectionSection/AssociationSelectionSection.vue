<script setup lang="ts">
import type { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import type { Association, AssociationSelections, SearchAssociationOption } from '@/features/student/associations/types/associations.types'
import { useI18n } from 'vue-i18n'
import AssociationContextTypeSelect
  from '@/features/student/associations/components/interactions/AssociationContextTypeSelect/AssociationContextTypeSelect.vue'
import AssociationSearchFilterSelect
  from '@/features/student/associations/components/interactions/AssociationSearchFilterSelect/AssociationSearchFilterSelect.vue'
import SearchAssociationLayout from '@/features/student/associations/components/interactions/SearchAssociationLayout/SearchAssociationLayout.vue'
import { useAssociationSearch } from '@/features/student/associations/composables/use-association-search/use-association-search'
import { getAssociableContextTypes } from '@/features/student/associations/utils/associations.utils'

export interface AssociationSelectionSectionProps {
  /** Context type of the element being created. */
  contextType: EAssociationContextType

  /** Whether the search is enabled, e.g. only when the section is visible. */
  enabled?: boolean
  layout?: 'vertical' | 'horizontal'
}

const {
  contextType,
  enabled = true,
  layout = 'horizontal'
} = defineProps<AssociationSelectionSectionProps>()

const selections = defineModel<AssociationSelections>('selections', { default: () => ({}) })

const { t } = useI18n()
const selectableContextTypes = computed(() => getAssociableContextTypes(contextType).map(type => ({ type })))

const activeContextType = ref<EAssociationContextType>(selectableContextTypes.value[0]!.type)

const activeAssociations = computed<Association[]>(() => selections.value[activeContextType.value] ?? [])

const allSelectedAssociations = computed<Association[]>(() => {
  return Object.entries(selections.value)
    .map(([contextType, associations]) => associations
      .map(association => ({ ...association, contextType: (association.contextType ?? contextType as EAssociationContextType | undefined) })))
    .flat()
})

const {
  searchQuery,
  searchFilter,
  isFilterable,
  associations,
  isLoading: isSearchLoading
} = useAssociationSearch({
  contextType,
  associatedContextType: activeContextType,
  selectedIds: () => activeAssociations.value.map(({ id }) => id),
  enabled: () => enabled
})

function toAutocompleteOption (association: Association): SearchAssociationOption {
  return {
    value: association.id,
    label: association.title,
    description: association.description,
    disabled: association.disabled,
    disabledTooltip: association.disabledTooltip,
    childIndex: association.childIndex,
    contextType: association.contextType,
  }
}

function toAssociation (option: SearchAssociationOption): Association {
  return {
    id: option.value.toString(),
    title: option.label,
    description: option.description,
    disabled: option.disabled ?? false,
    childIndex: option.childIndex,
    contextType: option.contextType
  }
}

const autocompleteOptions = computed<SearchAssociationOption[]>(() => associations.value.map(toAutocompleteOption))
const autocompleteSelectedOptions = computed<SearchAssociationOption[]>({
  get: () => activeAssociations.value.map(toAutocompleteOption),
  set: (options) => {
    selections.value = {
      ...selections.value,
      [activeContextType.value]: options.map(toAssociation)
    }
  }
})
const searchPlaceholder = computed(() => isFilterable.value
  ? t(`student.associations.contextTypes.${activeContextType.value}.searchFilters.${searchFilter.value}.searchPlaceholder`)
  : t(`student.associations.contextTypes.${activeContextType.value}.searchPlaceholder`))

function onDeleteItem (itemId: string) {
  selections.value = {
    ...Object.fromEntries(
      Object.entries(selections.value)
        .map(([key, value]) => [key, value?.filter(({ id }) => id !== itemId)])
    ),
  }
}

watch(activeContextType, () => {
  searchQuery.value = ''
})
</script>

<template>
  <div
    v-if="selectableContextTypes.length > 0"
    class="association-selection-section"
    data-testid="associate-elements-drawer-section"
  >
    <SearchAssociationLayout
      v-model="autocompleteSelectedOptions"
      v-model:search="searchQuery"
      :options="autocompleteOptions"
      :items="allSelectedAssociations"
      :input-options="{ placeholder: searchPlaceholder }"
      :loading="isSearchLoading"
      :layout="layout"
      @delete="onDeleteItem"
    >
      <template #beforeSearch>
        <div class="av-col av-row--md av-gap-xs av-align-end">
          <AssociationContextTypeSelect
            v-model="activeContextType"
            :context-types="selectableContextTypes"
            data-testid="associate-elements-type-select"
          />
          <AssociationSearchFilterSelect
            v-if="isFilterable"
            v-model="searchFilter"
            :context-type="activeContextType"
            :label="t('student.associations.sections.AssociationSelectionSection.filterLabel')"
            :label-visible="false"
            data-testid="associate-elements-filter-select"
          />
        </div>
      </template>
    </SearchAssociationLayout>
  </div>
</template>
