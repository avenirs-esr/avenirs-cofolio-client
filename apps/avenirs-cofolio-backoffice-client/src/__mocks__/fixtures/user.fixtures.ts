import type { QuickLinksDTO } from '@avenirs-esr/shared/api/avenir-esr'

export const mockedStaffQuickLinks: QuickLinksDTO = {
  userId: crypto.randomUUID(),
  firstname: 'Alice',
  lastname: 'Martin',
  hasUnseenNotification: true,
  unreadNotifications: 10,
  notificationEnabled: true
}
