import React, { lazy, Suspense, useEffect, useState } from 'react'

const moduleCache = new Map()

/**
 * Lazy-load JS chunk của một module từ Spring Boot static resources.
 * File nằm tại: /ui/modules/<moduleId>/<moduleId>-module.js
 * (được copy vào JAR của mỗi module khi build)
 */
async function loadModuleChunk(moduleId, assetPath, entryPoint) {
  const cacheKey = `${assetPath}${entryPoint}`
  if (moduleCache.has(cacheKey)) {
    return moduleCache.get(cacheKey)
  }

  // Cache-bust to avoid stale browser module cache after rebuilds
  const url = `${assetPath}${entryPoint}?v=${__BUILD_HASH__}`
  console.log(`[ModuleLoader] Loading module "${moduleId}" from: ${url}`)
  // Dynamic import từ URL tuyệt đối — Vite ignore warning với comment bên dưới
  /* @vite-ignore */
  const mod = await import(/* @vite-ignore */ url)
  moduleCache.set(cacheKey, mod)
  return mod
}

/**
 * Component render nội dung của một module.
 * Tự động lazy-load chunk khi lần đầu navigate đến route của module.
 */
export function ModuleRoute({ moduleId, assetPath, entryPoint }) {
  const [ModuleComponent, setModuleComponent] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadModuleChunk(moduleId, assetPath, entryPoint)
      .then((mod) => {
        // Module phải export default component
        const Component = mod.default
        if (!Component) throw new Error(`Module "${moduleId}" không export default component`)
        setModuleComponent(() => Component)
      })
      .catch(setError)
  }, [moduleId, assetPath, entryPoint])

  if (error) {
    return (
      <div style={{ padding: '2rem', color: '#f87171' }}>
        <p>⚠️ Không thể tải module <strong>{moduleId}</strong></p>
        <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.5rem' }}>{error.message}</p>
      </div>
    )
  }

  if (!ModuleComponent) {
    return (
      <div style={{ padding: '2rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: '1rem', height: '1rem', border: '2px solid #6366f1', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        Đang tải {moduleId}...
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    )
  }

  return <ModuleComponent />
}
