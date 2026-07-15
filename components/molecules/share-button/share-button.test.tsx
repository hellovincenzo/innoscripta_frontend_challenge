import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ShareButton } from "./index"

describe("ShareButton", () => {
  afterEach(() => vi.unstubAllGlobals())

  it("copies the url and shows feedback when Web Share is unavailable", async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    // No navigator.share in jsdom; stub the clipboard.
    vi.stubGlobal("navigator", { clipboard: { writeText } })

    render(<ShareButton title="Story" url="https://example.com/story" />)
    await user.click(screen.getByRole("button", { name: "Share" }))

    expect(writeText).toHaveBeenCalledWith("https://example.com/story")
    expect(
      await screen.findByRole("button", { name: "Copied" })
    ).toBeInTheDocument()
  })

  it("prefers the Web Share API when present", async () => {
    const user = userEvent.setup()
    const share = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { share })

    render(<ShareButton title="Story" url="https://example.com/story" />)
    await user.click(screen.getByRole("button", { name: "Share" }))

    expect(share).toHaveBeenCalledWith({
      title: "Story",
      url: "https://example.com/story",
    })
  })
})
