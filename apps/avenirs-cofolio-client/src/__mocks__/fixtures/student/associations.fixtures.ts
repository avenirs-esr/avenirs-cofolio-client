import type { AssociationLimitDTO, AssociationsDTO, AssociationSearchResultDTO, DeclaredActivityAssociationDTO, DeclaredExperienceAssociationDTO, DeclaredProgramAssociationDTO, PagedResponseAssociationSearchResultDTO, SearchForAssociationParams, SkillProgressAssociationDTO, TraceAssociationDTO, TraceOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import {
  EActivityThematic,
  EAssociationContextType,
  EDeclaredActivityStatus,
  EExperienceType,
  ESkillLevel,
  ESkillReferentialType,
  ETraceAuthorType
} from '@avenirs-esr/shared/api/avenir-esr'
import { ACTIVITY_ASSIGNED_WITH_SUB_ACTIVITIES_ID, ACTIVITY_ASSIGNED_WITH_SUBSCRIBED_SUB_ACTIVITIES_ID, mockedSubActivitiesOverviewDTO, mockedSubActivitiesOverviewDTOWithPeriod } from '@/__mocks__/fixtures/shared/activities.fixtures'
import { DECLARED_ACTIVITY_WITH_SUB_ACTIVITIES_ID, DECLARED_ACTIVITY_WITH_SUBSCRIBED_SUB_ACTIVITIES_ID } from '@/__mocks__/fixtures/student/activities.fixtures'
import { createMockedDeclaredExperiences } from '@/__mocks__/fixtures/student/declaredExperiences.fixtures'
import { createMockedDeclaredPrograms } from '@/__mocks__/fixtures/student/declaredPrograms.fixtures'
import { mockedTraceOverview } from '@/__mocks__/fixtures/student/traces.fixtures'

export const mockedEmptyAssociations: AssociationsDTO = {
  traceAssociations: [],
  declaredActivityAssociations: [],
  skillProgressAssociations: [],
  declaredExperienceAssociations: [],
  declaredProgramAssociations: []
}

export function createMockedTraceAssociations (traceCount: number, idsToAssociate?: string[]): TraceAssociationDTO[] {
  return Array.from({ length: traceCount }, (_, index) => ({
    associationId: `association-${index + 1}`,
    trace: {
      id: idsToAssociate?.[index] ?? `trace-${index + 1}`,
      title: `Trace #${index + 1} associée à l\'activité`,
      authorType: (index + 1) % 2 === 0 ? ETraceAuthorType.COLLECTIVE : ETraceAuthorType.PERSONAL,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  }))
}

export function createMockedDeclaredActivityAssociation (
  overrides: Partial<DeclaredActivityAssociationDTO['declaredActivity']> & { associationId: string }
): DeclaredActivityAssociationDTO {
  const { associationId, ...declaredActivityOverrides } = overrides

  return {
    associationId,
    declaredActivity: {
      id: `activity-${associationId}`,
      activityId: `activity-${associationId}`,
      title: `Activity ${associationId}`,
      thematic: EActivityThematic.SELF_KNOWLEDGE,
      summary: 'summary',
      description: 'description',
      status: EDeclaredActivityStatus.SUBSCRIBED,
      ...declaredActivityOverrides
    },
    subAssociations: [],
  }
}

export function createMockedDeclaredActivityAssociations (count: number): DeclaredActivityAssociationDTO[] {
  return Array.from({ length: count }, (_, index) => ({
    associationId: `declared-activity-association-${index + 1}`,
    declaredActivity: {
      id: `declared-activity-${index + 1}`,
      activityId: `activity-${index + 1}`,
      title: `Activité déclarée associée ${index + 1}`,
      thematic: EActivityThematic.TRANSVERSAL,
      summary: `Résumé de l'activité déclarée ${index + 1}`,
      description: `<h3>Description de l'activité déclarée ${index + 1}</h3><p>Voici une description détaillée de l'activité déclarée associée ${index + 1}.</p>`,
      status: EDeclaredActivityStatus.IN_PROGRESS,
      startDate: '2026-01-01',
      endDate: '2026-06-30',
      updatedAt: '2026-01-01T00:00:00Z'
    },
    subAssociations: [],
  }))
}

export function createMockedDeclaredActivityAssociationThroughSubActivity (subAssociationId: string): DeclaredActivityAssociationDTO {
  const { declaredActivity } = createMockedDeclaredActivityAssociation({ associationId: subAssociationId })

  return {
    associationId: undefined,
    declaredActivity,
    subAssociations: [{
      associationId: subAssociationId,
      subDeclaredActivity: {
        id: `sub-declared-activity-${subAssociationId}`,
        activityId: `sub-activity-${subAssociationId}`,
        title: `Sub-activity ${subAssociationId}`,
        status: declaredActivity.status,
      },
    }],
  }
}

export function createMockedDeclaredSkillAssociations (count: number): SkillProgressAssociationDTO[] {
  return Array.from({ length: count }, (_, index) => ({
    associationId: `association-id-${index}`,
    skillProgress: {
      id: `declared-skill-id-${index}`,
      skillId: `declared-skill-id-${index}`,
      title: `Declared skill ${index + 1}`,
      pathSegments: ['first', 'second', 'third'],
      type: ESkillReferentialType.ROME4,
      level: ESkillLevel.BEGINNER,
      reflection: `Description for declared skill ${index + 1}`,
      valorized: false,
      associationsCount: { traceAssociationsCount: 0, declaredActivityAssociationsCount: 0 }
    }
  }))
}

export function createMockedDeclaredExperienceAssociations (count: number): DeclaredExperienceAssociationDTO[] {
  return createMockedDeclaredExperiences(count).map((declaredExperience, index) => ({
    associationId: `declared-experience-association-${index + 1}`,
    declaredExperience
  }))
}

export function createMockedDeclaredProgramAssociations (count: number): DeclaredProgramAssociationDTO[] {
  return createMockedDeclaredPrograms(count).map((declaredProgram, index) => ({
    associationId: `declared-program-association-${index + 1}`,
    declaredProgram
  }))
}

export const mockedTraceDeclaredSkillAssociations: SkillProgressAssociationDTO[] = [
  {
    associationId: 'id-1-1',
    skillProgress: {
      id: 'declared-1',
      skillId: 'declared-1',
      title: 'Gestion de projet agile',
      level: ESkillLevel.ADVANCED,
      pathSegments: ['Management', 'Gestion de projet'],
      type: ESkillReferentialType.ROME4,
      valorized: false,
      associationsCount: { traceAssociationsCount: 0, declaredActivityAssociationsCount: 0 }
    }
  },
  {
    associationId: 'id-1-2',
    skillProgress: {
      id: 'declared-2',
      skillId: 'declared-2',
      title: 'Communication interpersonnelle',
      level: ESkillLevel.COMPETENT,
      pathSegments: ['Soft Skills', 'Communication'],
      type: ESkillReferentialType.ROME4,
      valorized: false,
      associationsCount: { traceAssociationsCount: 0, declaredActivityAssociationsCount: 0 }
    }
  },
  {
    associationId: 'id-1-3',
    skillProgress: {
      id: 'declared-3',
      skillId: 'declared-3',
      title: 'Analyse de données',
      level: ESkillLevel.EXPERT,
      pathSegments: ['Technique', 'Data Science'],
      type: ESkillReferentialType.ROME4,
      valorized: false,
      associationsCount: { traceAssociationsCount: 0, declaredActivityAssociationsCount: 0 }
    }
  }
]

export const mockedTraceDeclaredActivityAssociations: DeclaredActivityAssociationDTO[] = [
  {
    associationId: 'id-2-1',
    declaredActivity: {
      id: 'c1c9f6d2-6c2b-4a5e-9c4f-8e2a6b1d3f01',
      activityId: '2a9f6c4d-8b1e-4d33-9c7a-5e2b8f1c6d77',
      title: 'Définir ses valeurs',
      thematic: EActivityThematic.SELF_KNOWLEDGE,
      status: EDeclaredActivityStatus.IN_PROGRESS,
      summary: 'Activité faisant partie de la catégorie Connaissance de soi. Elle permet à l\'apprenant(e) d\'identifier les valeurs essentielles qui orientent ses choix et d\'analyser la manière dont elles se traduisent dans ses comportements quotidiens. Cette réflexion constitue une base structurante pour construire un projet personnel et professionnel cohérent.',
      description: '<h3>Objectifs</h3><ul><li>Identifier les valeurs qui guident les choix de l\'apprenant(e)</li><li>Analyser comment ces valeurs se manifestent dans les comportements quotidiens</li><li>Utiliser cette connaissance de soi pour construire un projet personnel et professionnel cohérent</li></ul>',
      startDate: '2025-01-10',
      endDate: '2025-01-20',
    },
    subAssociations: [],
  },
  {
    associationId: 'id-2-2',
    declaredActivity: {
      id: '7f3a2b91-3d44-4c6a-8a9e-2b6d5f1c0a22',
      activityId: '7b3d4e91-6f2a-4c88-9a1e-5d3f7b2c8e44',
      title: 'Explorer ses pistes d\'orientation',
      thematic: EActivityThematic.FUTURE_PLANS,
      status: EDeclaredActivityStatus.SUBSCRIBED,
      summary: 'Activité centrée sur l\'exploration des futurs possibles. L\'apprenant(e) identifie différents domaines professionnels susceptibles de correspondre à son profil et analyse les conditions d\'accès, les environnements de travail et les perspectives d\'évolution associées.',
      description: '<h3>Objectifs</h3><ul><li>Identifier différents domaines professionnels correspondant au profil de l\'apprenant(e)</li><li>Analyser les conditions d\'accès, les environnements de travail et les perspectives d\'évolution associées à ces domaines</li><li>Utiliser ces informations pour affiner son projet professionnel</li></ul>',
    },
    subAssociations: [],
  },
  {
    associationId: 'id-2-3',
    declaredActivity: {
      id: '3e8b1f4a-2c6d-4f9e-8a1b-6d4c2e9f7a10',
      activityId: '9c2e7a4b-1d5f-4b8e-a3c6-7f1e2d9b4c58',
      title: 'Construire son portfolio',
      thematic: EActivityThematic.TRANSVERSAL,
      status: EDeclaredActivityStatus.IN_PROGRESS,
      summary: 'Activité transversale qui accompagne l\'apprenant(e) dans la constitution de son portfolio : rassembler ses productions, les mettre en valeur et présenter son parcours.',
      description: '<h3>Objectifs</h3><ul><li>Rassembler les productions significatives de son parcours</li><li>Rédiger une présentation de soi</li></ul>',
    },
    subAssociations: [
      {
        associationId: 'id-2-3-1',
        subDeclaredActivity: {
          id: '5a1d8c3e-7b2f-4e6a-9d4c-1f8e3b7a2c65',
          activityId: '8f4b2e6d-3a7c-4d1e-b5f9-2c6a8e1d4b37',
          title: 'Rassembler ses productions',
          status: EDeclaredActivityStatus.IN_PROGRESS,
        },
      },
      {
        associationId: 'id-2-3-2',
        subDeclaredActivity: {
          id: '6b2e9d4f-8c3a-4f7b-a1e5-3d9f4c8b2a76',
          activityId: '1e7c3a9f-4b8d-4a2e-c6f1-5d3b9e7a1c48',
          title: 'Rédiger une présentation de soi',
          status: EDeclaredActivityStatus.IN_PROGRESS,
        },
      },
    ],
  },
  {
    associationId: undefined,
    declaredActivity: {
      id: '4d9c2a7e-1f6b-4c3d-8e2a-9b5f1d7c3e82',
      activityId: '2b8e5f1a-6d3c-4e9b-a7f2-4c1d8b6e3a95',
      title: 'Préparer un entretien',
      thematic: EActivityThematic.FUTURE_PLANS,
      status: EDeclaredActivityStatus.SUBSCRIBED,
      summary: 'Activité centrée sur la préparation des entretiens de stage, d\'alternance ou d\'emploi.',
      description: '<h3>Objectifs</h3><ul><li>Préparer sa présentation</li><li>S\'entraîner en conditions réelles</li></ul>',
    },
    subAssociations: [
      {
        associationId: 'id-2-4-1',
        subDeclaredActivity: {
          id: '7c3f1e5a-9d4b-4a8c-b2e6-6e1a5d9c4b17',
          activityId: '3c9f6a2b-7e4d-4b1f-8a3c-6d2e9f5b1a04',
          title: 'Simuler un entretien',
          status: EDeclaredActivityStatus.SUBSCRIBED,
        },
      },
    ],
  },
]

export const mockedTraceAssociations: AssociationsDTO = {
  ...mockedEmptyAssociations,
  declaredActivityAssociations: mockedTraceDeclaredActivityAssociations,
  skillProgressAssociations: mockedTraceDeclaredSkillAssociations,
  declaredProgramAssociations: createMockedDeclaredProgramAssociations(2)
}

export const mockedDeclaredActivityAssociations: AssociationsDTO = {
  ...mockedEmptyAssociations,
  traceAssociations: createMockedTraceAssociations(6),
  skillProgressAssociations: createMockedDeclaredSkillAssociations(3)
}

export const mockedDeclaredSkillAssociations: AssociationsDTO = {
  ...mockedEmptyAssociations,
  traceAssociations: createMockedTraceAssociations(2),
  declaredActivityAssociations: createMockedDeclaredActivityAssociations(1),
  declaredExperienceAssociations: createMockedDeclaredExperienceAssociations(2),
  declaredProgramAssociations: createMockedDeclaredProgramAssociations(2)
}

export function createMockedDeclaredExperienceAssociationsDTO (traces: TraceOverviewDTO[] = mockedTraceOverview): AssociationsDTO {
  return {
    ...mockedEmptyAssociations,
    traceAssociations: traces.map((trace, index) => ({
      associationId: `declared-experience-trace-association-${index + 1}`,
      trace
    })),
    declaredProgramAssociations: createMockedDeclaredProgramAssociations(2)
  }
}

export const mockedDeclaredProgramAssociations: AssociationsDTO = {
  ...mockedEmptyAssociations,
  traceAssociations: createMockedTraceAssociations(2),
  declaredActivityAssociations: createMockedDeclaredActivityAssociations(1),
  skillProgressAssociations: createMockedDeclaredSkillAssociations(3),
  declaredExperienceAssociations: createMockedDeclaredExperienceAssociations(2)
}

export const mockedDeclaredActivityAssociationsWithSubActivities: DeclaredActivityAssociationDTO[] = [
  {
    associationId: 'portfolio-association',
    declaredActivity: {
      id: DECLARED_ACTIVITY_WITH_SUB_ACTIVITIES_ID,
      activityId: ACTIVITY_ASSIGNED_WITH_SUB_ACTIVITIES_ID,
      title: 'Construire son portfolio',
      thematic: EActivityThematic.TRANSVERSAL,
      status: EDeclaredActivityStatus.IN_PROGRESS,
      summary: 'Activité composée de plusieurs sous-activités.',
      description: '<p>Constituer progressivement son portfolio.</p>',
    },
    subAssociations: mockedSubActivitiesOverviewDTOWithPeriod.slice(0, 2).map(({ id, title }) => ({
      associationId: `portfolio-sub-association-${id}`,
      subDeclaredActivity: {
        id: `sub-declared-activity-${id}`,
        activityId: id,
        title,
        status: EDeclaredActivityStatus.IN_PROGRESS,
      },
    })),
  },
  {
    associationId: undefined,
    declaredActivity: {
      id: DECLARED_ACTIVITY_WITH_SUBSCRIBED_SUB_ACTIVITIES_ID,
      activityId: ACTIVITY_ASSIGNED_WITH_SUBSCRIBED_SUB_ACTIVITIES_ID,
      title: 'Préparer un entretien',
      thematic: EActivityThematic.FUTURE_PLANS,
      status: EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK,
      summary: 'Seules des sous-activités de cette activité sont associées.',
      description: '<p>Préparer sa présentation et s\'entraîner.</p>',
    },
    subAssociations: [{
      associationId: 'interview-sub-association-1',
      subDeclaredActivity: {
        id: `sub-declared-activity-${mockedSubActivitiesOverviewDTO[0].id}`,
        activityId: mockedSubActivitiesOverviewDTO[0].id,
        title: mockedSubActivitiesOverviewDTO[0].title,
        status: EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK,
      },
    }],
  },
  createMockedDeclaredActivityAssociation({ associationId: 'activity-without-sub-association' }),
]

export function createMockedAssociationsWithSubActivities (contextType: EAssociationContextType): AssociationsDTO {
  return {
    ...createMockedAssociations(contextType),
    declaredActivityAssociations: mockedDeclaredActivityAssociationsWithSubActivities,
  }
}

/**
 * Returns the mocked associations of an element of the given context type.
 */
export function createMockedAssociations (contextType: EAssociationContextType): AssociationsDTO {
  switch (contextType) {
    case EAssociationContextType.TRACE:
      return mockedTraceAssociations
    case EAssociationContextType.DECLARED_ACTIVITY:
      return mockedDeclaredActivityAssociations
    case EAssociationContextType.DECLARED_SKILL:
      return mockedDeclaredSkillAssociations
    case EAssociationContextType.DECLARED_EXPERIENCE:
      return createMockedDeclaredExperienceAssociationsDTO()
    case EAssociationContextType.DECLARED_PROGRAM:
      return mockedDeclaredProgramAssociations
    default:
      return mockedEmptyAssociations
  }
}

const MOCKED_DECLARED_ACTIVITY_TRACE_LIMIT = 8

export function createMockedAssociationLimits (contextType: EAssociationContextType, limitReached = false): AssociationLimitDTO[] {
  if (contextType !== EAssociationContextType.DECLARED_ACTIVITY) {
    return []
  }

  return [{
    associatedContextType: EAssociationContextType.TRACE,
    max: MOCKED_DECLARED_ACTIVITY_TRACE_LIMIT,
    remaining: limitReached
      ? 0
      : Math.max(0, MOCKED_DECLARED_ACTIVITY_TRACE_LIMIT - mockedDeclaredActivityAssociations.traceAssociations.length)
  }]
}

export const mockedActivitySearchResults: AssociationSearchResultDTO[] = [
  { id: 'activity-search-1', title: 'Définir ses valeurs', category: EActivityThematic.SELF_KNOWLEDGE, disabled: false, limitReached: false, children: [] },
  { id: 'activity-search-2', title: 'Explorer ses pistes d\'orientation', category: EActivityThematic.FUTURE_PLANS, disabled: false, limitReached: false, children: [] },
  { id: 'activity-search-3', title: 'Construire son projet professionnel', category: EActivityThematic.FUTURE_PLANS, disabled: true, limitReached: false, children: [] },
  { id: 'activity-search-4', title: 'Développer ses compétences transversales', category: EActivityThematic.TRANSVERSAL, disabled: true, limitReached: true, children: [] },
  {
    id: 'activity-search-5',
    title: 'Faire le bilan de ses valeurs',
    category: EActivityThematic.SELF_KNOWLEDGE,
    disabled: false,
    limitReached: false,
    children: [
      { id: 'sub-activity-search-1', title: 'Lister ses valeurs', disabled: false, limitReached: false, children: [] },
      { id: 'sub-activity-search-2', title: 'Hiérarchiser ses valeurs', disabled: true, limitReached: true, children: [] }
    ],
  }
]

export const mockedSkillSearchResults: AssociationSearchResultDTO[] = [
  { id: 'skill-search-1', title: 'Gestion de projet agile', category: ESkillReferentialType.ROME4, disabled: false, limitReached: false, children: [] },
  { id: 'skill-search-2', title: 'Communication interpersonnelle', category: ESkillReferentialType.XXI, disabled: false, limitReached: false, children: [] },
  { id: 'skill-search-3', title: 'Analyse de données', category: ESkillReferentialType.ROME4, disabled: true, limitReached: false, children: [] }
]

export const mockedExperienceSearchResults: AssociationSearchResultDTO[] = [
  { id: 'experience-search-1', title: 'Définir ses valeurs', category: EExperienceType.PERSONAL, disabled: false, limitReached: false, children: [] },
  { id: 'experience-search-2', title: 'Explorer ses pistes d\'orientation', category: EExperienceType.PROFESSIONAL, disabled: false, limitReached: false, children: [] },
  { id: 'experience-search-3', title: 'Développeur Web Full Stack', category: EExperienceType.PROFESSIONAL, disabled: true, limitReached: false, children: [] }
]

export const mockedProgramSearchResults: AssociationSearchResultDTO[] = [
  { id: 'program-search-1', title: 'Master en Informatique', category: 'Université Paris-Saclay', disabled: false, limitReached: false, children: [] },
  { id: 'program-search-2', title: 'Licence de Psychologie', category: 'Université Lumière Lyon 2', disabled: false, limitReached: false, children: [] },
  { id: 'program-search-3', title: 'BUT Métiers du Multimédia et de l\'Internet', category: 'IUT de Bordeaux', disabled: true, limitReached: false, children: [] }
]

/**
 * Returns 5 associated and 5 unassociated traces, filtered on their association status when given.
 */
export function createMockedTraceSearchResults (isAssociated?: boolean): AssociationSearchResultDTO[] {
  return [true, false]
    .filter(associated => isAssociated === undefined || associated === isAssociated)
    .flatMap(associated => Array.from({ length: 5 }, (_, index) => ({
      id: `trace-${associated ? 'associee' : 'non-associee'}${index + 1}`,
      title: `Ma super trace ${associated ? 'associée' : 'non associée'} numéro ${index + 1}`,
      disabled: false,
      limitReached: false,
      children: [],
    })))
}

function getMockedSearchResults (associatedContextType: EAssociationContextType, isAssociated?: boolean): AssociationSearchResultDTO[] {
  switch (associatedContextType) {
    case EAssociationContextType.TRACE:
      return createMockedTraceSearchResults(isAssociated)
    case EAssociationContextType.DECLARED_ACTIVITY:
      return mockedActivitySearchResults
    case EAssociationContextType.DECLARED_SKILL:
      return mockedSkillSearchResults
    case EAssociationContextType.DECLARED_EXPERIENCE:
      return mockedExperienceSearchResults
    case EAssociationContextType.DECLARED_PROGRAM:
      return mockedProgramSearchResults
    default:
      return []
  }
}

/**
 * Returns the paginated elements of the given context type that can be associated, filtered on the search params.
 */
export function createMockedAssociationSearchResponse (
  associatedContextType: EAssociationContextType,
  { keyword, isAssociated, page = 0, pageSize = 100 }: SearchForAssociationParams = {}
): PagedResponseAssociationSearchResultDTO {
  const normalizedKeyword = keyword?.trim().toLowerCase()

  function matches (title: string) {
    return !normalizedKeyword || title.toLowerCase().includes(normalizedKeyword)
  }

  const filtered = getMockedSearchResults(associatedContextType, isAssociated)
    .filter(({ title, children }) => matches(title) || children.some(child => matches(child.title)))

  const start = page * pageSize

  return {
    data: filtered.slice(start, start + pageSize),
    page: {
      page,
      pageSize,
      totalElements: filtered.length,
      totalPages: Math.ceil(filtered.length / pageSize)
    }
  }
}

/**
 * Returns the search results as the association pickers list them: the children of each
 * result right after it, described by the title of their parent.
 */
export function flattenSearchResults (results: AssociationSearchResultDTO[]): AssociationSearchResultDTO[] {
  return results.flatMap(result => [
    result,
    ...result.children.map(child => ({
      ...child,
      description: result.title,
    }))
  ])
}
