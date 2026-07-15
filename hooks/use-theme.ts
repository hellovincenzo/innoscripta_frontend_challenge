"use client"

import { useTheme as useNextTheme } from "next-themes"

export type ThemePreference = "light" | "dark" | "system"

/**
 * Thin typed wrapper over next-themes, which already owns theme state and its
 * persistence. Centralizing access here keeps a single source of truth instead
 * of a second, drift-prone store.
 */
export function useTheme() {
  const { theme, resolvedTheme, setTheme, systemTheme } = useNextTheme()

  return {
    theme: (theme ?? "system") as ThemePreference,
    resolvedTheme: resolvedTheme as "light" | "dark" | undefined,
    systemTheme: systemTheme as "light" | "dark" | undefined,
    setTheme: (preference: ThemePreference) => setTheme(preference),
    toggle: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
  }
}
