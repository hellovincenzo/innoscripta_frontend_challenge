import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SkipLink } from "./index"

describe("SkipLink", () => {
  it("links to the main content landmark", () => {
    render(<SkipLink />)
    expect(
      screen.getByRole("link", { name: "Skip to content" })
    ).toHaveAttribute("href", "#main-content")
  })

  it("honors a custom target id", () => {
    render(<SkipLink targetId="feed" />)
    expect(
      screen.getByRole("link", { name: "Skip to content" })
    ).toHaveAttribute("href", "#feed")
  })
})
