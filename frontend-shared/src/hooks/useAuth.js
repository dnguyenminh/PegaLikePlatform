import { useAuthStore } from '../stores/authStore'
import { apiClient } from '../api/client'

export function useAuth() {
  const { user, isAuthenticated, login, logout } = useAuthStore()

  const signIn = async (credentials) => {
    const { data } = await apiClient.post('/auth/login', credentials)
    login(data.accessToken, data.refreshToken, data.user, data.tenantId)
    return data
  }

  const signOut = async () => {
    try { await apiClient.post('/auth/logout') } catch (_) {}
    logout()
  }

  return { user, isAuthenticated, signIn, signOut }
}
