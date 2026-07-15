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

import { useSearch } from "./use-search"

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

describe("useSearch", () => {
  beforeEach(() => getAggregatedArticles.mockReset())

  it("does not fetch for an empty keyword", () => {
    const { result } = renderHook(() => useSearch("   "), { wrapper })
    expect(result.current.fetchStatus).toBe("idle")
    expect(getAggregatedArticles).not.toHaveBeenCalled()
  })

  it("fetches with the trimmed keyword when present", async () => {
    getAggregatedArticles.mockResolvedValue({ articles: [], errors: [] })
    renderHook(() => useSearch("  climate  "), { wrapper })

    await waitFor(() =>
      expect(getAggregatedArticles).toHaveBeenCalledWith({ keyword: "climate" })
    )
  })
})
