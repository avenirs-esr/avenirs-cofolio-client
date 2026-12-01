import type { ToolDTO } from '#shared/api/avenir-esr/index'
import type { BaseApiException } from '#shared/exceptions/index'
import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const ToolUpdateContainerStub = defineComponent({
  name: 'ToolUpdateContainer',
  props: {
    tool: {
      type: Object as PropType<ToolDTO | undefined>,
    },
    error: {
      type: Object as PropType<BaseApiException | null>,
    },
    isFetching: {
      type: Boolean,
    },
  },
  template: '<div data-testid="tool-update-container-stub" />',
})
