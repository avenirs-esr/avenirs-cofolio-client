/**
 * Enum representing different types of entities for the FilterEntity component.
 * This enum defines the possible entity types that can be used with the FilterEntity component.
 * It allows the filter entity to get the appropriate entity name and placeholders for each entity type.
 * @default `ELEMENT` is used as the default entity type.
 * @see {@link packages/shared/src/i18n/locales/en.json#FilterEntity} and {@link packages/shared/src/i18n/locales/fr.json#FilterEntity}
 * @todo Add entity when FilterEntity is used in new contexts.
 */
export enum Entity {
  DECLARED_ACTIVITY = 'DECLARED_ACTIVITY',
  DECLARED_EXPERIENCE = 'DECLARED_EXPERIENCE',
  ELEMENT = 'ELEMENT',
  INSTITUTION_GROUP = 'INSTITUTION_GROUP',
  INSTITUTION_USER = 'INSTITUTION_USER',
  TRACE_ASSOCIATED = 'TRACE_ASSOCIATED',
  TRACE_UNASSOCIATED = 'TRACE_UNASSOCIATED'
}
