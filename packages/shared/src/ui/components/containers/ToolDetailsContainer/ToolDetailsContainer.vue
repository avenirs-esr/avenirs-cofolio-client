<script lang="ts" setup>
import { useGetLocalTool, useGetNationalTool } from '#shared/api/avenir-esr/index'
import CreationUpdateDateDetails from '#shared/ui/components/base/CreationUpdateDateDetails/CreationUpdateDateDetails.vue'
import ToolBanner from '#shared/ui/components/base/ToolBanner/ToolBanner.vue'
import ToolInstitution from '#shared/ui/components/base/ToolInstitution/ToolInstitution.vue'
import QuerySuspense from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.vue'
import ToolDescriptionTextarea from '#shared/ui/components/interactions/inputs/ToolDescriptionTextarea/ToolDescriptionTextarea.vue'
import ToolNameInput from '#shared/ui/components/interactions/inputs/ToolNameInput/ToolNameInput.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export interface ToolDetailsContainerProps {
  id: string
  isNational: boolean
}

const { id, isNational } = defineProps<ToolDetailsContainerProps>()

const { t } = useI18n()

const toolId = computed(() => id)
const national = computed(() => isNational)

const {
  data: nationalTool,
  isFetching: isFetchingNationalTool,
  error: nationalToolError
} = useGetNationalTool(toolId, { query: { enabled: national } })
const {
  data: localTool,
  isFetching: isFetchingLocalTool,
  error: localToolError
} = useGetLocalTool(toolId, { query: { enabled: computed(() => !isNational) } })

const tool = computed(() => (national.value ? nationalTool.value : localTool.value))
const isFetching = computed(() => (national.value ? isFetchingNationalTool.value : isFetchingLocalTool.value))
const error = computed(() => (national.value ? nationalToolError.value : localToolError.value))

const i18nKey = 'global.components.containers.ToolDetailsContainer.labels'
</script>

<template>
  <QuerySuspense
    :error="error"
    :is-loading="isFetching"
  >
    <div class="av-col av-gap-md">
      <div class="av-row av-align-center av-justify-center">
        <div class="banner-container">
          <ToolBanner :banner-id="tool?.banner?.id" />
        </div>
      </div>

      <div class="av-col av-row--md av-gap-md">
        <div class="av-col av-gap-sm av-flex-fill">
          <ToolNameInput
            :model-value="tool?.name"
            disabled
          />
          <ToolInstitution
            v-if="tool"
            :tool="tool"
            typography-class="b2-regular"
          />
          <div class="av-col">
            <label
              id="tool-link-label"
              class="av-label"
            >
              <span class="b2-light">{{ t(`${i18nKey}.url`) }}</span>
            </label>
            <a
              target="_blank"
              rel="noopener noreferrer"
              :href="tool?.url"
              class="av-link av-wrap-anywhere"
              aria-labelledby="tool-link-label"
            >
              {{ tool?.url }}
            </a>
          </div>
        </div>
        <div class="av-col av-gap-sm av-flex-fill">
          <ToolDescriptionTextarea
            :model-value="tool?.description"
            disabled
          />
          <div class="av-row av-justify-end">
            <CreationUpdateDateDetails
              :created-at="tool?.createdAt"
              :updated-at="tool?.updatedAt"
              has-feminine-label
            />
          </div>
        </div>
      </div>
    </div>
  </QuerySuspense>
</template>

<style lang="scss" scoped>
@use '@avenirs-esr/avenirs-dsav/mixins' as dsav;

.banner-container {
  width: 75%;

  @include dsav.max-width(md) {
    width: 100%;
  }
}

:deep(textarea) {
  resize: none !important;
}
</style>
