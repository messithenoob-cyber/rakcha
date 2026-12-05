import { useCallback } from 'react'

export function navigate(path: string) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function useNavigate() {
  return useCallback((path: string) => navigate(path), [])
}
