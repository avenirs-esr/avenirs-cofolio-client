import { testRoute } from '@avenirs-esr/shared/test-utils/unit'
import { ROUTES } from '@/common/constants'
import {
  staffAdminGroupRoute,
  staffAdminGroupsRoute,
  staffAdminGroupUserRoute,
  staffAdminSkillsRoute,
  staffAdminToolLocalRoute,
  staffAdminToolNationalRoute,
  staffAdminToolRegionalRoute,
  staffAdminToolsRoute,
  staffAdminToolUpdateLocalRoute,
  staffAdminToolUpdateRegionalRoute,
  staffAdminUserRoute,
  staffAdminUsersRoute,
} from '@/features/staff/admin/routes'
import AdminInstitutionGroupsView from '@/features/staff/admin/views/AdminInstitutionGroupsView/AdminInstitutionGroupsView.vue'
import AdminInstitutionSkillsView from '@/features/staff/admin/views/AdminInstitutionSkillsView/AdminInstitutionSkillsView.vue'
import AdminInstitutionUsersView from '@/features/staff/admin/views/AdminInstitutionUsersView/AdminInstitutionUsersView.vue'
import AdminToolDetailsView from '@/features/staff/admin/views/AdminToolDetailsView/AdminToolDetailsView.vue'
import AdminToolsView from '@/features/staff/admin/views/AdminToolsView/AdminToolsView.vue'
import AdminToolUpdateView from '@/features/staff/admin/views/AdminToolUpdateView/AdminToolUpdateView.vue'
import InstitutionGroupDetailedView from '@/features/staff/admin/views/InstitutionGroupDetailedView/InstitutionGroupDetailedView.vue'
import InstitutionUserDetailedView from '@/features/staff/admin/views/InstitutionUserDetailedView/InstitutionUserDetailedView.vue'

testRoute(
  staffAdminGroupRoute,
  ROUTES.STAFF.ADMIN.GROUP.DEFAULT,
  InstitutionGroupDetailedView,
)

testRoute(
  staffAdminGroupsRoute,
  ROUTES.STAFF.ADMIN.GROUPS,
  AdminInstitutionGroupsView,
)

testRoute(
  staffAdminGroupUserRoute,
  ROUTES.STAFF.ADMIN.GROUP.USER,
  InstitutionUserDetailedView,
)

testRoute(
  staffAdminSkillsRoute,
  ROUTES.STAFF.ADMIN.SKILLS,
  AdminInstitutionSkillsView,
)

testRoute(
  staffAdminUserRoute,
  ROUTES.STAFF.ADMIN.USER,
  InstitutionUserDetailedView,
)

testRoute(
  staffAdminUsersRoute,
  ROUTES.STAFF.ADMIN.USERS,
  AdminInstitutionUsersView,
)

testRoute(
  staffAdminToolLocalRoute,
  ROUTES.STAFF.ADMIN.TOOL.LOCAL,
  AdminToolDetailsView,
)

testRoute(
  staffAdminToolNationalRoute,
  ROUTES.STAFF.ADMIN.TOOL.NATIONAL,
  AdminToolDetailsView,
)

testRoute(
  staffAdminToolRegionalRoute,
  ROUTES.STAFF.ADMIN.TOOL.REGIONAL,
  AdminToolDetailsView,
)

testRoute(
  staffAdminToolUpdateLocalRoute,
  ROUTES.STAFF.ADMIN.TOOL.UPDATE.LOCAL,
  AdminToolUpdateView,
)

testRoute(
  staffAdminToolUpdateRegionalRoute,
  ROUTES.STAFF.ADMIN.TOOL.UPDATE.REGIONAL,
  AdminToolUpdateView,
)

testRoute(
  staffAdminToolsRoute,
  ROUTES.STAFF.ADMIN.TOOLS,
  AdminToolsView,
)
