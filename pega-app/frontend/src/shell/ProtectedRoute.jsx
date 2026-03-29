import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'

/**
 * ProtectedRoute — guards routes by authentication and portal type.
 *
 * E6.1: If no auth token → redirect to /login
 * E5.3: OPERATOR user at /studio → redirect to /portal
 * E5.4: STUDIO user at /portal → redirect to /studio
 */
export function ProtectedRoute({ children, requiredPortal }) {
  const { isAuthenticated, defaultPortal, accessToken } = useAuthStore()

  // E6.1: no token or not authenticated → login
  if (!isAuthenticated || !accessToken) {
    return <Navigate to="/login" replace />
  }

  // E5.3 / E5.4: portal mismatch → redirect to correct portal
  if (requiredPortal && defaultPortal !== requiredPortal) {
    const correctPath = defaultPortal === 'STUDIO' ? '/studio' : '/portal'
    return <Navigate to={correctPath} replace />
  }

  return children
}
