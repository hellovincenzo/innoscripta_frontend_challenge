import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Spinner } from "./spinner"

describe("Spinner", () => {
  it("exposes an accessible status role", () => {
    render(<Spinner />)
    expect(screen.getByRole("status")).toBeInTheDocument()
  })

  it("announces a custom label to assistive tech", () => {
    render(<Spinner label="Fetching articles" />)
    expect(screen.getByText("Fetching articles")).toBeInTheDocument()
  })
})
