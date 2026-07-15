import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import type { Article } from "@/types"

import { ArticleMeta } from "./index"

const base: Pick<Article, "source" | "author" | "publishedAt"> = {
  source: { id: "guardian", name: "The Guardian" },
  author: "Sam Reporter",
  publishedAt: "2026-07-15T11:00:00Z",
}

describe("ArticleMeta", () => {
  it("renders source, author and a semantic time element", () => {
    render(<ArticleMeta article={base} />)
    expect(screen.getByText("The Guardian")).toBeInTheDocument()
    expect(screen.getByText("· Sam Reporter")).toBeInTheDocument()
    const time = document.querySelector("time")
    expect(time).toHaveAttribute("dateTime", "2026-07-15T11:00:00Z")
  })

  it("omits the author when absent", () => {
    render(<ArticleMeta article={{ ...base, author: null }} />)
    expect(screen.queryByText(/Sam Reporter/)).not.toBeInTheDocument()
  })
})
