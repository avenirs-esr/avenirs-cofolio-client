import { LINK_MAX_LENGTH } from '@/common/constants'

export const ACTIVITY_ASSESSMENT_GRADE_MAX_DECIMALS = 2
export const ACTIVITY_ASSESSMENT_GRADE_MIN = 10 ** -ACTIVITY_ASSESSMENT_GRADE_MAX_DECIMALS
export const ACTIVITY_AUTO_SAVE_DEBOUNCE = 1000 * 5
export const ACTIVITY_CONSIGN_MAX_LENGTH = 2000
export const ACTIVITY_RECOMMENDED_COMPLETION_CONTEXTS_MAX_LENGTH = 200
export const ACTIVITY_FEEDBACK_ALLOWED_ITERATIONS_DEFAULT = 10
export const ACTIVITY_FEEDBACK_ALLOWED_ITERATIONS_DISABLED = 0
export const ACTIVITY_FEEDBACK_ALLOWED_ITERATIONS_INFINITY = -1
export const ACTIVITY_FEEDBACK_ALLOWED_ITERATIONS_MIN = 1
export const ACTIVITY_SUMMARY_MAX_LENGTH = 400
export const ACTIVITY_TITLE_MAX_LENGTH = 80
export const ACTIVITY_TRACE_SETTING_INFINITY_VALUE = -1
export const ACTIVITY_TRACE_SETTING_DISABLED_VALUE = 0
export const ACTIVITY_TRACE_ALLOWED_ASSOCIATIONS_MIN = 1
export const ACTIVITY_RESOURCE_NAME_MAX_LENGTH = 255
export const ACTIVITY_RESOURCE_LINK_MAX_LENGTH = LINK_MAX_LENGTH
export const ACTIVITY_RESOURCE_MAX_FILE_SIZE = 10 * 1024 * 1024
export const ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES = [
  'application/pdf',
  '.pdf',
  'application/msword',
  '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.docx',
  'application/vnd.oasis.opendocument.text',
  '.odt',
  'image/jpeg',
  'image/pjpeg',
  '.jpg',
  '.jpeg',
  'image/png',
  '.png'
] as const
