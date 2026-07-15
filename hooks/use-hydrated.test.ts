import { renderHook } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { useHydrated } from "./use-hydrated"

describe("useHydrated", () => {
  it("is true after mount effects run", () => {
    const { result } = renderHook(() => useHydrated())
    expect(result.current).toBe(true)
  })
})
