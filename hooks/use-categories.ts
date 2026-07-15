"use client"

import { useQuery } from "@tanstack/react-query"

import { CATEGORIES, type Category } from "@/lib/constants"
import { queryKeys } from "@/lib/query-keys"

/**
 * Returns the selectable article categories. Cached via TanStack Query for a
 * consistent hook API alongside the article and source hooks.
 */
export function useCategories() {
  return useQuery<readonly Category[]>({
    queryKey: queryKeys.categories(),
    queryFn: () => CATEGORIES,
    staleTime: Infinity,
  })
}
