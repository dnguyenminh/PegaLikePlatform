import { create } from 'zustand'

/**
 * Tab store — manages open tabs in the Shell content area (E1.3).
 * Supports opening multiple rule editors simultaneously, like an IDE.
 */
export const useTabStore = create((set, get) => ({
  tabs: [],
  activeTabId: null,

  /**
   * Open a new tab or activate existing one.
   * @param {{ id: string, label: string, icon?: string, path: string, ruleType?: string, breadcrumb?: string[] }} tab
   */
  openTab: (tab) => {
    const { tabs } = get()
    const existing = tabs.find((t) => t.id === tab.id)
    if (existing) {
      set({ activeTabId: tab.id })
      return
    }
    set({
      tabs: [...tabs, { ...tab, openedAt: Date.now() }],
      activeTabId: tab.id,
    })
  },

  closeTab: (tabId) => {
    const { tabs, activeTabId } = get()
    const idx = tabs.findIndex((t) => t.id === tabId)
    const next = tabs.filter((t) => t.id !== tabId)
    let nextActive = activeTabId
    if (activeTabId === tabId) {
      // Activate adjacent tab
      if (next.length === 0) {
        nextActive = null
      } else if (idx >= next.length) {
        nextActive = next[next.length - 1].id
      } else {
        nextActive = next[idx].id
      }
    }
    set({ tabs: next, activeTabId: nextActive })
  },

  setActiveTab: (tabId) => set({ activeTabId: tabId }),

  closeAllTabs: () => set({ tabs: [], activeTabId: null }),

  closeOtherTabs: (tabId) => {
    const { tabs } = get()
    set({
      tabs: tabs.filter((t) => t.id === tabId),
      activeTabId: tabId,
    })
  },
}))
