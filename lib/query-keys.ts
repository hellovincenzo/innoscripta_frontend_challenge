import type { ArticleQuery } from "@/services"

/** Centralized TanStack Query keys so caches and invalidation stay consistent. */
export const queryKeys = {
  articles: (query: ArticleQuery) => ["articles", query] as const,
  search: (keyword: string) => ["search", keyword] as const,
  sources: () => ["sources"] as const,
  categories: () => ["categories"] as const,
}
