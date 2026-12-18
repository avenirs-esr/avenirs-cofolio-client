import type { InstitutionAdministratorUserDTO } from '#shared/api/avenir-esr'
import type { UserInfoType } from '#shared/ui/components/base/UserInfo/UserInfo.type'

export enum PendingAdminStatus {
  ADD = 'ADD',
  NONE = 'NONE'
}

export interface InstitutionAdministratorsTableRow {
  id: string
  user: UserInfoType
  status?: PendingAdminStatus
  actions?: boolean
}

export type InstitutionAdministratorsTableVisibleColumns = Omit<InstitutionAdministratorsTableRow, 'id'>

export interface PendingInstitutionAdministratorUser extends InstitutionAdministratorUserDTO {
  status: PendingAdminStatus
}
