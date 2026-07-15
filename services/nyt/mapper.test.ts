import { describe, expect, it } from "vitest"

import { mapNytArticle } from "./mapper"
import type { NytArticle } from "./types"

const raw: NytArticle = {
  _id: "nyt://article/123",
  web_url: "https://nytimes.com/story",
  abstract: "An abstract",
  pub_date: "2026-01-01T12:00:00Z",
  section_name: "Sports",
  headline: { main: "Headline" },
  byline: { original: "By John Smith" },
  multimedia: [{ url: "images/photo.jpg", type: "image" }],
}

describe("mapNytArticle", () => {
  it("strips the 'By' prefix from the byline", () => {
    expect(mapNytArticle(raw).author).toBe("John Smith")
  })

  it("prefixes relative image urls with the NYT asset host", () => {
    expect(mapNytArticle(raw).image).toBe(
      "https://www.nytimes.com/images/photo.jpg"
    )
  })

  it("keeps absolute image urls as-is and defaults the category", () => {
    const article = mapNytArticle({
      ...raw,
      section_name: undefined,
      multimedia: [{ url: "https://cdn.nyt.com/p.jpg", type: "image" }],
    })
    expect(article.image).toBe("https://cdn.nyt.com/p.jpg")
    expect(article.category).toBe("General")
  })

  it("returns null image when there is no usable media", () => {
    expect(mapNytArticle({ ...raw, multimedia: [] }).image).toBeNull()
  })
})
