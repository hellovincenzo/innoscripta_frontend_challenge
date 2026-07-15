import { renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { useTheme } from "./use-theme"

const setTheme = vi.fn()
let resolvedTheme = "dark"

vi.mock("next-themes", () => ({
  useTheme: () => ({
    theme: "system",
    resolvedTheme,
    systemTheme: "dark",
    setTheme,
  }),
}))

describe("useTheme", () => {
  it("toggles to the opposite of the resolved theme", () => {
    resolvedTheme = "dark"
    const { result } = renderHook(() => useTheme())
    result.current.toggle()
    expect(setTheme).toHaveBeenCalledWith("light")
  })

  it("exposes the current preference and passes explicit values through", () => {
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe("system")
    result.current.setTheme("light")
    expect(setTheme).toHaveBeenCalledWith("light")
  })
})
