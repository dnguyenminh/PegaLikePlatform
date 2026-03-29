import { create } from 'zustand'

/**
 * Breadcrumb store — tracks navigation path (E1.4).
 * Format: Application → Ruleset → Class → Rule
 */
export const useBreadcrumbStore = create((set) => ({
  items: [],

  /**
   * Set breadcrumb trail.
   * @param {{ label: string, path?: string }[]} items
   */
  setBreadcrumb: (items) => set({ items }),

  clearBreadcrumb: () => set({ items: [] }),
}))
