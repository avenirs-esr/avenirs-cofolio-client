import type { FileDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { PropType } from 'vue'

export const ActivityBannerStub = defineComponent({
  name: 'ActivityBanner',
  props: {
    banner: {
      type: Object as PropType<FileDTO>,
    },
  },
  template: `
    <div class="activity-banner-stub"></div>
  `
})
