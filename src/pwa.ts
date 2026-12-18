import { registerSW } from 'virtual:pwa-register'

/**
 * Registers the Workbox service worker (src/sw.ts). With `autoUpdate`, a new version activates
 * on the next load; the app shell is precached so every calculator works offline. Skipped in the
 * desktop (Electron) build, which already loads every file from disk.
 */
export function registerServiceWorker(): boolean {
  if (!('serviceWorker' in navigator) || navigator.userAgent.includes('Electron')) return false
  registerSW({ immediate: true })
  return true
}
