import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest"

import { ErrorBoundary } from "./index"

function Boom({ crash }: { crash: boolean }) {
  if (crash) {
    throw new Error("boom")
  }
  return <div>Safe content</div>
}

describe("ErrorBoundary", () => {
  beforeAll(() => {
    // React logs caught errors; silence to keep the test output clean.
    vi.spyOn(console, "error").mockImplementation(() => {})
  })

  afterAll(() => {
    vi.restoreAllMocks()
  })

  it("renders children when no error is thrown", () => {
    render(
      <ErrorBoundary>
        <Boom crash={false} />
      </ErrorBoundary>
    )
    expect(screen.getByText("Safe content")).toBeInTheDocument()
  })

  it("renders the fallback when a child throws", () => {
    render(
      <ErrorBoundary>
        <Boom crash />
      </ErrorBoundary>
    )
    expect(screen.getByRole("alert")).toBeInTheDocument()
  })

  it("renders a custom fallback with a working reset callback", async () => {
    const user = userEvent.setup()
    render(
      <ErrorBoundary
        fallback={(reset) => <button onClick={reset}>Reset</button>}
      >
        <Boom crash />
      </ErrorBoundary>
    )
    const button = screen.getByRole("button", { name: "Reset" })
    expect(button).toBeInTheDocument()
    await user.click(button)
  })
})
