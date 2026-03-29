import { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ManifestProvider } from './core/ManifestProvider'
import { useManifest } from './core/ManifestContext'
import { useAuthStore } from './stores/authStore'
import { AppShell } from './shell/AppShell'
import { ProtectedRoute } from './shell/ProtectedRoute'
import { ModuleRoute } from './core/ModuleLoader'
import { I18nProvider } from './i18n/I18nProvider'
import LoginPage from './pages/LoginPage'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30000, retry: 1 } },
})

/**
 * Routes cho một portal cụ thể — filter modules từ manifest theo portalType.
 */
function PortalRoutes({ portalType, basePath }) {
  const manifest = useManifest()
  const modules = (manifest?.modules || []).filter(
    (m) => m.portalType === portalType
  )

  return (
    <Routes>
      {modules.map((mod) => {
        const rootPaths = [
          ...new Set(
            mod.routes.map((r) => {
              let p = r.path
              if (p.startsWith(basePath)) p = p.substring(basePath.length)
              const parts = p.split('/')
              return parts[1] ? `/${parts[1]}` : null
            })
          ),
        ].filter(Boolean)

        return rootPaths.map((path) => (
          <Route
            key={`${mod.moduleId}-${path}`}
            path={`${path}/*`}
            element={
              <Suspense fallback={<div style={{ padding: '2rem', color: '#64748b' }}>Đang tải...</div>}>
                <ModuleRoute
                  moduleId={mod.moduleId}
                  assetPath={mod.assetPath}
                  entryPoint={mod.entryPoint}
                />
              </Suspense>
            }
          />
        ))
      })}
      <Route index element={
        <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#475569', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Welcome to {portalType} Portal</h2>
          <p>Please select a module from the left menu to begin.</p>
        </div>
      } />
      <Route path="*" element={<Navigate to={basePath} replace />} />
    </Routes>
  )
}

function AppRoutes() {
  const { defaultPortal } = useAuthStore()

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Dev Studio Portal — chỉ STUDIO modules */}
      <Route
        path="/studio/*"
        element={
          <ProtectedRoute requiredPortal="STUDIO">
            <ManifestProvider>
              <AppShell portalType="STUDIO">
                <PortalRoutes portalType="STUDIO" basePath="/studio" />
              </AppShell>
            </ManifestProvider>
          </ProtectedRoute>
        }
      />

      {/* Operator Portal — chỉ OPERATOR modules */}
      <Route
        path="/portal/*"
        element={
          <ProtectedRoute requiredPortal="OPERATOR">
            <ManifestProvider>
              <AppShell portalType="OPERATOR">
                <PortalRoutes portalType="OPERATOR" basePath="/portal" />
              </AppShell>
            </ManifestProvider>
          </ProtectedRoute>
        }
      />

      {/* Root redirect dựa trên defaultPortal của user */}
      <Route
        path="/"
        element={
          <Navigate to={defaultPortal === 'STUDIO' ? '/studio' : '/portal'} replace />
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
    </I18nProvider>
  )
}
