import { createContext, useContext } from 'react'

export const ManifestContext = createContext(null)

export function useManifest() {
  return useContext(ManifestContext)
}
