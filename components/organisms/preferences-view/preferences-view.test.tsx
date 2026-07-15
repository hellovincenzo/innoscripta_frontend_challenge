import type { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it } from "vitest"

import { usePreferencesStore } from "@/store"

import { PreferencesView } from "./index"

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

describe("PreferencesView authors", () => {
  beforeEach(() => usePreferencesStore.getState().reset())

  it("adds a typed author and persists it to the store", async () => {
    const user = userEvent.setup()
    render(<PreferencesView />, { wrapper })

    await user.type(screen.getByLabelText("Author name"), "Jane Doe")
    await user.click(screen.getByRole("button", { name: "Add" }))

    expect(usePreferencesStore.getState().authors).toContain("Jane Doe")
    expect(screen.getByText("Jane Doe")).toBeInTheDocument()
  })

  it("removes an author via its remove button", async () => {
    const user = userEvent.setup()
    render(<PreferencesView />, { wrapper })

    await user.type(screen.getByLabelText("Author name"), "Jane Doe")
    await user.click(screen.getByRole("button", { name: "Add" }))
    await user.click(screen.getByRole("button", { name: "Remove Jane Doe" }))

    expect(usePreferencesStore.getState().authors).not.toContain("Jane Doe")
  })
})
