<script lang="ts" setup>
import type { InstitutionsTableRow, InstitutionsTableVisibleColumns } from '#shared/ui/components/dataDisplay/InstitutionsTable/InstitutionsTable.types'
import type { AvTableColumn } from '@avenirs-esr/avenirs-dsav'
import { EInstitutionType, useFindAllInstitutions } from '#shared/api/avenir-esr/index'
import InstitutionName from '#shared/ui/components/base/InstitutionName/InstitutionName.vue'
import QuerySuspense from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.vue'
import { AvCard, AvTable, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

export interface InstitutionsTableProps {
  isPrimary?: boolean
  baseRouteName?: string
}

const { isPrimary = false, baseRouteName = undefined } = defineProps<InstitutionsTableProps>()

const { t } = useI18n()
const { isMobile } = useAvBreakpoints()

const type = ref<EInstitutionType | undefined>(isPrimary ? EInstitutionType.PRIMARY : undefined)

const { data, isLoading, error } = useFindAllInstitutions({ type: type.value })

const institutions = computed(() => data.value ?? [])

const i18nKey = 'global.components.dataDisplay.InstitutionsTable'

const rows = computed<InstitutionsTableRow[]>(() => institutions.value)
const WIDTH_MAP: Record<keyof InstitutionsTableVisibleColumns, string | undefined> = {
  name: '75%',
  uai: '25%',
}
const columns = computed<AvTableColumn<InstitutionsTableRow>[]>(() => {
  return (['name', 'uai'] as const).map(key => ({
    key,
    label: t(`${i18nKey}.columns.${key}`),
    width: WIDTH_MAP[key]
  }))
})
</script>

<template>
  <QuerySuspense
    :is-loading="isLoading"
    :error="error"
    :is-empty="institutions.length === 0"
  >
    <div
      v-if="isMobile"
      class="av-col av-gap-sm"
      data-testid="institutions-cards-container"
    >
      <AvCard
        v-for="row in rows"
        :key="row.id"
        data-testid="institutions-card"
        :data-institution-id="row.id"
      >
        <div class="av-col av-gap-xs">
          <InstitutionName
            :id="row.id"
            :name="row.name"
            :base-route-name="baseRouteName"
          />
          <span
            class="b2-regular"
            data-testid="institutions-table-uai-cell"
          >
            {{ row.uai }}
          </span>
        </div>
      </AvCard>
    </div>
    <AvTable
      v-else
      :rows="rows"
      :columns="columns"
      row-key="id"
      data-testid="institutions-table"
    >
      <template #cell(name)="{ row }">
        <InstitutionName
          :id="row.id"
          :name="row.name"
          :base-route-name="baseRouteName"
        />
      </template>
      <template #cell(uai)="{ row }">
        <span
          class="b2-regular"
          data-testid="institutions-table-uai-cell"
        >
          {{ row.uai }}
        </span>
      </template>
    </AvTable>
  </QuerySuspense>
</template>
