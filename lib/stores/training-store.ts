import { create } from "zustand"

interface TrainingFilterState {
  category: "all" | "soft-skills" | "technical" | "compliance"
  searchQuery: string
  setCategory: (category: TrainingFilterState["category"]) => void
  setSearchQuery: (query: string) => void
}

export const useTrainingStore = create<TrainingFilterState>((set) => ({
  category: "all",
  searchQuery: "",
  setCategory: (category) => set({ category }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}))
