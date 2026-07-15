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
  multimedia: {
    default: { url: "https://static01.nyt.com/photo.jpg" },
    thumbnail: { url: "https://static01.nyt.com/thumb.jpg" },
  },
}

describe("mapNytArticle", () => {
  it("strips the 'By' prefix from the byline", () => {
    expect(mapNytArticle(raw).author).toBe("John Smith")
  })

  it("prefers the default rendition image", () => {
    expect(mapNytArticle(raw).image).toBe("https://static01.nyt.com/photo.jpg")
  })

  it("falls back to the thumbnail when no default rendition exists", () => {
    const article = mapNytArticle({
      ...raw,
      multimedia: { thumbnail: { url: "https://static01.nyt.com/t.jpg" } },
    })
    expect(article.image).toBe("https://static01.nyt.com/t.jpg")
  })

  it("prefixes relative image urls with the NYT asset host", () => {
    const article = mapNytArticle({
      ...raw,
      multimedia: { default: { url: "images/photo.jpg" } },
    })
    expect(article.image).toBe("https://www.nytimes.com/images/photo.jpg")
  })

  it("defaults the category and returns null image when media is missing", () => {
    const article = mapNytArticle({
      ...raw,
      section_name: undefined,
      multimedia: undefined,
    })
    expect(article.image).toBeNull()
    expect(article.category).toBe("General")
  })
})
