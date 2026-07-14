import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SectionHeading } from "./index"

describe("SectionHeading", () => {
  it("renders the title as a level-2 heading by default", () => {
    render(<SectionHeading title="Top News" />)
    expect(
      screen.getByRole("heading", { level: 2, name: "Top News" })
    ).toBeInTheDocument()
  })

  it("honors the `as` prop for the heading level", () => {
    render(<SectionHeading title="Latest" as="h1" />)
    expect(
      screen.getByRole("heading", { level: 1, name: "Latest" })
    ).toBeInTheDocument()
  })

  it("renders the action slot when provided", () => {
    render(<SectionHeading title="Blog" action={<a href="/all">See All</a>} />)
    expect(screen.getByRole("link", { name: "See All" })).toBeInTheDocument()
  })
})
