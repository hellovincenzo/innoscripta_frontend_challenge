"use client"

import { useQuery } from "@tanstack/react-query"

import { queryKeys } from "@/lib/query-keys"
import { NEWS_PROVIDERS } from "@/services"

export interface SourceOption {
  id: string
  name: string
}

/**
 * Returns the selectable news sources. Backed by TanStack Query so the list is
 * cached and consumed with the same API as the article hooks, even though the
 * providers are known at build time.
 */
export function useSources() {
  return useQuery<SourceOption[]>({
    queryKey: queryKeys.sources(),
    queryFn: () =>
      NEWS_PROVIDERS.map((provider) => ({
        id: provider.id,
        name: provider.name,
      })),
    staleTime: Infinity,
  })
}
