import { create } from "zustand"

interface ToastData {
  id: string
  type: "success" | "error" | "warning" | "info"
  message: string
}

interface GlobalState {
  isLoading: boolean
  toasts: ToastData[]
  setLoading: (loading: boolean) => void
  addToast: (type: ToastData["type"], message: string) => void
  removeToast: (id: string) => void
}

export const useGlobalStore = create<GlobalState>((set) => ({
  isLoading: false,
  toasts: [],
  setLoading: (loading) => set({ isLoading: loading }),
  addToast: (type, message) =>
    set((state) => ({
      toasts: [...state.toasts, { id: Date.now().toString(), type, message }],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}))
