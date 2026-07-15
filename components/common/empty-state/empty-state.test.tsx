import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EmptyState } from "./index"

describe("EmptyState", () => {
  it("renders the title and optional description", () => {
    render(<EmptyState title="No results" description="Try again" />)
    expect(screen.getByText("No results")).toBeInTheDocument()
    expect(screen.getByText("Try again")).toBeInTheDocument()
  })

  it("omits the description when not provided", () => {
    render(<EmptyState title="Empty" />)
    expect(screen.getByText("Empty")).toBeInTheDocument()
    expect(screen.queryByText("Try again")).not.toBeInTheDocument()
  })
})
