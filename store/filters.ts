import { create } from "zustand"

import type { ArticleQuery } from "@/services"

/** Active feed filters. Client-only UI state, not persisted across sessions. */
export interface FiltersState {
  keyword: string
  /** Selected provider id, or null for all providers. */
  source: string | null
  category: string | null
  /** ISO date (YYYY-MM-DD) lower bound, or null. */
  fromDate: string | null
  setKeyword: (keyword: string) => void
  setSource: (source: string | null) => void
  setCategory: (category: string | null) => void
  setFromDate: (fromDate: string | null) => void
  reset: () => void
}

const INITIAL = {
  keyword: "",
  source: null,
  category: null,
  fromDate: null,
} satisfies Partial<FiltersState>

export const useFiltersStore = create<FiltersState>()((set) => ({
  ...INITIAL,
  setKeyword: (keyword) => set({ keyword }),
  setSource: (source) => set({ source }),
  setCategory: (category) => set({ category }),
  setFromDate: (fromDate) => set({ fromDate }),
  reset: () => set(INITIAL),
}))

/** Derives the provider-agnostic {@link ArticleQuery} from filter state. */
export function selectArticleQuery(state: FiltersState): ArticleQuery {
  return {
    keyword: state.keyword.trim() || undefined,
    category: state.category ?? undefined,
    fromDate: state.fromDate ?? undefined,
  }
}
