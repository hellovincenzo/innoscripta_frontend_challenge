import { describe, expect, it } from "vitest"

import { mapGuardianArticle } from "./mapper"
import type { GuardianArticle } from "./types"

const raw: GuardianArticle = {
  id: "world/2026/jan/01/story",
  webTitle: "Story",
  webUrl: "https://guardian.com/story",
  webPublicationDate: "2026-01-01T10:00:00Z",
  sectionName: "World news",
  fields: {
    thumbnail: "https://guardian.com/img.jpg",
    trailText: "<p>Lead <strong>text</strong></p>",
    byline: "Sam Reporter",
  },
}

describe("mapGuardianArticle", () => {
  it("normalizes and namespaces the id", () => {
    const article = mapGuardianArticle(raw)
    expect(article.id).toBe("guardian:world/2026/jan/01/story")
    expect(article.category).toBe("World news")
    expect(article.author).toBe("Sam Reporter")
    expect(article.image).toBe("https://guardian.com/img.jpg")
  })

  it("strips HTML tags from the trail text", () => {
    expect(mapGuardianArticle(raw).description).toBe("Lead text")
  })

  it("tolerates a missing fields object", () => {
    const article = mapGuardianArticle({ ...raw, fields: undefined })
    expect(article.image).toBeNull()
    expect(article.author).toBeNull()
    expect(article.description).toBe("")
  })
})
