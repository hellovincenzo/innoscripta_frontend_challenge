import type { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { renderHook, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const { getAggregatedArticles } = vi.hoisted(() => ({
  getAggregatedArticles: vi.fn(),
}))
vi.mock("@/services", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/services")>()),
  getAggregatedArticles,
}))

import { useFiltersStore } from "@/store"

import { useArticles } from "./use-articles"

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

describe("useArticles", () => {
  beforeEach(() => {
    getAggregatedArticles.mockReset()
    getAggregatedArticles.mockResolvedValue({ articles: [], errors: [] })
    useFiltersStore.getState().reset()
  })

  it("queries all providers when no source filter is set", async () => {
    renderHook(() => useArticles(), { wrapper })
    await waitFor(() => expect(getAggregatedArticles).toHaveBeenCalled())

    const [, providers] = getAggregatedArticles.mock.calls[0]
    expect(providers.length).toBeGreaterThan(1)
  })

  it("narrows to the selected provider", async () => {
    useFiltersStore.getState().setSource("guardian")
    renderHook(() => useArticles(), { wrapper })
    await waitFor(() => expect(getAggregatedArticles).toHaveBeenCalled())

    const [, providers] = getAggregatedArticles.mock.calls[0]
    expect(providers.map((p: { id: string }) => p.id)).toEqual(["guardian"])
  })
})
