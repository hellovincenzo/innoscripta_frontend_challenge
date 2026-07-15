import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { SearchBar } from "./index"

describe("SearchBar", () => {
  it("emits each typed character through onChange", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<SearchBar value="" onChange={onChange} />)

    await user.type(screen.getByRole("searchbox"), "ai")
    expect(onChange).toHaveBeenCalledTimes(2)
    expect(onChange).toHaveBeenLastCalledWith("i")
  })

  it("shows a clear button only when there is a value and clears on click", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    const { rerender } = render(<SearchBar value="" onChange={onChange} />)
    expect(
      screen.queryByRole("button", { name: "Clear search" })
    ).not.toBeInTheDocument()

    rerender(<SearchBar value="news" onChange={onChange} />)
    await user.click(screen.getByRole("button", { name: "Clear search" }))
    expect(onChange).toHaveBeenCalledWith("")
  })
})
