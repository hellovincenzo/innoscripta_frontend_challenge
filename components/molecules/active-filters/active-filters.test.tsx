import type { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it } from "vitest"

import { useFiltersStore } from "@/store"

import { ActiveFilters } from "./index"

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

describe("ActiveFilters", () => {
  beforeEach(() => useFiltersStore.getState().reset())

  it("renders nothing when no filters are active", () => {
    const { container } = render(<ActiveFilters />, { wrapper })
    expect(container).toBeEmptyDOMElement()
  })

  it("shows a pill per active filter and removes one on click", async () => {
    const user = userEvent.setup()
    useFiltersStore.getState().setCategory("sports")
    useFiltersStore.getState().setFromDate("2026-01-01")

    render(<ActiveFilters />, { wrapper })
    expect(screen.getByText("sports")).toBeInTheDocument()
    expect(screen.getByText("From 2026-01-01")).toBeInTheDocument()

    await user.click(
      screen.getByRole("button", { name: "Remove sports filter" })
    )
    expect(useFiltersStore.getState().category).toBeNull()
  })

  it("clears every filter with Clear filters", async () => {
    const user = userEvent.setup()
    useFiltersStore.getState().setCategory("sports")

    render(<ActiveFilters />, { wrapper })
    await user.click(screen.getByRole("button", { name: "Clear filters" }))

    expect(useFiltersStore.getState().category).toBeNull()
  })
})
