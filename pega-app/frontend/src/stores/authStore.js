import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Zustand auth store — persisted to localStorage.
 *
 * State: accessToken, refreshToken, operatorId, roles, tenantId,
 *        defaultPortal, isAuthenticated
 *
 * Requirements: E6.1-E6.6
 */
export const useAuthStore = create(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      operatorId: null,
      roles: [],
      tenantId: null,
      defaultPortal: 'OPERATOR',
      isAuthenticated: false,

      /**
       * Called after successful login.
       * @param {object} params
       * @param {string} params.accessToken  JWT access token
       * @param {string} params.refreshToken JWT refresh token
       * @param {string} params.operatorId   User identifier (sub claim)
       * @param {string[]} params.roles      User roles from JWT
       * @param {string} params.tenantId     Tenant UUID
       * @param {string} params.defaultPortal STUDIO | OPERATOR
       */
      login: ({ accessToken, refreshToken, operatorId, roles, tenantId, defaultPortal }) =>
        set({
          accessToken,
          refreshToken,
          operatorId: operatorId || null,
          roles: roles || [],
          tenantId: tenantId || null,
          defaultPortal: defaultPortal || 'OPERATOR',
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          accessToken: null,
          refreshToken: null,
          operatorId: null,
          roles: [],
          tenantId: null,
          defaultPortal: 'OPERATOR',
          isAuthenticated: false,
        }),

      /** Update tokens after refresh */
      setTokens: (accessToken, refreshToken) => set({ accessToken, refreshToken }),

      getAccessToken: () => get().accessToken,

      /**
       * Switch portal for admin users who have access to both portals.
       * Toggles between STUDIO and OPERATOR.
       */
      switchPortal: () => {
        const current = get().defaultPortal
        const next = current === 'STUDIO' ? 'OPERATOR' : 'STUDIO'
        set({ defaultPortal: next })
        return next
      },

      /** Check if user can switch portal (has admin-level roles) */
      canSwitchPortal: () => {
        const { roles } = get()
        return (
          Array.isArray(roles) &&
          roles.some(
            (r) =>
              r === 'ADMIN' ||
              r === 'SysAdmin' ||
              r === 'SYSTEM_ADMIN' ||
              r.toLowerCase().includes('admin')
          )
        )
      },
    }),
    { name: 'bpm-auth-storage' }
  )
)
