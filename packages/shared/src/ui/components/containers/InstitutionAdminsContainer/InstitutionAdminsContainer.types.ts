import type { UserInfoType } from '#shared/ui/components/base/UserInfo/UserInfo.type'

export interface InstitutionAdministratorsTableRow {
  id: string
  user: UserInfoType
}

export type InstitutionAdministratorsTableVisibleColumns = Omit<InstitutionAdministratorsTableRow, 'id'>
