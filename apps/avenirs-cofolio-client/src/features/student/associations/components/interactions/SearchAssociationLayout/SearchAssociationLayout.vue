<script setup lang="ts" generic="T extends SearchAssociationOption, U extends IdTitle = IdTitle">
import type { AvInputProps } from '@avenirs-esr/avenirs-dsav'
import type { IdTitle } from '@avenirs-esr/shared'
import type { SearchAssociationOption } from '@/features/student/associations/types/associations.types'
import { AvListItem, MDI_ICONS, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import Autocomplete from '@/common/components/interaction/selects/Autocomplete/Autocomplete.vue'
import SelectedAssociateItemsContainer
  from '@/features/student/associations/components/cards/SelectedAssociateItemsContainer/SelectedAssociateItemsContainer.vue'

export interface SearchAssociationLayoutProps<T extends SearchAssociationOption, U extends IdTitle = IdTitle> {
  options: T[]
  items: U[]
  inputOptions?: Omit<AvInputProps, 'id' | 'modelValue'>
  getOptionKey?: (option: T) => string | number
  getOptionLabel?: (option: T) => string
  loading?: boolean
  layout?: 'vertical' | 'horizontal'
}

const { layout = 'horizontal' } = defineProps<SearchAssociationLayoutProps<T, U>>()

const emit = defineEmits<{
  (e: 'delete', itemId: string): void
  (e: 'clear'): void
  (e: 'clearSelection'): void
  (e: 'loadMore'): void
}>()

defineSlots<{
  beforeSearch?: () => unknown
  selectedItem?: (props: { item: U }) => unknown
}>()

const selectedOptions = defineModel<T[]>({ default: () => [] })
const search = defineModel<string>('search', { default: '' })

const { isMobile } = useAvBreakpoints()
</script>

<template>
  <div
    class="search-association-layout av-col av-gap-sm"
    :class="{
      'av-row--md av-align-stretch--md': layout === 'horizontal',
      'search-association-layout--mobile': isMobile,
    }"
    data-testid="search-association-layout"
  >
    <div
      class="av-col av-gap-sm"
      :class="{
        'av-flex-fill': layout === 'horizontal',
      }"
      data-testid="search-association-layout-search"
    >
      <slot name="beforeSearch" />

      <Autocomplete
        v-model="selectedOptions"
        v-model:search="search"
        :options="options"
        :input-options="inputOptions"
        :get-option-key="getOptionKey"
        :get-option-label="getOptionLabel"
        :multi-select="true"
        :show-selected-section="false"
        :display-selection-in-input="false"
        :loading="loading"
        :dropdown-class="isMobile ? 'search-association-layout__mobile-dropdown' : undefined"
        server-side-filtering
        @clear="emit('clear')"
        @clear-selection="emit('clearSelection')"
        @load-more="emit('loadMore')"
      >
        <template #item="{ option, isSelected, toggle }">
          <AvListItem
            :class="{ 'av-pl-md search-association-layout__child-option': option.childIndex }"
            :index="option.childIndex"
            :title="getOptionLabel ? getOptionLabel(option) : option.label"
            :title-max-lines="2"
            enable-tooltip
            :icon="isSelected ? MDI_ICONS.CHECK : undefined"
            :selected="isSelected"
            :disabled="option.disabled"
            :disabled-tooltip="option.disabledTooltip"
            data-testid="search-association-layout-option"
            @click="toggle"
          >
            <div
              v-if="option.description"
              class="av-row av-ellipsis-container"
            >
              <span class="caption-light av-ellipsis">{{ option.description }}</span>
            </div>
          </AvListItem>
        </template>
      </Autocomplete>
    </div>

    <div
      class="av-flex-fill av-ellipsis-container av-col av-gap-sm"
      data-testid="search-association-layout-selected"
    >
      <SelectedAssociateItemsContainer
        :items="items"
        @delete="emit('delete', $event)"
      >
        <template #item="{ item }">
          <slot
            name="selectedItem"
            :item="item"
          />
        </template>
      </SelectedAssociateItemsContainer>
    </div>
  </div>
</template>

<style scoped lang="scss">
.search-association-layout {
  height: 32rem;

  &--mobile {
    height: auto;
  }
}

:deep(.search-association-layout__mobile-dropdown) {
  position: static !important;
}

:deep(.search-association-layout__child-option .av-list-item__icon) {
  order: -1;
}

:deep(.av-list-item__content) {
  min-width: 0;
}
</style>
