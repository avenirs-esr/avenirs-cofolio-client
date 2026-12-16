/**
 * Route names and paths organized by application module.
 */
export const ROUTES = {
  /**
   * Route name and path of the access forbidden page.
   */
  FORBIDDEN: { name: 'forbidden', path: '/forbidden' },

  /**
   * Route names and paths for the global alert module.
   */
  GLOBAL_ALERT: {
    DETAILS: { name: 'global-alert-details', path: '/global-alert/details' },
    UPDATE: { name: 'global-alert-update', path: '/global-alert/update' },
  },

  /**
   * Route names and paths for the home module.
   */
  HOME: { name: 'home', path: '/' },

  /**
   * Route names and paths for the national tools module.
   */
  NATIONAL_TOOL: { name: 'national-tool', path: '/national-tool/:id' },
  NATIONAL_TOOL_UPDATE: { name: 'national-tool-update', path: '/national-tool/:id/update' },
  NATIONAL_TOOLS: { name: 'national-tools', path: '/national-tools' },

  /**
   * Route names and paths for the primary institutions module.
   */
  PRIMARY_INSTITUTION_DETAILS: { name: 'primary-institution-details', path: '/primary-institutions/:id' },
  PRIMARY_INSTITUTION_UPDATE: { name: 'primary-institution-update', path: '/primary-institutions/:id/update' },
  PRIMARY_INSTITUTIONS: { name: 'primary-institutions', path: '/primary-institutions' },

  /**
   * Route names and paths for the terms of service module.
   */
  TERMS_OF_SERVICE: { name: 'terms-of-service', path: '/terms-of-service' },
} as const
