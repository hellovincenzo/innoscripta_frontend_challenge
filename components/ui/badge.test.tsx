import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Badge } from "./badge"

describe("Badge", () => {
  it("renders content with the default variant", () => {
    render(<Badge>Sports</Badge>)
    const badge = screen.getByText("Sports")
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveClass("bg-primary")
  })

  it("applies the outline variant", () => {
    render(<Badge variant="outline">Draft</Badge>)
    const badge = screen.getByText("Draft")
    expect(badge).toHaveClass("border")
    expect(badge).not.toHaveClass("bg-primary")
  })
})
