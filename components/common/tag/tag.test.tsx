import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Tag } from "./index"

describe("Tag", () => {
  it("renders its content", () => {
    render(<Tag>Champions League</Tag>)
    expect(screen.getByText("Champions League")).toBeInTheDocument()
  })

  it("applies the solid variant by default", () => {
    render(<Tag>Solid</Tag>)
    expect(screen.getByText("Solid")).toHaveClass("bg-primary")
  })

  it("applies the outline variant when requested", () => {
    render(<Tag variant="outline">Outline</Tag>)
    const tag = screen.getByText("Outline")
    expect(tag).toHaveClass("border")
    expect(tag).not.toHaveClass("bg-primary")
  })
})
