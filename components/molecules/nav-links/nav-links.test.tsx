import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NavLinks } from "./index"

const mockPathname = vi.fn(() => "/")
vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname(),
}))

describe("NavLinks", () => {
  it("marks the matching route as the current page", () => {
    mockPathname.mockReturnValue("/search")
    render(<NavLinks />)

    expect(screen.getByRole("link", { name: "Search" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current"
    )
  })

  it("keeps Home active only on the exact root path", () => {
    mockPathname.mockReturnValue("/preferences")
    render(<NavLinks />)

    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current"
    )
  })
})
