"use client"

import { useQuery } from "@tanstack/react-query"

import { queryKeys } from "@/lib/query-keys"
import { getAggregatedArticles, type AggregatedArticles } from "@/services"

/**
 * Searches all providers for a keyword. Disabled until the trimmed keyword is
 * non-empty so an empty search box triggers no request. Pass a debounced value.
 */
export function useSearch(keyword: string) {
  const trimmed = keyword.trim()

  return useQuery<AggregatedArticles>({
    queryKey: queryKeys.search(trimmed),
    queryFn: () => getAggregatedArticles({ keyword: trimmed }),
    enabled: trimmed.length > 0,
  })
}
