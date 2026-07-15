import { describe, expect, it } from "vitest"

import { mapNewsApiArticle } from "./mapper"
import type { NewsApiArticle } from "./types"

const raw: NewsApiArticle = {
  source: { id: "bbc", name: "BBC" },
  author: "Jane Doe",
  title: "Title",
  description: null,
  url: "https://example.com/a",
  urlToImage: null,
  publishedAt: "2026-01-01T00:00:00Z",
  content: null,
}

describe("mapNewsApiArticle", () => {
  it("normalizes to the shared Article shape", () => {
    const article = mapNewsApiArticle(raw, "technology")
    expect(article).toMatchObject({
      id: "newsapi:https://example.com/a",
      title: "Title",
      author: "Jane Doe",
      source: { id: "newsapi", name: "NewsAPI" },
      category: "technology",
      url: "https://example.com/a",
    })
  })

  it("falls back to an empty description and null image", () => {
    const article = mapNewsApiArticle(raw, "general")
    expect(article.description).toBe("")
    expect(article.image).toBeNull()
  })
})
