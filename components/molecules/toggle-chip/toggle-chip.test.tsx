import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ToggleChip } from "./index"

describe("ToggleChip", () => {
  it("reflects the selected state via aria-pressed", () => {
    render(<ToggleChip label="Tech" selected onToggle={() => {}} />)
    expect(screen.getByRole("button", { name: /Tech/ })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
  })

  it("calls onToggle when clicked", async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(<ToggleChip label="Tech" selected={false} onToggle={onToggle} />)

    await user.click(screen.getByRole("button", { name: "Tech" }))
    expect(onToggle).toHaveBeenCalledOnce()
  })
})
