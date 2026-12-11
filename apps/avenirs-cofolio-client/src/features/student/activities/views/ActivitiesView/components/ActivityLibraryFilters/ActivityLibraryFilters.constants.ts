import { EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'

export const FILTERABLE_STATUSES = Object.values(EDeclaredActivityStatus)
  .filter(status => status !== EDeclaredActivityStatus.CONSULTED)
