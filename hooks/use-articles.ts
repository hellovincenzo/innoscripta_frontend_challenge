"use client"

import { useQuery } from "@tanstack/react-query"

import { queryKeys } from "@/lib/query-keys"
import {
  getAggregatedArticles,
  NEWS_PROVIDERS,
  type AggregatedArticles,
} from "@/services"
import { selectArticleQuery, useFiltersStore } from "@/store"

/**
 * Fetches the aggregated feed for the current filter state. When a source
 * filter is set, only that provider is queried; otherwise all providers run.
 */
export function useArticles() {
  const filters = useFiltersStore()
  const query = selectArticleQuery(filters)

  const providers = filters.source
    ? NEWS_PROVIDERS.filter((provider) => provider.id === filters.source)
    : NEWS_PROVIDERS

  return useQuery<AggregatedArticles>({
    queryKey: [...queryKeys.articles(query), filters.source],
    queryFn: () => getAggregatedArticles(query, providers),
  })
}
