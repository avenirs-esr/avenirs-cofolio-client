export const SearchAssociationLayoutStub = defineComponent({
  name: 'SearchAssociationLayout',
  props: {
    modelValue: {
      type: Array,
      default: () => [],
    },
    search: {
      type: String,
      default: '',
    },
    options: {
      type: Array,
      default: () => [],
    },
    items: {
      type: Array,
      default: () => [],
    },
    inputOptions: {
      type: Object,
      default: undefined,
    },
    getOptionKey: {
      type: Function,
      default: undefined,
    },
    getOptionLabel: {
      type: Function,
      default: undefined,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    layout: {
      type: String,
      default: 'horizontal',
    },
  },
  emits: [
    'update:modelValue',
    'update:search',
    'clear',
    'clearSelection',
    'loadMore',
    'delete',
  ],
  template: `
    <div data-testid="search-association-layout-stub">
      <div data-testid="search-association-layout-before-search-stub">
        <slot name="beforeSearch" />
      </div>

      <div data-testid="search-association-layout-autocomplete-stub" />

      <div data-testid="search-association-layout-selected-stub">
        {{ items?.length ?? 0 }}
      </div>

      <div
        v-for="item in items"
        :key="item.id"
        data-testid="search-association-layout-selected-item-stub"
      >
        <span>{{ item.title }}</span>
        <span v-if="item.description">{{ item.description }}</span>
      </div>
    </div>
  `,
})
