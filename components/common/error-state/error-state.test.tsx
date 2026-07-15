import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ErrorState } from "./index"

describe("ErrorState", () => {
  it("exposes an alert role with default copy", () => {
    render(<ErrorState />)
    expect(screen.getByRole("alert")).toBeInTheDocument()
    expect(screen.getByText("Something went wrong")).toBeInTheDocument()
  })

  it("renders a retry button only when onRetry is given", async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()
    const { rerender } = render(<ErrorState />)
    expect(
      screen.queryByRole("button", { name: "Try again" })
    ).not.toBeInTheDocument()

    rerender(<ErrorState onRetry={onRetry} />)
    await user.click(screen.getByRole("button", { name: "Try again" }))
    expect(onRetry).toHaveBeenCalledOnce()
  })
})
