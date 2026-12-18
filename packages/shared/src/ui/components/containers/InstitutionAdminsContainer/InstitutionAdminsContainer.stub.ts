import type { PendingInstitutionAdministratorUser } from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.types'
import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const InstitutionAdminsContainerStub = defineComponent({
  name: 'InstitutionAdminsContainer',
  props: {
    id: {
      type: String,
      required: true,
    },
    editMode: Boolean,
    pendingAdmins: {
      type: Array as PropType<PendingInstitutionAdministratorUser[]>,
      default: () => [],
    },
  },
  emits: ['update:pendingAdmins'],
  template: '<div data-testid="institution-admins-container"></div>'
})
