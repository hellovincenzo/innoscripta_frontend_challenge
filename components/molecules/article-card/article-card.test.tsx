import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import type { Article } from "@/types"

import { ArticleCard } from "./index"

const article: Article = {
  id: "guardian:1",
  title: "Shakhtar stuns Barcelona",
  description: "A stunning result in the Champions League.",
  image: "https://example.com/img.jpg",
  author: "Peter Young",
  source: { id: "guardian", name: "The Guardian" },
  category: "Champions League",
  publishedAt: "2026-07-15T11:00:00Z",
  url: "https://example.com/story",
}

describe("ArticleCard", () => {
  it("renders the title and category, linking to the detail page", () => {
    render(<ArticleCard article={article} />)

    const link = screen.getByRole("link", { name: /Shakhtar stuns Barcelona/ })
    expect(link).toHaveAttribute("href", "/article/guardian%3A1")
    expect(screen.getByText("Champions League")).toBeInTheDocument()
    expect(screen.getByText("The Guardian")).toBeInTheDocument()
  })

  it("renders a placeholder when the article has no image", () => {
    render(<ArticleCard article={{ ...article, image: null }} />)
    expect(screen.queryByRole("img")).not.toBeInTheDocument()
  })
})
