<script setup lang="ts">
import type { DetailedAssociatedElement } from '@/common/associations/types/associations.types'
import { Drawer } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { DeclaredSkillDetails } from '@/features/student/declaredSkills'
import DeclaredExperienceDetails from '@/features/student/personalCareer/views/DeclaredExperienceView/components/DeclaredExperienceDetails/DeclaredExperienceDetails.vue'
import { StudentTraceDetails } from '@/features/student/traces'

export interface AssociatedElementDetailsDrawerProps {
  associatedElement: DetailedAssociatedElement
}

const { associatedElement } = defineProps<AssociatedElementDetailsDrawerProps>()

const emit = defineEmits<{
  (event: 'close'): void
}>()

const { t } = useI18n()

const detailsDisplayProps = {
  hideValorizedBadge: true,
  disableRowLayout: true,
}

const currentComponentDefinition = computed(() => {
  switch (associatedElement.type) {
    case EAssociationContextType.TRACE:
      return {
        component: StudentTraceDetails,
        props: {
          trace: associatedElement.data,
          ...detailsDisplayProps,
        },
      }
    case EAssociationContextType.DECLARED_SKILL:
      return {
        component: DeclaredSkillDetails,
        props: {
          declaredSkillProgressDetails: associatedElement.data,
          ...detailsDisplayProps
        },
      }
    case EAssociationContextType.DECLARED_EXPERIENCE:
      return {
        component: DeclaredExperienceDetails,
        props: {
          declaredExperienceDetails: associatedElement.data,
          ...detailsDisplayProps
        },
      }
    default:
      return {
        component: 'div',
        props: {},
      }
  }
})

const title = computed<string>(() => {
  switch (associatedElement.type) {
    case EAssociationContextType.TRACE:
      return t('global.associations.components.AssociatedElementDetailsDrawer.traceTitle', { traceTitle: associatedElement.data.title })
    case EAssociationContextType.DECLARED_SKILL:
      return t('global.associations.components.AssociatedElementDetailsDrawer.declaredSkillTitle', { declaredSkillTitle: associatedElement.data.title })
    case EAssociationContextType.DECLARED_EXPERIENCE:
      return t('global.associations.components.AssociatedElementDetailsDrawer.declaredExperienceTitle', { declaredExperienceTitle: associatedElement.data.title })
    default:
      return ''
  }
})

const show = computed(() => currentComponentDefinition.value.component !== 'div')

function handleClose () {
  emit('close')
}
</script>

<template>
  <Drawer
    :show="show"
    :aria-label="t('global.associations.components.AssociatedElementDetailsDrawer.drawerLabel')"
    :confirm-cancel-props="{ cancelLabel: t('global.buttons.exit') }"
    close-on-click-outside
    @close="handleClose"
  >
    <div class="av-col av-gap-md">
      <span
        class="n6 av-text-text1 av-wrap-anywhere"
        data-testid="associated-element-details-drawer-title"
      >
        {{ title }}
      </span>

      <component
        :is="currentComponentDefinition.component"
        v-bind="currentComponentDefinition.props"
      />
    </div>
  </Drawer>
</template>
