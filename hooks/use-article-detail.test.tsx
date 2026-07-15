import type { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { renderHook } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import type { Article } from "@/types"

import { useArticleDetail } from "./use-article-detail"

function article(id: string, category: string, sourceId = "guardian"): Article {
  return {
    id,
    title: id,
    description: "",
    image: null,
    author: null,
    source: { id: sourceId, name: sourceId },
    category,
    publishedAt: "2026-01-01T00:00:00Z",
    url: `https://example.com/${id}`,
  }
}

describe("useArticleDetail", () => {
  it("finds the article and its related items from the cache", () => {
    const client = new QueryClient()
    const target = article("a", "sports")
    client.setQueryData(["articles", {}], {
      articles: [
        target,
        article("b", "sports"), // related by category
        article("c", "world", "nyt"), // unrelated
      ],
      errors: [],
    })

    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    )

    const { result } = renderHook(() => useArticleDetail("a"), { wrapper })

    expect(result.current.article).toBe(target)
    expect(result.current.related.map((a) => a.id)).toEqual(["b"])
  })

  it("returns undefined for an id absent from the cache", () => {
    const client = new QueryClient()
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    )

    const { result } = renderHook(() => useArticleDetail("missing"), {
      wrapper,
    })
    expect(result.current.article).toBeUndefined()
    expect(result.current.related).toEqual([])
  })
})
