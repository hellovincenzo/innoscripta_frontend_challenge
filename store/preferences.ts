import { create } from "zustand"
import { persist } from "zustand/middleware"

/** Client-only preferences that personalize the feed, persisted across sessions. */
export interface PreferencesState {
  sources: string[]
  categories: string[]
  authors: string[]
  toggleSource: (id: string) => void
  toggleCategory: (id: string) => void
  toggleAuthor: (id: string) => void
  reset: () => void
}

function toggle(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value]
}

const EMPTY = { sources: [], categories: [], authors: [] }

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      ...EMPTY,
      toggleSource: (id) =>
        set((state) => ({ sources: toggle(state.sources, id) })),
      toggleCategory: (id) =>
        set((state) => ({ categories: toggle(state.categories, id) })),
      toggleAuthor: (id) =>
        set((state) => ({ authors: toggle(state.authors, id) })),
      reset: () => set(EMPTY),
    }),
    { name: "arena-preferences" }
  )
)
