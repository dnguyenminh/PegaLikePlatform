import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const defaultTokens = {
  primaryColor: '#6366f1',
  accentColor: '#8b5cf6',
  backgroundColor: '#0f172a',
  surfaceColor: '#1e293b',
  textColor: '#f1f5f9',
  borderColor: '#334155',
  fontFamily: 'Inter, sans-serif',
  borderRadius: '0.5rem',
}

export const useThemeStore = create(
  persist(
    (set) => ({
      tokens: defaultTokens,
      darkMode: true,
      setTokens: (tokens) => set((state) => ({ tokens: { ...state.tokens, ...tokens } })),
      resetTokens: () => set({ tokens: defaultTokens }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    { name: 'bpm-theme-storage' }
  )
)
