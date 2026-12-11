import type { AnyVueFormApi } from '@avenirs-esr/shared'
import type { EActivityThematic, FileDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { ActivityResourceType } from '@/features/staff/activities/types/resource.types'

export interface ActivityDraftCreationFormData {
  title: string
}

export interface ActivityDuplicationFormData {
  title: string
}

export enum EditActivityFormDataBannerAction {
  DELETE = 'DELETE',
  NONE = 'NONE',
  UPDATE = 'UPDATE',
}

export interface EditActivityFormData extends ActivityDraftCreationFormData {
  thematic?: EActivityThematic
  description: string
  enableReflection?: boolean
  recommendedCompletionContexts: string
  startDate?: string
  endDate?: string
  feedbackAllowedIterations?: number
  summary: string
  traceAllowedAssociations?: number
  bannerAction: EditActivityFormDataBannerAction
  files: (File | FileDTO)[]
  links: string[]
  isNational: boolean
  assessmentComment: boolean
  assessmentGrade?: number
  assessmentValidation: boolean
  targetInstitutionIds: string[]
  targetGroupIds: string[]
}

export type EditActivityAssessmentFormData = Pick<EditActivityFormData, 'assessmentComment' | 'assessmentGrade' | 'assessmentValidation'>

export interface AddActivityResourceFileFormData {
  resourceType: ActivityResourceType.FILE
  files: (File | FileDTO)[]
  resourceName: string
}

export interface AddActivityResourceLinkFormData {
  resourceType: ActivityResourceType.LINK
  link: string
}

export type AddActivityResourceFormData
  = | AddActivityResourceFileFormData
    | AddActivityResourceLinkFormData

export type ActivityDraftCreationForm = AnyVueFormApi<ActivityDraftCreationFormData>
export type ActivityDuplicationForm = AnyVueFormApi<ActivityDuplicationFormData>
export type EditActivityForm = AnyVueFormApi<EditActivityFormData>
export type AddActivityResourceForm = AnyVueFormApi<AddActivityResourceFormData>
