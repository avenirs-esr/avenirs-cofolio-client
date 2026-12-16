<script setup lang="ts">
import { InstitutionsTable, PageTitle } from '@avenirs-esr/shared'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants'

const { t } = useI18n()

const i18nKey = 'institutions.views.PrimaryInstitutionsView'
</script>

<template>
  <PageTitle :title="t(`${i18nKey}.title`)" />
  <InstitutionsTable
    is-primary
    :base-route-name="ROUTES.PRIMARY_INSTITUTION_DETAILS.name"
  />
</template>
