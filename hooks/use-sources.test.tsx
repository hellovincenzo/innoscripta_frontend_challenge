import type { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { renderHook, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { useSources } from "./use-sources"

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

describe("useSources", () => {
  it("returns the configured news providers", async () => {
    const { result } = renderHook(() => useSources(), { wrapper })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    const ids = result.current.data?.map((source) => source.id)
    expect(ids).toEqual(["newsapi", "guardian", "nyt"])
  })
})
