import type { Article } from "@/types"

/** Filters a feed query can carry; each provider maps what it supports. */
export interface ArticleQuery {
  keyword?: string
  category?: string
  /** ISO date (YYYY-MM-DD) lower bound. */
  fromDate?: string
  page?: number
  pageSize?: number
}

/**
 * Contract every news provider implements. Providers own their own HTTP client
 * and response mapping, and always return the normalized {@link Article} model.
 */
export interface NewsProvider {
  /** Stable id, e.g. "guardian". Namespaces article ids across providers. */
  readonly id: string
  readonly name: string
  fetchArticles(query: ArticleQuery): Promise<Article[]>
}
