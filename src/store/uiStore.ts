import { create } from 'zustand'

interface UiStore {
  loading: boolean
  error: string | null
  connectionError: boolean

  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setConnectionError: (error: boolean) => void
  clearError: () => void
}

export const useUiStore = create<UiStore>((set) => ({
  loading: false,
  error: null,
  connectionError: false,

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setConnectionError: (connectionError) => set({ connectionError }),
  clearError: () => set({ error: null, connectionError: false }),
}))
