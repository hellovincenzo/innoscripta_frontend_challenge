import { describe, expect, it } from "vitest"

import { ApiError } from "@/api"
import type { Article } from "@/types"

import { getAggregatedArticles } from "./aggregator"
import type { NewsProvider } from "./types"

function article(id: string, publishedAt: string): Article {
  return {
    id,
    title: id,
    description: "",
    image: null,
    author: null,
    source: { id: "test", name: "Test" },
    category: "general",
    publishedAt,
    url: `https://example.com/${id}`,
  }
}

function fakeProvider(
  id: string,
  articles: Article[],
  fail?: string
): NewsProvider {
  return {
    id,
    name: id,
    fetchArticles: async () => {
      if (fail) {
        throw new ApiError(fail)
      }
      return articles
    },
  }
}

describe("getAggregatedArticles", () => {
  it("merges providers and sorts newest first", async () => {
    const older = article("old", "2026-01-01T00:00:00Z")
    const newer = article("new", "2026-02-01T00:00:00Z")

    const result = await getAggregatedArticles({}, [
      fakeProvider("a", [older]),
      fakeProvider("b", [newer]),
    ])

    expect(result.articles.map((a) => a.id)).toEqual(["new", "old"])
    expect(result.errors).toHaveLength(0)
  })

  it("keeps healthy providers when one fails", async () => {
    const ok = article("ok", "2026-01-01T00:00:00Z")

    const result = await getAggregatedArticles({}, [
      fakeProvider("a", [ok]),
      fakeProvider("b", [], "rate limited"),
    ])

    expect(result.articles).toHaveLength(1)
    expect(result.errors).toEqual([
      { providerId: "b", message: "rate limited" },
    ])
  })
})
