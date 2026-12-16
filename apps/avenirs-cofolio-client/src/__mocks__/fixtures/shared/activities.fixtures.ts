import type { ActivityContentDTO, SubActivityOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'

export const ACTIVITY_ASSIGNED_WITH_SUB_ACTIVITIES_ID = 'activity-with-sub-activities'
export const ACTIVITY_ASSIGNED_WITH_SUBSCRIBED_SUB_ACTIVITIES_ID = 'activity-with-subscribed-sub-activities'

export const mockedActivityContentEmptyTargets: Pick<ActivityContentDTO, 'targetInstitutions' | 'targetGroups'> = {
  targetInstitutions: {
    resolved: [],
    unresolved: [],
  },
  targetGroups: {
    resolved: [],
    unresolved: [],
  },
}

export const mockedSubActivitiesOverviewDTO: SubActivityOverviewDTO[] = [
  { id: 'sub-activity-1', title: 'Analyser la situation', publishable: true },
  { id: 'sub-activity-2', title: 'Mettre en œuvre une solution', publishable: true },
  { id: 'sub-activity-3', title: 'Évaluer les résultats', publishable: true },
]

export const mockedSubActivitiesOverviewDTOWithUnpublishable: SubActivityOverviewDTO[] = [
  ...mockedSubActivitiesOverviewDTO,
  { id: 'sub-activity-4', title: 'Présenter le bilan', publishable: false },
]

export const mockedSubActivitiesOverviewDTOWithPeriod: SubActivityOverviewDTO[] = [
  ...mockedSubActivitiesOverviewDTO,
  { id: 'sub-activity-5', title: 'Rédiger la synthèse', startDate: '2026-03-02', endDate: '2026-03-20', publishable: true },
]
