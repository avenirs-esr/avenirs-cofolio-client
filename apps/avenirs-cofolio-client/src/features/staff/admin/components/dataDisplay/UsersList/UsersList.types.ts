import type { UserInfoType } from '@avenirs-esr/shared'
import type { EUserCategory, ExternalUserAffiliationOverviewDTO, GroupOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'

export interface UsersListRow extends Pick<ExternalUserAffiliationOverviewDTO, 'id' | 'institutions'> {
  user: UserInfoType
  formations?: GroupOverviewDTO[]
  groups?: GroupOverviewDTO[]
  categories?: EUserCategory[]
}
