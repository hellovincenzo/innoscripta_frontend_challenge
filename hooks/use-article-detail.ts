"use client"

import { useQueryClient } from "@tanstack/react-query"

import type { AggregatedArticles } from "@/services"
import type { Article } from "@/types"

const RELATED_LIMIT = 4

/**
 * Resolves an article from the TanStack Query cache (feed + search results).
 * Providers expose no get-by-id endpoint, so details come from already-fetched
 * lists — populated during normal navigation. A cold deep-link finds nothing,
 * which the page handles with a fallback.
 */
export function useArticleDetail(id: string): {
  article: Article | undefined
  related: Article[]
} {
  const queryClient = useQueryClient()

  const entries = [
    ...queryClient.getQueriesData<AggregatedArticles>({
      queryKey: ["articles"],
    }),
    ...queryClient.getQueriesData<AggregatedArticles>({ queryKey: ["search"] }),
  ]

  const byId = new Map<string, Article>()
  for (const [, data] of entries) {
    data?.articles.forEach((article) => byId.set(article.id, article))
  }

  const article = byId.get(id)
  const related = article
    ? [...byId.values()]
        .filter(
          (candidate) =>
            candidate.id !== id &&
            (candidate.category === article.category ||
              candidate.source.id === article.source.id)
        )
        .slice(0, RELATED_LIMIT)
    : []

  return { article, related }
}
