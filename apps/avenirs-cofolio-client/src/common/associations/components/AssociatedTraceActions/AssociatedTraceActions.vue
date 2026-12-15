<script setup lang="ts">
import type { BaseApiException } from '@avenirs-esr/shared'
import type { TraceDetailDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { AvButton, MDI_ICONS, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { useApiErrors } from '@avenirs-esr/shared'
import { useDownloadAttachment } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { downloadBlob } from '@/common/utils/download/download'
import { useToasterStore } from '@/store'

export interface AssociatedTraceActionsProps {
  trace: TraceDetailDTO
}

const { trace } = defineProps<AssociatedTraceActionsProps>()

const { t } = useI18n()
const { getErrorMessage } = useApiErrors()
const { addErrorMessage } = useToasterStore()
const { isMobile } = useAvBreakpoints()

const { mutate: mutateDownloadAttachment } = useDownloadAttachment()

function downloadAttachment () {
  if (!trace.attachment) {
    return
  }
  mutateDownloadAttachment(
    { traceId: trace.id },
    {
      onError: (error: BaseApiException) => {
        addErrorMessage({
          title: t('global.errors.download'),
          description: getErrorMessage(error)
        })
      },
      onSuccess: data => downloadBlob(data, trace.attachment?.fileName)
    }
  )
}
</script>

<template>
  <AvButton
    v-if="trace.attachment"
    :icon="MDI_ICONS.DOWNLOAD_OUTLINE"
    :label="t('global.buttons.download')"
    :icon-only="isMobile"
    data-testid="associated-trace-actions-download-button"
    @click.stop="downloadAttachment"
  />
  <AvButton
    v-else-if="trace.link"
    :label="t('global.buttons.access')"
    :href="trace.link"
    :icon-only="isMobile"
    data-testid="associated-trace-actions-link-button"
  />
</template>
