import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      tenantId: null,
      isAuthenticated: false,

      login: (accessToken, refreshToken, user, tenantId) =>
        set({ accessToken, refreshToken, user, tenantId, isAuthenticated: true }),

      logout: () =>
        set({ accessToken: null, refreshToken: null, user: null, tenantId: null, isAuthenticated: false }),

      setTokens: (accessToken, refreshToken) =>
        set({ accessToken, refreshToken }),

      getAccessToken: () => get().accessToken,
    }),
    { name: 'bpm-auth-storage' }
  )
)
