/**
 * Shell integration hooks — modules call these to interact with shell UI.
 * Exposed on window so module chunks can access without direct imports.
 */
import { useTabStore } from '../stores/tabStore'
import { useBreadcrumbStore } from '../stores/breadcrumbStore'

/** Open a tab in the shell tab bar */
export function openShellTab(tab) {
  useTabStore.getState().openTab(tab)
}

/** Set breadcrumb trail */
export function setShellBreadcrumb(items) {
  useBreadcrumbStore.getState().setBreadcrumb(items)
}

/** Clear breadcrumb */
export function clearShellBreadcrumb() {
  useBreadcrumbStore.getState().clearBreadcrumb()
}

/** Expose on window for module chunks */
export function exposeShellApi() {
  window.__BPM_SHELL__ = {
    openTab: openShellTab,
    setBreadcrumb: setShellBreadcrumb,
    clearBreadcrumb: clearShellBreadcrumb,
  }
}
